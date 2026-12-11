'use strict';

/* Al Ghani Muslim AI — optional Akhi.ai backend (Vercel serverless).
 *
 * The Akhi API key lives ONLY in the AKHI_API_KEY environment variable
 * (Vercel project settings). It is never sent to the browser.
 * - GET  -> { configured: boolean }
 * - POST { messages, context } -> { reply } or 503 { configured:false }
 *   when no key is set, so the client falls back to source-backed mode.
 */

const AKHI_BASE = 'https://app.akhi.ai/api/v1';
const AKHI_MODEL = 'akhi-chat';
const MAX_MESSAGES = 12;
const MAX_CONTENT_CHARS = 2000;
const RATE_LIMIT = 20; // requests per minute per IP (best-effort, stateless)
const rateBuckets = new Map();

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

function clientIp(req) {
  const forwarded = req.headers && req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded) return forwarded.split(',')[0].trim();
  return (req.socket && req.socket.remoteAddress) || 'unknown';
}

function rateLimited(req) {
  const now = Date.now();
  const ip = clientIp(req);
  const bucket = (rateBuckets.get(ip) || []).filter((t) => now - t < 60000);
  bucket.push(now);
  rateBuckets.set(ip, bucket);
  if (rateBuckets.size > 5000) rateBuckets.clear();
  return bucket.length > RATE_LIMIT;
}

function sameOrigin(req) {
  const host = req.headers && req.headers.host;
  const origin = req.headers && (req.headers.origin || req.headers.referer);
  if (!host || !origin) return true; // non-browser or missing headers: rate limit still applies
  try {
    return new URL(origin).host === host;
  } catch (error) {
    return false;
  }
}

function validateMessages(body) {
  if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
    return { error: 'messages array is required' };
  }
  if (body.messages.length > MAX_MESSAGES) return { error: `at most ${MAX_MESSAGES} messages` };
  const messages = [];
  for (const item of body.messages) {
    if (!item || (item.role !== 'user' && item.role !== 'assistant')) {
      return { error: 'each message needs role "user" or "assistant"' };
    }
    const content = typeof item.content === 'string' ? item.content.trim() : '';
    if (!content) return { error: 'message content must not be empty' };
    if (content.length > MAX_CONTENT_CHARS) return { error: `message too long (max ${MAX_CONTENT_CHARS} characters)` };
    messages.push({ role: item.role, content });
  }
  return { messages };
}

function systemPrompt(context) {
  let where = '';
  if (context && Number.isInteger(context.surah) && context.surah >= 1 && context.surah <= 114) {
    const name = typeof context.surahName === 'string'
      ? context.surahName.replace(/[^\w\s'-]/g, '').slice(0, 60)
      : '';
    where = ` The reader currently has Surah ${context.surah}${name ? ` (${name})` : ''} open.`;
  }
  return [
    'You are the Al Ghani Muslim AI assistant inside the Al-Quran Al Ghani Quran reader (made by Al-Islam MD).',
    'Answer with adab (good manners), warmth, and clarity, in the same language the user writes in.',
    'Cite Quran references (surah:ayah) and hadith collections carefully and accurately; never invent a verse, hadith, grading, or reference.',
    'Do not issue fatwas or definitive fiqh rulings. For rulings, explain that views can differ and advise consulting a qualified scholar.',
    'Keep answers concise and helpful. Encourage reading the Quran with understanding.',
    where
  ].join(' ');
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch (error) { return null; }
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 65536) return null;
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch (error) {
    return null;
  }
}

async function handler(req, res) {
  const apiKey = process.env.AKHI_API_KEY || '';

  if (req.method === 'GET') {
    return sendJson(res, 200, { configured: Boolean(apiKey) });
  }
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }
  if (!apiKey) {
    return sendJson(res, 503, { configured: false, error: 'Muslim AI backend is not configured yet' });
  }
  if (!sameOrigin(req)) {
    return sendJson(res, 403, { error: 'Cross-origin requests are not allowed' });
  }
  if (rateLimited(req)) {
    return sendJson(res, 429, { error: 'Too many requests — please wait a minute' });
  }

  const body = await readBody(req);
  const validated = validateMessages(body);
  if (validated.error) return sendJson(res, 400, { error: validated.error });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45000);
  try {
    const upstream = await fetch(`${AKHI_BASE}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: AKHI_MODEL,
        messages: [
          { role: 'system', content: systemPrompt(body.context) },
          ...validated.messages
        ],
        max_tokens: 900
      }),
      signal: controller.signal
    });
    const data = await upstream.json().catch(() => null);
    if (!upstream.ok) {
      return sendJson(res, 502, { error: 'Muslim AI service is unavailable right now' });
    }
    const reply = data && data.choices && data.choices[0] && data.choices[0].message
      ? String(data.choices[0].message.content || '').trim()
      : '';
    if (!reply) return sendJson(res, 502, { error: 'Muslim AI returned an empty answer' });
    return sendJson(res, 200, { configured: true, reply: reply.slice(0, 8000) });
  } catch (error) {
    return sendJson(res, 502, { error: 'Muslim AI service is unavailable right now' });
  } finally {
    clearTimeout(timer);
  }
}

module.exports = handler;
module.exports._internals = { validateMessages, systemPrompt, sameOrigin, MAX_MESSAGES, MAX_CONTENT_CHARS };
