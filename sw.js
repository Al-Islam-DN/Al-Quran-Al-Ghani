'use strict';

/* Al-Quran Al Ghani service worker.
   Defensive by design: every handler is wrapped so a failure here can
   never break the normal site, cache names are versioned, and old
   caches are cleaned up on activate.
   - App shell (same-origin): cache-first, network fills the cache.
   - AlQuran Cloud API GETs: stale-while-revalidate, so previously read
     surahs open offline.
   - Downloaded audio (the page fills AUDIO_CACHE via Cache Storage):
     cache-first; anything not downloaded streams from the network and
     is NOT auto-stored.
   - Everything else: straight to the network, untouched. */

const CACHE_VERSION = 'v6';
const SHELL_CACHE = `alquran-shell-${CACHE_VERSION}`;
const API_CACHE = `alquran-api-${CACHE_VERSION}`;
const AUDIO_CACHE = 'alquran-audio-v1';
const KNOWN_CACHES = [SHELL_CACHE, API_CACHE, AUDIO_CACHE];

const SHELL_URLS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './logo.webp',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(SHELL_CACHE);
        // Individual adds: one missing file must not fail the install.
        await Promise.all(SHELL_URLS.map(async (url) => {
          try {
            await cache.add(url);
          } catch (error) {
            // Skip whatever could not be cached.
          }
        }));
      } catch (error) {
        // Install proceeds regardless; runtime caching still applies.
      }
      try {
        await self.skipWaiting();
      } catch (error) {
        // Older worker keeps serving; harmless.
      }
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const names = await caches.keys();
        await Promise.all(names.map(async (name) => {
          if (!KNOWN_CACHES.includes(name) && name.startsWith('alquran-')) {
            try {
              await caches.delete(name);
            } catch (error) {
              // Leave it; a later activate will retry.
            }
          }
        }));
      } catch (error) {
        // Cleanup is best-effort.
      }
      try {
        await self.clients.claim();
      } catch (error) {
        // Pages pick the worker up on next navigation anyway.
      }
    })()
  );
});

self.addEventListener('fetch', (event) => {
  try {
    const request = event.request;
    if (!request || request.method !== 'GET') return;
    const url = new URL(request.url);

    // Downloaded audio: cache-first from the dedicated audio cache.
    if (url.hostname === 'everyayah.com' || url.hostname === 'cdn.islamic.network') {
      event.respondWith(
        (async () => {
          try {
            const cache = await caches.open(AUDIO_CACHE);
            const hit = await cache.match(request.url);
            if (hit) return hit;
          } catch (error) {
            // Fall through to the network.
          }
          return fetch(request);
        })()
      );
      return;
    }

    // AlQuran Cloud API: stale-while-revalidate (offline reading of
    // surahs that were opened before).
    if (url.hostname === 'api.alquran.cloud') {
      event.respondWith(
        (async () => {
          const cache = await caches.open(API_CACHE);
          const cached = await cache.match(request, { ignoreSearch: false });
          const network = fetch(request)
            .then(async (response) => {
              try {
                if (response && response.ok) await cache.put(request, response.clone());
              } catch (error) {
                // Caching is best-effort.
              }
              return response;
            })
            .catch(() => null);
          return cached || (await network) || fetch(request);
        })()
      );
      return;
    }

    // App shell (same-origin): cache-first, then network (+ store).
    if (url.origin === self.location.origin) {
      event.respondWith(
        (async () => {
          try {
            const cache = await caches.open(SHELL_CACHE);
            const hit = await cache.match(request, { ignoreSearch: true });
            if (hit) return hit;
            const response = await fetch(request);
            try {
              if (response && response.ok) await cache.put(request, response.clone());
            } catch (error) {
              // Caching is best-effort.
            }
            return response;
          } catch (error) {
            return fetch(request);
          }
        })()
      );
      return;
    }

    // Everything else (Quran.com API, Aladhan, Supabase, fonts):
    // untouched network requests.
  } catch (error) {
    // Never let a worker bug break a request: the browser falls back
    // to its default handling when respondWith was not called.
  }
});
