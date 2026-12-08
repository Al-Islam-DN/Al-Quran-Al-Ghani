'use strict';

/* ============================================================================
   SUPABASE ACCOUNT CONFIG — the public client config for this site's
   Supabase project (Project URL + public "anon" key; safe for frontend
   code). Sign-ins are live: the Email provider is enabled with email
   confirmation on. If either value were emptied, the site would treat
   accounts as "being set up" instead: the account panel explains that
   gracefully and the rest of the site works exactly as before (accounts
   are always optional).
   ========================================================================== */
const SUPABASE_URL = 'https://auodhdehdynebmhsmwxe.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF1b2RoZGVoZHluZWJtaHNtd3hlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3NjY0ODYsImV4cCI6MjExMjM0MjQ4Nn0.2XJJwoQyWyTgyUi5xjSMgHw1MFH9DxzKRKVnDV1ZPEU';

const API_BASE = 'https://api.alquran.cloud/v1';
const QURAN_API_BASE = 'https://api.quran.com/api/v4';
const ALADHAN_BASE = 'https://api.aladhan.com/v1';
const BISMILLAH = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
const NOTICE_KEY = 'alislammd_notice_seen';
const LAST_READ_KEY = 'alquran_last_read';
const FONT_SCALE_KEY = 'alquran_arabic_font_scale';
const TRANSLATION_KEY = 'alquran_translation_visible';
const RECITER_KEY = 'alquran_reciter';
const REPEAT_KEY = 'alquran_repeat';
const RANGE_KEY = 'alquran_range';
const SPEED_KEY = 'alquran_speed';
const SCRIPT_KEY = 'alquran_script';
const MUSHAF_KEY = 'alquran_mushaf';
const TAFSIR_ON_KEY = 'alquran_tafsir_visible';
const TAFSIR_ID_KEY = 'alquran_tafsir_id';
const TOUR_OFFER_KEY = 'alquran_tour_offered';
const ECHO_ON_KEY = 'alquran_echo_on';
const ECHO_LEVEL_KEY = 'alquran_echo_level';
const PRAYER_METHOD_KEY = 'alquran_prayer_method';
const PRAYER_LOCATION_KEY = 'alquran_prayer_location';

// Reciters verified live against https://api.alquran.cloud/v1/edition/format/audio
// AND spot-checked on surahs 1 and 36: every per-ayah edition below returns a
// non-empty per-ayah audio URL for every ayah. Sheikh Yasser Al-Dosari's
// AlQuran Cloud edition "ar.yasseraldossari" is surah-by-surah only (its
// ayahs carry no per-ayah audio), so his per-ayah files come from EveryAyah
// instead — folder "Yasser_Ad-Dussary_128kbps", files named {SSS}{AAA}.mp3
// (3-digit surah + 3-digit ayah). Verified live with ranged GETs: 001001,
// 002255, 002286, 036001 and 114006 all return HTTP 206 with content type
// audio/mpeg, and a bogus file (999999) returns 404, so the pattern is
// real. With `everyayah` set, fetchSurahAyahs synthesizes each ayah's
// audio URL from that folder and Dosari works like every other per-ayah
// reciter (per-ayah play, highlight, repeat, range repeat, speed, echo).
const RECITERS = [
  { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy' },
  { id: 'ar.yasseraldossari', name: 'Sheikh Yasser Al-Dosari', everyayah: 'Yasser_Ad-Dussary_128kbps' },
  { id: 'ar.husary', name: 'Mahmoud Khalil Al-Husary' },
  { id: 'ar.minshawi', name: 'Mohamed Siddiq El-Minshawi' },
  { id: 'ar.abdulbasitmurattal', name: 'Abdul Basit' },
  { id: 'ar.hudhaify', name: 'Ali Al-Hudhaify' },
  { id: 'ar.mahermuaiqly', name: 'Maher Al Muaiqly' },
  { id: 'ar.saoodshuraym', name: 'Saood ash-Shuraym' },
  { id: 'ar.ahmedajamy', name: 'Ahmed ibn Ali al-Ajamy' },
  { id: 'ar.hanirifai', name: 'Hani ar-Rifai' },
  { id: 'ar.abdullahbasfar', name: 'Abdullah Basfar' },
  { id: 'ar.muhammadjibreel', name: 'Muhammad Jibreel' },
  { id: 'ar.ibrahimakhbar', name: 'Ibrahim Akhdar' }
];
const FALLBACK_RECITER = 'ar.alafasy';
const REPEAT_OPTIONS = [1, 3, 5, 10, 25, 50, 100];
const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5];

// Tafsir sources verified live against
// https://api.quran.com/api/v4/resources/tafsirs (content loads per surah from
// /tafsirs/{id}/by_chapter/{n}). Ma'arif al-Qur'an by Mufti Muhammad Shafi
// is id 168 in the API (id 169 is Ibn Kathir Abridged).
const TAFSIRS = [
  { id: 168, short: "Ma'arif al-Qur'an", label: "Ma'arif al-Qur'an — Mufti Muhammad Shafi (English)", rtl: false, lang: 'en' },
  { id: 169, short: 'Ibn Kathir (Abridged)', label: 'Ibn Kathir (Abridged) (English)', rtl: false, lang: 'en' },
  { id: 160, short: 'Tafsir Ibn Kathir', label: 'Tafsir Ibn Kathir (Urdu)', rtl: true, lang: 'ur' },
  { id: 14, short: 'Tafsir Ibn Kathir', label: 'Tafsir Ibn Kathir (Arabic)', rtl: true, lang: 'ar' }
];

// AlQuran Cloud has no Indo-Pak text edition (verified against
// /v1/edition/format/text), so both script modes read the Uthmani text;
// "Indo-Pak" mode switches the Arabic typeface to Noto Nastaliq Urdu.
const TEXT_EDITION_BY_SCRIPT = { uthmani: 'quran-uthmani', indopak: 'quran-uthmani' };

// Prayer times come from the Aladhan API (free, no key). Method ids follow
// Aladhan's calculation-method numbering.
const PRAYER_METHODS = [
  { id: 2, label: 'ISNA — North America' },
  { id: 3, label: 'Muslim World League' },
  { id: 5, label: 'Egyptian General Authority' },
  { id: 4, label: 'Makkah — Umm al-Qura' },
  { id: 1, label: 'Karachi' }
];
const PRAYER_NAMES = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
const KAABA = { lat: 21.4225, lng: 39.8262 };

// Playback-queue sentinel for a whole-surah file (full-surah reciters).
const SURAH_ENTRY = -1;

const elements = {
  homeView: document.getElementById('homeView'),
  readerView: document.getElementById('readerView'),
  brandButton: document.getElementById('brandButton'),
  headerNote: document.getElementById('headerNote'),
  surahSearch: document.getElementById('surahSearch'),
  surahGrid: document.getElementById('surahGrid'),
  surahCount: document.getElementById('surahCount'),
  noResults: document.getElementById('noResults'),
  homeStatus: document.getElementById('homeStatus'),
  continueCard: document.getElementById('continueCard'),
  continueText: document.getElementById('continueText'),
  continueButton: document.getElementById('continueButton'),
  readerMeta: document.getElementById('readerMeta'),
  readerArabicName: document.getElementById('readerArabicName'),
  readerEnglishName: document.getElementById('readerEnglishName'),
  readerTranslationName: document.getElementById('readerTranslationName'),
  readerStatus: document.getElementById('readerStatus'),
  bismillah: document.getElementById('bismillah'),
  ayahList: document.getElementById('ayahList'),
  playAllButton: document.getElementById('playAllButton'),
  stopAudioButton: document.getElementById('stopAudioButton'),
  audioStatus: document.getElementById('audioStatus'),
  reciterNow: document.getElementById('reciterNow'),
  reciterSelect: document.getElementById('reciterSelect'),
  repeatSelect: document.getElementById('repeatSelect'),
  rangeFrom: document.getElementById('rangeFrom'),
  rangeTo: document.getElementById('rangeTo'),
  playRangeButton: document.getElementById('playRangeButton'),
  speedSelect: document.getElementById('speedSelect'),
  mushafSelect: document.getElementById('mushafSelect'),
  mushafOverlay: document.getElementById('mushafOverlay'),
  mushafSkip: document.getElementById('mushafSkip'),
  micToggle: document.getElementById('micToggle'),
  micStatus: document.getElementById('micStatus'),
  micHeard: document.getElementById('micHeard'),
  micMistakes: document.getElementById('micMistakes'),
  micMistakesTotal: document.getElementById('micMistakesTotal'),
  micMistakesDetail: document.getElementById('micMistakesDetail'),
  echoToggle: document.getElementById('echoToggle'),
  echoLevel: document.getElementById('echoLevel'),
  echoLevelValue: document.getElementById('echoLevelValue'),
  echoNote: document.getElementById('echoNote'),
  echoPlayer: document.getElementById('echoPlayer'),
  prayerHijri: document.getElementById('prayerHijri'),
  prayerGregorian: document.getElementById('prayerGregorian'),
  prayerNext: document.getElementById('prayerNext'),
  prayerNextLabel: document.getElementById('prayerNextLabel'),
  prayerCountdown: document.getElementById('prayerCountdown'),
  prayerGrid: document.getElementById('prayerGrid'),
  prayerQibla: document.getElementById('prayerQibla'),
  prayerLocate: document.getElementById('prayerLocate'),
  prayerCityForm: document.getElementById('prayerCityForm'),
  prayerCity: document.getElementById('prayerCity'),
  prayerCountry: document.getElementById('prayerCountry'),
  prayerMethod: document.getElementById('prayerMethod'),
  prayerLocationLabel: document.getElementById('prayerLocationLabel'),
  prayerStatus: document.getElementById('prayerStatus'),
  tafsirToggle: document.getElementById('tafsirToggle'),
  tafsirSelect: document.getElementById('tafsirSelect'),
  tafsirStatus: document.getElementById('tafsirStatus'),
  fontDecrease: document.getElementById('fontDecrease'),
  fontIncrease: document.getElementById('fontIncrease'),
  fontSizeValue: document.getElementById('fontSizeValue'),
  translationToggle: document.getElementById('translationToggle'),
  audioPlayer: document.getElementById('audioPlayer'),
  noticeOverlay: document.getElementById('noticeOverlay'),
  noticeUnderstand: document.getElementById('noticeUnderstand'),
  tourButton: document.getElementById('tourButton'),
  tourPrompt: document.getElementById('tourPrompt'),
  tourPromptStart: document.getElementById('tourPromptStart'),
  tourPromptDismiss: document.getElementById('tourPromptDismiss'),
  tourOverlay: document.getElementById('tourOverlay'),
  tourHighlight: document.getElementById('tourHighlight'),
  tourCard: document.getElementById('tourCard'),
  tourStepCount: document.getElementById('tourStepCount'),
  tourCardTitle: document.getElementById('tourCardTitle'),
  tourCardText: document.getElementById('tourCardText'),
  tourBack: document.getElementById('tourBack'),
  tourNext: document.getElementById('tourNext'),
  tourSkip: document.getElementById('tourSkip'),
  accountButton: document.getElementById('accountButton'),
  accountMenu: document.getElementById('accountMenu'),
  accountMenuEmail: document.getElementById('accountMenuEmail'),
  accountDetailsButton: document.getElementById('accountDetailsButton'),
  signOutButton: document.getElementById('signOutButton'),
  accountOverlay: document.getElementById('accountOverlay'),
  accountClose: document.getElementById('accountClose'),
  accountTitle: document.getElementById('accountTitle'),
  accountSetup: document.getElementById('accountSetup'),
  authTabs: document.getElementById('authTabs'),
  authTabSignIn: document.getElementById('authTabSignIn'),
  authTabSignUp: document.getElementById('authTabSignUp'),
  authForm: document.getElementById('authForm'),
  authEmail: document.getElementById('authEmail'),
  authPassword: document.getElementById('authPassword'),
  authPasswordToggle: document.getElementById('authPasswordToggle'),
  passwordHint: document.getElementById('passwordHint'),
  authMessage: document.getElementById('authMessage'),
  authSubmit: document.getElementById('authSubmit'),
  verifyAlert: document.getElementById('verifyAlert'),
  verifyEmail: document.getElementById('verifyEmail'),
  resendButton: document.getElementById('resendButton'),
  accountDetails: document.getElementById('accountDetails'),
  accountDetailEmail: document.getElementById('accountDetailEmail'),
  accountDetailSince: document.getElementById('accountDetailSince'),
  detailsSignOut: document.getElementById('detailsSignOut'),
  backButtons: [
    document.getElementById('backButton'),
    document.getElementById('backButtonBottom')
  ],
  previousButtons: [
    document.getElementById('prevSurahTop'),
    document.getElementById('prevSurahBottom')
  ],
  nextButtons: [
    document.getElementById('nextSurahTop'),
    document.getElementById('nextSurahBottom')
  ]
};

function readReciterSetting() {
  const saved = storageGet(RECITER_KEY);
  return RECITERS.some((reciter) => reciter.id === saved) ? saved : FALLBACK_RECITER;
}

function readRepeatSetting() {
  const value = Number(storageGet(REPEAT_KEY));
  return REPEAT_OPTIONS.includes(value) ? value : 1;
}

function readSpeedSetting() {
  const value = Number(storageGet(SPEED_KEY));
  return SPEED_OPTIONS.includes(value) ? value : 1;
}

function readScriptSetting() {
  return storageGet(SCRIPT_KEY) === 'indopak' ? 'indopak' : 'uthmani';
}

// Mushaf choices for the first-visit picker and the reader toolbar. The
// mushaf setting subsumes the old Script toggle: 'indopak' selects the
// Nastaliq presentation, the others use the Uthmani typeface. A stored
// script preference from before the picker existed maps across
// (indopak → Indo-Pak, uthmani → Regular).
// - regular:   the continuous ayah list.
// - uthmani15: Madani page-by-page reading. AlQuran Cloud ayah objects
//   carry a verified Madani `page` field (1..604), so the open surah is
//   grouped by its real pages.
// - indopak:   Nastaliq (Indo-Pak) font view, continuous. The Quran.com
//   API's Indo-Pak text endpoint carries no Indo-Pak page numbers (its
//   by_page endpoint only exposes Madani page numbers), so there is no
//   verified Indo-Pak pagination to page by — checked live.
const MUSHAFS = [
  { id: 'regular', label: 'Regular', blurb: 'The familiar scrolling list of ayahs, with translation and audio for each ayah.' },
  { id: 'uthmani15', label: 'Uthmani — 15-line pages', blurb: 'Read page by page like the printed Madani mushaf (604 pages), in the Uthmani script.' },
  { id: 'indopak', label: 'Indo-Pak', blurb: 'Indo-Pak font view — the Nastaliq-style script, as a continuous list.' }
];

function readMushafSetting() {
  const saved = storageGet(MUSHAF_KEY);
  if (MUSHAFS.some((mushaf) => mushaf.id === saved)) return saved;
  return readScriptSetting() === 'indopak' ? 'indopak' : 'regular';
}

const INITIAL_MUSHAF = readMushafSetting();

function readTafsirSetting() {
  const value = Number(storageGet(TAFSIR_ID_KEY));
  return TAFSIRS.some((tafsir) => tafsir.id === value) ? value : TAFSIRS[0].id;
}

function readEchoLevelSetting() {
  const raw = storageGet(ECHO_LEVEL_KEY);
  if (raw === null) return 35;
  const value = Number(raw);
  return Number.isFinite(value) && value >= 0 && value <= 100 ? value : 35;
}

function readPrayerMethodSetting() {
  const value = Number(storageGet(PRAYER_METHOD_KEY));
  return PRAYER_METHODS.some((method) => method.id === value) ? value : 2;
}

function readPrayerLocationSetting() {
  try {
    const saved = JSON.parse(storageGet(PRAYER_LOCATION_KEY));
    if (saved && saved.type === 'coords' && Number.isFinite(saved.lat) && Number.isFinite(saved.lng)) {
      return { type: 'coords', lat: saved.lat, lng: saved.lng, label: saved.label || 'Your location' };
    }
    if (saved && saved.type === 'city' && saved.city && saved.country) {
      return { type: 'city', city: String(saved.city), country: String(saved.country) };
    }
  } catch (error) {
    // Fall through to the default location.
  }
  return { type: 'city', city: 'New York', country: 'United States' };
}

const state = {
  surahs: [],
  currentSurah: null,
  ayahs: [],
  surahAudio: '',
  surahCache: new Map(),
  tafsirCache: new Map(),
  playingIndex: -1,
  surahFilePlaying: false,
  playbackMode: null,
  queue: [],
  queuePos: -1,
  repeatIteration: 0,
  range: { from: 1, to: 1 },
  rangeBlock: 0,
  fontScale: readNumberSetting(FONT_SCALE_KEY, 1),
  translationVisible: readBooleanSetting(TRANSLATION_KEY, true),
  reciter: readReciterSetting(),
  repeatCount: readRepeatSetting(),
  speed: readSpeedSetting(),
  mushaf: INITIAL_MUSHAF,
  script: INITIAL_MUSHAF === 'indopak' ? 'indopak' : 'uthmani',
  pageIndex: 0,
  tafsirOn: readBooleanSetting(TAFSIR_ON_KEY, false),
  tafsirId: readTafsirSetting(),
  audioNote: '',
  pendingAyah: null,
  ayahObserver: null,
  echo: {
    on: readBooleanSetting(ECHO_ON_KEY, false),
    level: readEchoLevelSetting(),
    ctx: null,
    nodes: null,
    active: false,
    failed: false
  },
  prayer: {
    method: readPrayerMethodSetting(),
    location: readPrayerLocationSetting(),
    todayTimes: null,
    timer: null
  },
  mic: {
    on: false,
    recognition: null,
    running: false,
    ayahIndex: 0,
    wordPos: 0,
    finalWords: [],
    interimWords: [],
    restarts: 0,
    restartTimer: null,
    mistakes: [],
    committed: null,
    startOffset: 0,
    followAyah: null
  }
};

function storageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function storageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    // Reading still works when storage is unavailable (for example, private mode).
  }
}

function storageRemove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    // Nothing to remove when storage is unavailable.
  }
}

function readNumberSetting(key, fallback) {
  const value = Number(storageGet(key));
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function readBooleanSetting(key, fallback) {
  const value = storageGet(key);
  if (value === 'true') return true;
  if (value === 'false') return false;
  return fallback;
}

function revelationLabel(type) {
  if (type === 'Meccan') return 'Makkah';
  if (type === 'Medinan') return 'Madinah';
  return type || '';
}

function surahMeta(surah) {
  return `${surah.numberOfAyahs} verses · ${revelationLabel(surah.revelationType)}`;
}

function reciterName(id) {
  const reciter = RECITERS.find((item) => item.id === id);
  return reciter ? reciter.name : id;
}

function everyAyahUrl(folder, surahNumber, ayahNumber) {
  const pad = (value) => String(value).padStart(3, '0');
  return `https://everyayah.com/data/${folder}/${pad(surahNumber)}${pad(ayahNumber)}.mp3`;
}

function isSurahFileReciter(id) {
  const reciter = RECITERS.find((item) => item.id === id);
  return Boolean(reciter && reciter.surahFile);
}

// Whole-surah playback applies only while a full-surah reciter is selected
// AND the current surah actually delivered a whole-surah file (if the
// Dosari fetch failed and we fell back to Alafasy, surahAudio is empty and
// the reader behaves as a normal per-ayah reader again).
function isSurahFileMode() {
  return isSurahFileReciter(state.reciter) && Boolean(state.surahAudio);
}

// Playback runs on the plain player, or on the echo player while Echo is
// live. Everything in the playback engine goes through this helper.
function activePlayer() {
  return state.echo.active ? elements.echoPlayer : elements.audioPlayer;
}

function currentTafsir() {
  return TAFSIRS.find((item) => item.id === state.tafsirId) || TAFSIRS[0];
}

function buildEditions(reciterId) {
  const textEdition = TEXT_EDITION_BY_SCRIPT[state.script] || 'quran-uthmani';
  return `${textEdition},en.sahih,${reciterId}`;
}

function setStatus(element, message, options = {}) {
  element.replaceChildren();
  element.classList.toggle('error', Boolean(options.error));
  if (!message) {
    element.hidden = true;
    return;
  }

  element.hidden = false;
  const text = document.createElement('p');
  text.textContent = message;
  element.append(text);

  if (options.retry) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button button-gold';
    button.textContent = 'Retry';
    button.addEventListener('click', options.retry);
    element.append(button);
  }
}

function setMicStatus(message) {
  elements.micStatus.textContent = message || '';
  elements.micStatus.hidden = !message;
}

function setTafsirStatus(message, options = {}) {
  elements.tafsirStatus.textContent = message || '';
  elements.tafsirStatus.classList.toggle('error', Boolean(options.error));
  elements.tafsirStatus.hidden = !message;
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed with ${response.status}`);
  }
  const payload = await response.json();
  if (!payload || payload.code !== 200 || !payload.data) {
    throw new Error('The Quran service returned an unexpected response.');
  }
  return payload.data;
}

async function loadSurahs() {
  setStatus(elements.homeStatus, 'Loading the 114 surahs…');
  try {
    const data = await fetchJson(`${API_BASE}/surah`);
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('No surahs were returned.');
    }
    state.surahs = data.slice().sort((a, b) => a.number - b.number);
    elements.homeStatus.hidden = true;
    renderSurahList();
    updateContinueCard();
  } catch (error) {
    renderSurahList();
    setStatus(elements.homeStatus, 'We could not load the surah list. Please check your connection and try again.', {
      error: true,
      retry: loadSurahs
    });
  }
}

function renderSurahList() {
  const query = elements.surahSearch.value.trim().toLowerCase();
  const filtered = state.surahs.filter((surah) => {
    if (!query) return true;
    return String(surah.number).includes(query)
      || surah.englishName.toLowerCase().includes(query)
      || surah.englishNameTranslation.toLowerCase().includes(query)
      || surah.name.includes(query);
  });

  elements.surahGrid.replaceChildren();
  filtered.forEach((surah) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'surah-card';
    card.setAttribute('aria-label', `Open Surah ${surah.number}, ${surah.englishName}`);

    const number = document.createElement('span');
    number.className = 'surah-number';
    const numberText = document.createElement('span');
    numberText.textContent = surah.number;
    number.append(numberText);

    const main = document.createElement('span');
    main.className = 'surah-card-main';
    const name = document.createElement('strong');
    name.textContent = surah.englishName;
    const meaning = document.createElement('small');
    meaning.textContent = `${surah.englishNameTranslation} · ${surahMeta(surah)}`;
    main.append(name, meaning);

    const arabic = document.createElement('span');
    arabic.className = 'surah-card-arabic';
    arabic.lang = 'ar';
    arabic.dir = 'rtl';
    arabic.textContent = surah.name;

    card.append(number, main, arabic);
    card.addEventListener('click', () => openSurah(surah.number));
    elements.surahGrid.append(card);
  });

  elements.surahCount.textContent = state.surahs.length
    ? `${filtered.length} of ${state.surahs.length} surahs`
    : '';
  elements.noResults.hidden = state.surahs.length === 0 || filtered.length > 0;
}

function getLastRead() {
  try {
    const saved = JSON.parse(storageGet(LAST_READ_KEY));
    if (!saved || !Number.isInteger(saved.surah) || !Number.isInteger(saved.ayah)) return null;
    return saved;
  } catch (error) {
    return null;
  }
}

function saveLastRead(surahNumber, ayahNumber) {
  storageSet(LAST_READ_KEY, JSON.stringify({ surah: surahNumber, ayah: ayahNumber }));
  updateContinueCard();
  markBookmarkedAyah();
}

function clearLastRead() {
  storageRemove(LAST_READ_KEY);
  updateContinueCard();
  markBookmarkedAyah();
}

function updateContinueCard() {
  const saved = getLastRead();
  const surah = saved && state.surahs.find((item) => item.number === saved.surah);
  if (!saved || !surah || saved.ayah < 1 || saved.ayah > surah.numberOfAyahs) {
    elements.continueCard.hidden = true;
    return;
  }

  elements.continueText.textContent = `Surah ${surah.number} · ${surah.englishName} — Ayah ${saved.ayah}`;
  elements.continueCard.hidden = false;
}

function showHome() {
  stopAudio();
  stopMic();
  disconnectAyahObserver();
  state.currentSurah = null;
  state.ayahs = [];
  state.surahAudio = '';
  elements.readerView.hidden = true;
  elements.homeView.hidden = false;
  updateContinueCard();
  startPrayerCountdown();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showReader() {
  elements.homeView.hidden = true;
  elements.readerView.hidden = false;
  stopPrayerCountdown();
}

function stripBismillah(text) {
  return text && text.startsWith(BISMILLAH) ? text.slice(BISMILLAH.length).trimStart() : text;
}

function mergeEditions(editions) {
  if (!Array.isArray(editions) || editions.length < 3) {
    throw new Error('The surah editions were incomplete.');
  }

  const [arabicEdition, translationEdition, audioEdition] = editions;
  const translations = new Map(
    (translationEdition.ayahs || []).map((ayah) => [ayah.numberInSurah, ayah.text])
  );
  const audioUrls = new Map(
    (audioEdition.ayahs || []).map((ayah) => [ayah.numberInSurah, ayah.audio])
  );

  const ayahs = (arabicEdition.ayahs || []).map((ayah) => ({
    numberInSurah: ayah.numberInSurah,
    arabic: ayah.text,
    translation: translations.get(ayah.numberInSurah) || '',
    audio: audioUrls.get(ayah.numberInSurah) || '',
    // Madani mushaf page (1..604) — the quran-uthmani edition carries a
    // verified `page` field on every ayah (spot-checked live, surah 36:
    // pages 440–445). Used by the Uthmani 15-line page mode.
    page: Number.isFinite(ayah.page) ? ayah.page : null
  })).sort((a, b) => a.numberInSurah - b.numberInSurah);

  // Surah-by-surah editions (e.g. Sheikh Yasser Al-Dosari) carry one
  // whole-surah file on the edition object instead of per-ayah audio.
  return { ayahs, surahAudio: audioEdition.audio || '' };
}

async function fetchSurahAyahs(surahNumber) {
  const cacheKey = `${surahNumber}|${state.reciter}`;
  const cached = state.surahCache.get(cacheKey);
  if (cached) return cached;

  let result;
  try {
    const editions = await fetchJson(`${API_BASE}/surah/${surahNumber}/editions/${buildEditions(state.reciter)}`);
    result = mergeEditions(editions);
    const reciter = RECITERS.find((item) => item.id === state.reciter);
    if (reciter && reciter.everyayah) {
      // This reciter's AlQuran Cloud edition is surah-only, so per-ayah
      // audio comes from EveryAyah (verified — see the RECITERS note).
      result.ayahs.forEach((ayah) => {
        ayah.audio = everyAyahUrl(reciter.everyayah, surahNumber, ayah.numberInSurah);
      });
      result.surahAudio = '';
    }
  } catch (error) {
    if (state.reciter === FALLBACK_RECITER) throw error;
    // Chosen reciter failed: fall back to Alafasy audio for this surah.
    const editions = await fetchJson(`${API_BASE}/surah/${surahNumber}/editions/${buildEditions(FALLBACK_RECITER)}`);
    result = mergeEditions(editions);
    state.audioNote = `${reciterName(state.reciter)} audio could not be loaded — playing ${reciterName(FALLBACK_RECITER)} instead.`;
  }
  state.surahCache.set(cacheKey, result);
  return result;
}

async function openSurah(surahNumber, targetAyah = null) {
  const surah = state.surahs.find((item) => item.number === surahNumber);
  if (!surah) return;

  stopAudio();
  stopMic();
  disconnectAyahObserver();
  showReader();
  state.currentSurah = surah;
  state.ayahs = [];
  state.surahAudio = '';
  state.pendingAyah = targetAyah;
  state.audioNote = '';
  renderReaderHeader(surah);
  elements.ayahList.replaceChildren();
  elements.bismillah.hidden = true;
  setStatus(elements.readerStatus, `Loading Surah ${surah.englishName}…`);
  setTafsirStatus('');
  updateSurahNavigation();
  window.scrollTo({ top: 0, behavior: 'auto' });

  try {
    const result = await fetchSurahAyahs(surahNumber);
    const ayahs = result.ayahs;

    if (!state.currentSurah || state.currentSurah.number !== surahNumber) return;
    state.ayahs = ayahs;
    state.surahAudio = result.surahAudio || '';
    elements.readerStatus.hidden = true;

    const ayahToSave = targetAyah && ayahs.some((ayah) => ayah.numberInSurah === targetAyah)
      ? targetAyah
      : 1;
    // In page mode, open on the page holding the ayah we are heading to.
    state.pageIndex = 0;
    showPageContaining(ayahToSave);
    renderAyahs();
    saveLastRead(surahNumber, ayahToSave);

    if (targetAyah) {
      requestAnimationFrame(() => scrollToAyah(targetAyah, 'auto'));
    }
  } catch (error) {
    if (!state.currentSurah || state.currentSurah.number !== surahNumber) return;
    setStatus(elements.readerStatus, 'We could not load this surah. Please check your connection and try again.', {
      error: true,
      retry: () => openSurah(surahNumber, targetAyah)
    });
  }
}

function renderReaderHeader(surah) {
  elements.readerMeta.textContent = `Surah ${surah.number} · ${surahMeta(surah)}`;
  elements.readerArabicName.textContent = surah.name;
  elements.readerEnglishName.textContent = surah.englishName;
  elements.readerTranslationName.textContent = surah.englishNameTranslation;
}

function ayahDisplayText(surah, ayah) {
  return surah.number !== 1 && surah.number !== 9 && ayah.numberInSurah === 1
    ? stripBismillah(ayah.arabic)
    : ayah.arabic;
}

function renderAyahs() {
  const surah = state.currentSurah;
  if (!surah) return;

  const showBismillah = surah.number !== 1 && surah.number !== 9;
  elements.bismillah.hidden = !showBismillah;
  elements.bismillah.textContent = showBismillah ? BISMILLAH : '';

  elements.ayahList.classList.toggle('hide-translation', !state.translationVisible);
  elements.ayahList.replaceChildren();

  visibleAyahEntries().forEach(({ ayah, index }) => {
    const article = document.createElement('article');
    article.className = 'ayah-card';
    article.id = `ayah-${ayah.numberInSurah}`;
    article.dataset.ayah = String(ayah.numberInSurah);

    const top = document.createElement('div');
    top.className = 'ayah-top';

    const badge = document.createElement('span');
    badge.className = 'ayah-number';
    badge.textContent = ayah.numberInSurah;
    badge.setAttribute('aria-label', `Ayah ${ayah.numberInSurah}`);

    const actions = document.createElement('div');
    actions.className = 'ayah-actions';

    const playButton = document.createElement('button');
    playButton.type = 'button';
    playButton.className = 'ayah-action ayah-play-button';
    playButton.dataset.index = String(index);
    playButton.textContent = '▶';
    if (isSurahFileMode()) {
      // Full-surah reciter: there is no per-ayah file to play.
      playButton.disabled = true;
      playButton.title = 'Full-surah reciter';
      playButton.setAttribute('aria-label', `Ayah ${ayah.numberInSurah} — full-surah reciter, use Play all to hear the whole surah`);
    } else {
      playButton.setAttribute('aria-label', `Play ayah ${ayah.numberInSurah}`);
      playButton.disabled = !ayah.audio;
    }
    playButton.addEventListener('click', () => toggleAyahPlayback(index));

    const micButton = document.createElement('button');
    micButton.type = 'button';
    micButton.className = 'ayah-action ayah-mic-button';
    micButton.dataset.ayah = String(ayah.numberInSurah);
    micButton.textContent = '🎤';
    micButton.title = 'Start Mic mode here';
    micButton.setAttribute('aria-label', `Start Mic mode at ayah ${ayah.numberInSurah}`);
    micButton.addEventListener('click', (event) => {
      event.stopPropagation();
      handleAyahMicButton(index);
    });

    const bookmarkButton = document.createElement('button');
    bookmarkButton.type = 'button';
    bookmarkButton.className = 'ayah-action ayah-bookmark-button';
    bookmarkButton.dataset.ayah = String(ayah.numberInSurah);
    bookmarkButton.textContent = '☆';
    bookmarkButton.setAttribute('aria-label', `Bookmark ayah ${ayah.numberInSurah}`);
    bookmarkButton.setAttribute('aria-pressed', 'false');
    bookmarkButton.addEventListener('click', () => toggleBookmark(ayah.numberInSurah));

    actions.append(playButton, micButton, bookmarkButton);
    top.append(badge, actions);

    // Click-to-follow (Mic mode on): clicking the ayah moves the follow
    // position to it, and clicking a word starts from that word. Buttons
    // keep their own behavior.
    article.addEventListener('click', (event) => {
      if (!state.mic.on) return;
      if (event.target.closest('button')) return;
      const wordSpan = event.target.closest('.word');
      if (wordSpan && article.contains(wordSpan)) {
        const spans = Array.from(article.querySelectorAll('.word'));
        const wordIndex = spans.indexOf(wordSpan);
        if (wordIndex >= 0) {
          jumpMicToAyah(index, wordIndex);
          return;
        }
      }
      jumpMicToAyah(index);
    });

    const displayText = ayahDisplayText(surah, ayah);
    ayah.displayText = displayText;
    ayah.micPairs = micWordPairs(displayText);

    const arabic = document.createElement('p');
    arabic.className = 'arabic-text';
    arabic.lang = 'ar';
    arabic.dir = 'rtl';
    if (state.mic.on) {
      ayah.micPairs.forEach((pair) => {
        const span = document.createElement('span');
        span.className = 'word';
        span.textContent = pair.raw;
        arabic.append(span, document.createTextNode(' '));
      });
      // Re-apply any mistakes already recorded for this ayah this session
      // (renderAyahs can run again mid-session, e.g. toggling tafsir).
      applyMistakeClasses(arabic.querySelectorAll('.word'), index);
    } else {
      arabic.textContent = displayText;
    }

    article.append(top, arabic);

    if (ayah.translation) {
      const translation = document.createElement('p');
      translation.className = 'translation-text';
      translation.textContent = ayah.translation;
      article.append(translation);
    }

    if (state.tafsirOn) {
      const block = document.createElement('div');
      block.className = 'tafsir-block';
      block.dataset.tafsirFor = String(ayah.numberInSurah);
      block.hidden = true;

      const heading = document.createElement('p');
      heading.className = 'tafsir-heading';
      heading.textContent = `Tafsir · Ayah ${ayah.numberInSurah} — ${currentTafsir().short}`;
      const body = document.createElement('div');
      body.className = 'tafsir-body';
      block.append(heading, body);
      article.append(block);
    }

    elements.ayahList.append(article);
  });

  applyFontScale();
  markBookmarkedAyah();
  populateRangeControls();
  updatePlaybackUi();
  observeAyahs();
  if (state.mic.on) markMicActiveCard(false);
  if (state.tafsirOn) loadTafsir();
  updatePageNav();
}

function markBookmarkedAyah() {
  const saved = getLastRead();
  document.querySelectorAll('.ayah-card').forEach((card) => {
    const isSaved = Boolean(
      state.currentSurah
      && saved
      && saved.surah === state.currentSurah.number
      && saved.ayah === Number(card.dataset.ayah)
    );
    card.classList.toggle('bookmarked', isSaved);
  });
  document.querySelectorAll('.ayah-bookmark-button').forEach((button) => {
    const isSaved = Boolean(
      state.currentSurah
      && saved
      && saved.surah === state.currentSurah.number
      && saved.ayah === Number(button.dataset.ayah)
    );
    button.textContent = isSaved ? '★' : '☆';
    button.setAttribute('aria-pressed', String(isSaved));
    button.setAttribute('aria-label', `${isSaved ? 'Remove bookmark from' : 'Bookmark'} ayah ${button.dataset.ayah}`);
  });
}

function toggleBookmark(ayahNumber) {
  if (!state.currentSurah) return;
  const saved = getLastRead();
  if (saved && saved.surah === state.currentSurah.number && saved.ayah === ayahNumber) {
    clearLastRead();
  } else {
    saveLastRead(state.currentSurah.number, ayahNumber);
    scrollToAyah(ayahNumber, 'smooth');
  }
}

function scrollToAyah(ayahNumber, behavior = 'smooth') {
  let target = document.getElementById(`ayah-${ayahNumber}`);
  if (!target && isPageMode()) {
    // The ayah lives on another mushaf page — flip to its page first
    // (audio advance, mic advance and bookmark jumps all land here).
    const groups = pageGroups();
    const groupIndex = groups.findIndex((group) => group.entries.some((entry) => entry.ayah.numberInSurah === ayahNumber));
    if (groupIndex >= 0 && groupIndex !== state.pageIndex) {
      state.pageIndex = groupIndex;
      renderAyahs();
      target = document.getElementById(`ayah-${ayahNumber}`);
    }
  }
  if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ block: 'center', behavior });
  }
}

function observeAyahs() {
  disconnectAyahObserver();
  if (!('IntersectionObserver' in window)) return;

  state.ayahObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top))[0];
    if (visible && state.currentSurah && state.playingIndex === -1) {
      const ayahNumber = Number(visible.target.dataset.ayah);
      const saved = getLastRead();
      if (!saved || saved.surah !== state.currentSurah.number || saved.ayah !== ayahNumber) {
        saveLastRead(state.currentSurah.number, ayahNumber);
      }
    }
  }, { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 });

  document.querySelectorAll('.ayah-card').forEach((card) => state.ayahObserver.observe(card));
}

function disconnectAyahObserver() {
  if (state.ayahObserver) {
    state.ayahObserver.disconnect();
    state.ayahObserver = null;
  }
}

function updateSurahNavigation() {
  if (!state.currentSurah) return;
  const number = state.currentSurah.number;
  elements.previousButtons.forEach((button) => { button.disabled = number <= 1; });
  elements.nextButtons.forEach((button) => { button.disabled = number >= 114; });
}

function applyFontScale() {
  state.fontScale = Math.min(1.5, Math.max(0.8, state.fontScale));
  elements.readerView.style.setProperty('--arabic-size', `${(2.45 * state.fontScale).toFixed(2)}rem`);
  elements.fontSizeValue.textContent = `${Math.round(state.fontScale * 100)}%`;
  elements.fontDecrease.disabled = state.fontScale <= 0.8;
  elements.fontIncrease.disabled = state.fontScale >= 1.5;
  storageSet(FONT_SCALE_KEY, String(state.fontScale));
}

function setTranslationVisible(visible) {
  state.translationVisible = visible;
  elements.translationToggle.checked = visible;
  elements.ayahList.classList.toggle('hide-translation', !visible);
  storageSet(TRANSLATION_KEY, String(visible));
}

function applyScript() {
  document.body.classList.toggle('script-indopak', state.script === 'indopak');
  elements.mushafSelect.value = state.mushaf;
}

// Page mode is the Uthmani 15-line mushaf: the open surah's ayahs are
// grouped by their real Madani page numbers. (Indo-Pak has no verified
// page data — see the MUSHAFS note — so it reads as a continuous list.)
function isPageMode() {
  return state.mushaf === 'uthmani15';
}

function pageGroups() {
  const groups = [];
  let current = null;
  state.ayahs.forEach((ayah, index) => {
    const page = Number.isFinite(ayah.page) ? ayah.page : null;
    if (!current || current.page !== page) {
      current = { page, entries: [] };
      groups.push(current);
    }
    current.entries.push({ ayah, index });
  });
  return groups;
}

// The ayah entries renderAyahs should draw: everything in list modes,
// just the current page's ayahs in page mode.
function visibleAyahEntries() {
  const all = state.ayahs.map((ayah, index) => ({ ayah, index }));
  if (!isPageMode() || !state.ayahs.length) return all;
  const groups = pageGroups();
  const group = groups[Math.min(Math.max(0, state.pageIndex), groups.length - 1)];
  return group ? group.entries : all;
}

function updatePageNav() {
  const navs = document.querySelectorAll('.page-nav');
  if (!isPageMode() || !state.currentSurah || !state.ayahs.length) {
    navs.forEach((nav) => { nav.hidden = true; });
    return;
  }
  const groups = pageGroups();
  const index = Math.min(Math.max(0, state.pageIndex), groups.length - 1);
  const group = groups[index];
  const label = group && Number.isFinite(group.page) ? `Page ${group.page} of 604` : '';
  navs.forEach((nav) => {
    nav.hidden = false;
    const labelEl = nav.querySelector('.page-label');
    if (labelEl) labelEl.textContent = label;
    const prev = nav.querySelector('.page-prev');
    const next = nav.querySelector('.page-next');
    if (prev) prev.disabled = index <= 0;
    if (next) next.disabled = index >= groups.length - 1;
  });
}

function goToPage(pageIndex) {
  const groups = pageGroups();
  if (!groups.length) return;
  state.pageIndex = Math.min(Math.max(0, pageIndex), groups.length - 1);
  renderAyahs();
  const first = groups[state.pageIndex].entries[0];
  if (first) scrollToAyah(first.ayah.numberInSurah, 'auto');
  else window.scrollTo({ top: 0 });
}

// Position page mode on the page containing the given ayah.
function showPageContaining(ayahNumber) {
  if (!isPageMode()) return;
  const groups = pageGroups();
  const index = groups.findIndex((group) => group.entries.some((entry) => entry.ayah.numberInSurah === ayahNumber));
  state.pageIndex = index >= 0 ? index : 0;
}

// Switch the mushaf (picker or toolbar): persists the choice, keeps the
// legacy script key in step, re-derives the script presentation, and
// re-renders the open surah positioned at the last-read ayah.
function setMushaf(id) {
  if (!MUSHAFS.some((mushaf) => mushaf.id === id)) return;
  state.mushaf = id;
  state.script = id === 'indopak' ? 'indopak' : 'uthmani';
  storageSet(MUSHAF_KEY, id);
  storageSet(SCRIPT_KEY, state.script);
  applyScript();
  if (state.currentSurah && state.ayahs.length) {
    const saved = getLastRead();
    const anchor = saved && saved.surah === state.currentSurah.number ? saved.ayah : state.ayahs[0].numberInSurah;
    showPageContaining(anchor);
    renderAyahs();
  }
}

function updateReciterUi() {
  elements.reciterSelect.value = state.reciter;
  const suffix = isSurahFileReciter(state.reciter) ? ' · full-surah audio' : '';
  elements.reciterNow.textContent = `Reciter: ${reciterName(state.reciter)}${suffix}`;
  if (elements.headerNote) {
    elements.headerNote.textContent = `Arabic · Sahih International · ${reciterName(state.reciter)} recitation`;
  }
}

/* ---------------- Playback (queue-based, with per-ayah repeat) ---------------- */

function setPlayingCard() {
  document.querySelectorAll('.ayah-card').forEach((card, index) => {
    card.classList.toggle('playing', index === state.playingIndex);
  });
}

function updatePlaybackUi() {
  const player = activePlayer();
  const hasTrack = state.queuePos >= 0 && (state.playingIndex >= 0 || state.surahFilePlaying);
  const isPlaying = hasTrack && !player.paused && !player.ended;

  elements.playAllButton.textContent = state.playbackMode === 'all' && hasTrack
    ? (isPlaying ? '❚❚ Pause all' : '▶ Resume all')
    : '▶ Play all';
  elements.playRangeButton.textContent = state.playbackMode === 'range' && hasTrack
    ? (isPlaying ? '❚❚ Pause range' : '▶ Resume range')
    : '▶ Play range';
  elements.stopAudioButton.disabled = !hasTrack;

  document.querySelectorAll('.ayah-play-button').forEach((button) => {
    const index = Number(button.dataset.index);
    const active = index === state.playingIndex && hasTrack;
    button.textContent = active && isPlaying ? '❚❚' : '▶';
    if (!isSurahFileMode()) {
      button.setAttribute('aria-label', `${active && isPlaying ? 'Pause' : 'Play'} ayah ${index + 1}`);
    }
  });

  if (state.currentSurah && state.surahFilePlaying && hasTrack) {
    const repeatNote = state.repeatCount > 1 ? ` · repeat ${state.repeatIteration}/${state.repeatCount}` : '';
    elements.audioStatus.textContent = `${isPlaying ? 'Now playing' : 'Paused'}: full surah — ${reciterName(state.reciter)}${repeatNote}`;
  } else if (state.currentSurah && state.playingIndex >= 0 && hasTrack && state.playbackMode === 'range') {
    const ayahNumber = state.ayahs[state.playingIndex]?.numberInSurah;
    const block = state.rangeBlock > 0 ? state.rangeBlock : 1;
    const round = Math.floor(state.queuePos / block) + 1;
    elements.audioStatus.textContent = ayahNumber
      ? `${isPlaying ? 'Playing' : 'Paused'} range ${state.range.from}–${state.range.to} · round ${round}/${state.repeatCount} · ayah ${ayahNumber}`
      : '';
  } else if (state.currentSurah && state.playingIndex >= 0 && hasTrack) {
    const ayahNumber = state.ayahs[state.playingIndex]?.numberInSurah;
    const repeatNote = state.repeatCount > 1 ? ` · repeat ${state.repeatIteration}/${state.repeatCount}` : '';
    elements.audioStatus.textContent = ayahNumber
      ? `${isPlaying ? 'Playing' : 'Paused'} ayah ${ayahNumber} of ${state.currentSurah.numberOfAyahs}${repeatNote}`
      : '';
  } else {
    elements.audioStatus.textContent = state.audioNote || '';
  }

  setPlayingCard();
}

// Build the playback queue: for "all", every ayah (with audio) from
// startIndex onward, each repeated state.repeatCount times; for "single",
// just the one ayah repeated state.repeatCount times; for "range", the
// ayahs From..To as one block, with the WHOLE BLOCK repeated
// state.repeatCount times (so From==To is exactly the per-ayah repeat).
// For a full-surah reciter the queue is the whole-surah file (SURAH_ENTRY)
// repeated state.repeatCount times, in all modes.
function buildQueue(mode, startIndex) {
  const queue = [];
  if (isSurahFileMode()) {
    for (let r = 0; r < state.repeatCount; r++) queue.push(SURAH_ENTRY);
    return queue;
  }
  if (mode === 'range') {
    const block = [];
    state.ayahs.forEach((ayah, index) => {
      if (ayah.numberInSurah >= state.range.from
        && ayah.numberInSurah <= state.range.to
        && ayah.audio) {
        block.push(index);
      }
    });
    state.rangeBlock = block.length;
    for (let r = 0; r < state.repeatCount; r++) queue.push(...block);
    return queue;
  }
  if (mode === 'single') {
    if (state.ayahs[startIndex] && state.ayahs[startIndex].audio) {
      for (let r = 0; r < state.repeatCount; r++) queue.push(startIndex);
    }
    return queue;
  }
  for (let i = startIndex; i < state.ayahs.length; i++) {
    if (!state.ayahs[i].audio) continue;
    for (let r = 0; r < state.repeatCount; r++) queue.push(i);
  }
  return queue;
}

function playQueueAt(pos) {
  const entry = state.queue[pos];
  const isSurahFile = entry === SURAH_ENTRY;
  const ayah = isSurahFile ? null : state.ayahs[entry];
  if (!state.currentSurah) return;
  if (isSurahFile ? !state.surahAudio : (!ayah || !ayah.audio)) return;

  const player = activePlayer();
  // The inactive element must never sound at the same time.
  const other = player === elements.audioPlayer ? elements.echoPlayer : elements.audioPlayer;
  if (other) {
    other.pause();
    if (other.getAttribute('src')) {
      other.removeAttribute('src');
      other.dataset.ayah = '';
      if (typeof other.load === 'function') other.load();
    }
  }
  const previousIndex = state.playingIndex;
  state.queuePos = pos;
  state.playingIndex = isSurahFile ? -1 : entry;
  state.surahFilePlaying = isSurahFile;

  let iteration = 1;
  for (let p = pos - 1; p >= 0 && state.queue[p] === entry; p--) iteration++;
  state.repeatIteration = iteration;

  const trackKey = isSurahFile ? 'surah-file' : String(ayah.numberInSurah);
  const src = isSurahFile ? state.surahAudio : ayah.audio;
  const sameTrack = player.dataset.ayah === trackKey && Boolean(player.getAttribute('src'));
  if (!sameTrack) {
    player.src = src;
    player.dataset.ayah = trackKey;
  } else {
    // Repeating the same track: rewind instead of reloading the file.
    try { player.currentTime = 0; } catch (error) { /* not seekable yet */ }
  }
  player.playbackRate = state.speed;

  if (ayah) {
    saveLastRead(state.currentSurah.number, ayah.numberInSurah);
    if (entry !== previousIndex) scrollToAyah(ayah.numberInSurah, 'smooth');
  }
  updatePlaybackUi();

  const playPromise = player.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      // A failed load on the echo player is handled by its error listener
      // (echo fallback); only report plain-player failures here.
      if (!state.echo.active) {
        elements.audioStatus.textContent = 'Audio could not be played. Please try again.';
        updatePlaybackUi();
      }
    });
  }
}

function startQueuedPlayback(mode, startIndex) {
  // If Echo is switched on, route this playback through the echo player
  // (unless echo already failed this session — then stay on plain audio).
  if (state.echo.on && !state.echo.active && !state.echo.failed) {
    state.echo.active = ensureEchoGraph();
    if (!state.echo.active) {
      state.echo.failed = true;
      showEchoNote('Echo unavailable for this audio — playing without echo.');
    } else if (state.echo.ctx && state.echo.ctx.state === 'suspended') {
      state.echo.ctx.resume();
    }
  }
  state.playbackMode = mode;
  state.queue = buildQueue(mode, startIndex);
  state.queuePos = -1;
  if (!state.queue.length) {
    state.playbackMode = null;
    updatePlaybackUi();
    return;
  }
  playQueueAt(0);
}

function togglePauseResume() {
  const player = activePlayer();
  if (player.paused) {
    player.playbackRate = state.speed;
    const playPromise = player.play();
    if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => updatePlaybackUi());
  } else {
    player.pause();
  }
  updatePlaybackUi();
}

function toggleAyahPlayback(index) {
  if (state.playbackMode === 'single' && state.playingIndex === index && state.queuePos >= 0) {
    togglePauseResume();
    return;
  }
  startQueuedPlayback('single', index);
}

function togglePlayAll() {
  if (!state.ayahs.length) return;
  if (state.playbackMode === 'all' && state.queuePos >= 0) {
    togglePauseResume();
    return;
  }
  startQueuedPlayback('all', 0);
}

// "Play range" is the dedicated way to hear the From..To ayahs: Play all
// always plays the whole surah from the top, unchanged. Pressing Play
// range while a range is already playing pauses/resumes it, like Play all.
function toggleRangePlayback() {
  if (!state.ayahs.length || isSurahFileMode()) return;
  if (state.playbackMode === 'range' && state.queuePos >= 0) {
    togglePauseResume();
    return;
  }
  startQueuedPlayback('range', 0);
}

/* ---------------- Ayah range (From..To) selection ---------------- */

// The chosen range is remembered per surah: RANGE_KEY holds a JSON map of
// surah number -> { from, to } (ayah numbers).
function readRangeMap() {
  try {
    const saved = JSON.parse(storageGet(RANGE_KEY));
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch (error) {
    return {};
  }
}

function persistRange() {
  if (!state.currentSurah) return;
  const map = readRangeMap();
  map[state.currentSurah.number] = { from: state.range.from, to: state.range.to };
  storageSet(RANGE_KEY, JSON.stringify(map));
}

// The range to show for the open surah: the remembered one if there is a
// valid saved entry, otherwise From = the reader's current ayah (the
// last-read ayah for this surah, else ayah 1) and To = From.
function rangeForCurrentSurah() {
  const count = state.ayahs.length;
  const clamp = (value) => Math.min(Math.max(1, value), Math.max(1, count));
  const saved = state.currentSurah ? readRangeMap()[state.currentSurah.number] : null;
  if (saved && Number.isFinite(saved.from) && Number.isFinite(saved.to)) {
    const from = clamp(Math.round(saved.from));
    const to = Math.max(from, clamp(Math.round(saved.to)));
    return { from, to };
  }
  const lastRead = getLastRead();
  const current = lastRead && state.currentSurah && lastRead.surah === state.currentSurah.number
    ? lastRead.ayah
    : 1;
  const from = clamp(current);
  return { from, to: from };
}

function populateRangeControls() {
  const count = state.ayahs.length;
  state.range = rangeForCurrentSurah();
  [elements.rangeFrom, elements.rangeTo].forEach((select) => {
    select.replaceChildren();
    for (let n = 1; n <= count; n++) {
      const option = document.createElement('option');
      option.value = String(n);
      option.textContent = String(n);
      select.append(option);
    }
  });
  elements.rangeFrom.value = String(state.range.from);
  elements.rangeTo.value = String(state.range.to);
  updateRangeControls();
}

// Range repeat needs per-ayah files, so the controls are disabled for a
// full-surah reciter (Dosari) — the Play range button carries the reason.
function updateRangeControls() {
  const disabled = isSurahFileMode() || !state.ayahs.length;
  elements.rangeFrom.disabled = disabled;
  elements.rangeTo.disabled = disabled;
  elements.playRangeButton.disabled = disabled;
  elements.playRangeButton.title = isSurahFileMode()
    ? 'Full-surah reciter — range repeat is not available'
    : '';
}

function handleRangeChange(changed) {
  if (!state.ayahs.length) return;
  let from = Number(elements.rangeFrom.value);
  let to = Number(elements.rangeTo.value);
  if (!Number.isFinite(from) || !Number.isFinite(to)) return;
  // Clamp From <= To by moving the end that was NOT just changed.
  if (from > to) {
    if (changed === 'to') from = to;
    else to = from;
  }
  state.range = { from, to };
  elements.rangeFrom.value = String(from);
  elements.rangeTo.value = String(to);
  persistRange();
  // A range that is already playing was queued from the old endpoints:
  // stop it so the next Play range press starts the new range cleanly.
  if (state.playbackMode === 'range') stopAudio();
}

function stopAudio() {
  [elements.audioPlayer, elements.echoPlayer].forEach((player) => {
    if (!player) return;
    player.pause();
    player.removeAttribute('src');
    player.dataset.ayah = '';
    if (typeof player.load === 'function') player.load();
  });
  state.playingIndex = -1;
  state.surahFilePlaying = false;
  state.playbackMode = null;
  state.queue = [];
  state.queuePos = -1;
  state.repeatIteration = 0;
  updatePlaybackUi();
}

function handleAudioEnded() {
  if (state.queuePos >= 0 && state.queuePos < state.queue.length - 1) {
    playQueueAt(state.queuePos + 1);
    return;
  }
  state.playingIndex = -1;
  state.surahFilePlaying = false;
  state.playbackMode = null;
  state.queue = [];
  state.queuePos = -1;
  state.repeatIteration = 0;
  activePlayer().dataset.ayah = '';
  updatePlaybackUi();
}

function handlePlayerError(player) {
  if (player === elements.echoPlayer) {
    // A load failure on the echo path (e.g. the audio CDN does not send
    // CORS headers, so the crossOrigin load is refused): fall back to
    // plain playback of the same queue position and say so, once.
    if (state.echo.active && state.queuePos >= 0 && !state.echo.failed) {
      handleEchoFailure();
    }
    return;
  }
  if (player === activePlayer() && (state.playingIndex >= 0 || state.surahFilePlaying)) {
    elements.audioStatus.textContent = 'This ayah audio could not be loaded.';
  }
}

/* ---------------- Echo — "Masjid al-Haram" reverb (Web Audio) ----------------
   Playback is routed: media element → dry gain → destination, plus
   element → convolver (generated hall impulse) → lowpass → wet gain →
   destination, plus a short feedback delay tap for spaciousness.
   The echo player is a SEPARATE <audio> element with
   crossOrigin="anonymous": the plain player is never routed through the
   graph, so normal playback is untouched. NOTE: cdn.islamic.network does
   not send Access-Control-Allow-Origin (verified by curl — no ACAO header
   and OPTIONS is refused), so in practice the crossOrigin load is blocked
   by the browser and playback falls back to the plain player with a note;
   the graph itself is ready for any future CORS-enabled audio source. */

function echoWetValue() {
  return (state.echo.level / 100) * 0.9;
}

function makeImpulseResponse(ctx, durationSeconds, decay) {
  const rate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(rate * durationSeconds));
  const buffer = ctx.createBuffer(2, length, rate);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const white = Math.random() * 2 - 1;
      // One-pole lowpass smooths the noise so the tail sounds like a large
      // marble hall rather than a bright studio spring.
      last += 0.24 * (white - last);
      data[i] = last * Math.pow(1 - t, decay) * 1.8;
    }
  }
  return buffer;
}

function ensureEchoGraph() {
  if (state.echo.nodes) return true;
  const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextCtor || !elements.echoPlayer) return false;
  try {
    const ctx = new AudioContextCtor();
    const source = ctx.createMediaElementSource(elements.echoPlayer);
    const dryGain = ctx.createGain();
    dryGain.gain.value = 1;
    const convolver = ctx.createConvolver();
    convolver.buffer = makeImpulseResponse(ctx, 3.5, 2.6);
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 3600;
    const wetGain = ctx.createGain();
    wetGain.gain.value = echoWetValue();
    const delay = ctx.createDelay(1);
    delay.delayTime.value = 0.11;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.16;
    const delayGain = ctx.createGain();
    delayGain.gain.value = 0.1;

    source.connect(dryGain);
    dryGain.connect(ctx.destination);
    source.connect(convolver);
    convolver.connect(lowpass);
    lowpass.connect(wetGain);
    wetGain.connect(ctx.destination);
    source.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(ctx.destination);

    state.echo.ctx = ctx;
    state.echo.nodes = { source, dryGain, convolver, lowpass, wetGain, delay, feedback, delayGain };
    return true;
  } catch (error) {
    state.echo.ctx = null;
    state.echo.nodes = null;
    return false;
  }
}

function showEchoNote(message) {
  elements.echoNote.textContent = message;
  elements.echoNote.hidden = false;
}

function hideEchoNote() {
  elements.echoNote.textContent = '';
  elements.echoNote.hidden = true;
}

function updateEchoUi() {
  elements.echoToggle.checked = state.echo.on;
  elements.echoLevel.value = String(state.echo.level);
  elements.echoLevelValue.textContent = `${state.echo.level}%`;
}

// Move live playback between the plain and echo players, restarting the
// current queue entry on the newly active element.
function setEchoActive(active) {
  if (state.echo.active === active) return;
  const hadTrack = state.queuePos >= 0 && Boolean(state.playbackMode);
  const pos = state.queuePos;
  const wasPaused = hadTrack ? activePlayer().paused : true;
  const old = activePlayer();
  old.pause();
  old.removeAttribute('src');
  old.dataset.ayah = '';
  if (typeof old.load === 'function') old.load();
  state.echo.active = active;
  if (hadTrack) {
    playQueueAt(pos);
    if (wasPaused) {
      activePlayer().pause();
      updatePlaybackUi();
    }
  } else {
    updatePlaybackUi();
  }
}

function handleEchoFailure() {
  if (!state.echo.active) return;
  state.echo.failed = true;
  state.echo.active = false;
  showEchoNote('Echo unavailable for this audio — playing without echo.');
  const hadTrack = state.queuePos >= 0 && Boolean(state.playbackMode);
  const pos = state.queuePos;
  elements.echoPlayer.pause();
  elements.echoPlayer.removeAttribute('src');
  elements.echoPlayer.dataset.ayah = '';
  if (typeof elements.echoPlayer.load === 'function') elements.echoPlayer.load();
  if (hadTrack) {
    playQueueAt(pos);
  } else {
    updatePlaybackUi();
  }
}

function handleEchoToggle() {
  state.echo.on = elements.echoToggle.checked;
  storageSet(ECHO_ON_KEY, String(state.echo.on));
  if (state.echo.on) {
    if (state.echo.failed) {
      showEchoNote('Echo unavailable for this audio — playing without echo.');
      return;
    }
    if (!ensureEchoGraph()) {
      state.echo.failed = true;
      showEchoNote('Echo is not available in this browser — playing without echo.');
      return;
    }
    hideEchoNote();
    if (state.echo.ctx && state.echo.ctx.state === 'suspended') state.echo.ctx.resume();
    setEchoActive(true);
  } else {
    hideEchoNote();
    setEchoActive(false);
  }
  updateEchoUi();
}

function handleEchoLevel() {
  const value = Number(elements.echoLevel.value);
  if (!Number.isFinite(value)) return;
  state.echo.level = Math.min(100, Math.max(0, value));
  storageSet(ECHO_LEVEL_KEY, String(state.echo.level));
  elements.echoLevelValue.textContent = `${state.echo.level}%`;
  if (state.echo.nodes) {
    state.echo.nodes.wetGain.gain.value = echoWetValue();
  }
}

function handleReciterChange() {
  const id = elements.reciterSelect.value;
  if (!RECITERS.some((reciter) => reciter.id === id) || id === state.reciter) return;

  const resumeAyah = state.currentSurah
    ? (state.playingIndex >= 0 && state.ayahs[state.playingIndex]
      ? state.ayahs[state.playingIndex].numberInSurah
      : (() => {
        const saved = getLastRead();
        return saved && saved.surah === state.currentSurah.number ? saved.ayah : 1;
      })())
    : null;

  state.reciter = id;
  storageSet(RECITER_KEY, id);
  state.audioNote = '';
  updateReciterUi();

  if (state.currentSurah) {
    // openSurah stops playback and refetches with the new audio edition.
    openSurah(state.currentSurah.number, resumeAyah);
  }
}

function handleRepeatChange() {
  const value = Number(elements.repeatSelect.value);
  if (!REPEAT_OPTIONS.includes(value)) return;
  state.repeatCount = value;
  storageSet(REPEAT_KEY, String(value));

  // If something is playing, rebuild the remaining queue with the new count
  // (the currently playing track itself is not interrupted).
  if (state.queuePos >= 0 && state.playingIndex >= 0 && state.playbackMode) {
    if (state.playbackMode === 'range') {
      // The range block itself does not change with the repeat count, so
      // the same queue position still points at the playing ayah — just
      // clamp it if the new queue is shorter (fewer rounds left).
      state.queue = buildQueue('range', 0);
      state.queuePos = Math.min(state.queuePos, Math.max(state.queue.length - 1, 0));
    } else {
      const mode = state.playbackMode;
      const currentIndex = state.playingIndex;
      const iteration = state.repeatIteration;
      state.queue = buildQueue(mode, currentIndex);
      state.queuePos = Math.min(Math.max(iteration - 1, 0), Math.max(state.queue.length - 1, 0));
    }
  }
  updatePlaybackUi();
}

function handleSpeedChange() {
  const value = Number(elements.speedSelect.value);
  if (!SPEED_OPTIONS.includes(value)) return;
  state.speed = value;
  storageSet(SPEED_KEY, String(value));
  elements.audioPlayer.playbackRate = value;
  if (elements.echoPlayer) elements.echoPlayer.playbackRate = value;
}

function handleMushafChange() {
  // The mushaf setting subsumes the old Script toggle (see MUSHAFS). The
  // API text edition is Uthmani for every mode (no Indo-Pak text edition
  // exists), so switching never needs a refetch — setMushaf re-renders.
  setMushaf(elements.mushafSelect.value);
}

/* ---------------- Mic mode (follow-along recitation) ---------------- */

// Strip tashkeel/diacritics and unify letter forms so spoken Arabic can be
// matched against the written Uthmani text.
function normalizeArabic(text) {
  return String(text || '')
    .replace(/[ً-ٰٟۖ-ۭ]/g, '')
    .replace(/ـ/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^ء-ي\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function micWordPairs(displayText) {
  return String(displayText || '')
    .split(/\s+/)
    .filter(Boolean)
    .map((raw) => ({ raw, norm: normalizeArabic(raw) }))
    .filter((pair) => pair.norm.length > 0);
}

function speechRecognitionCtor() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function currentMicAyah() {
  return state.ayahs[state.mic.ayahIndex] || null;
}

function markMicActiveCard(scroll = true) {
  const ayah = currentMicAyah();
  document.querySelectorAll('.ayah-card').forEach((card) => {
    card.classList.toggle('mic-active', Boolean(ayah) && Number(card.dataset.ayah) === ayah.numberInSurah);
  });
  if (scroll && ayah) scrollToAyah(ayah.numberInSurah, 'smooth');
}

function setMicAyah(index, completedAyahNumber = null) {
  state.mic.ayahIndex = index;
  state.mic.wordPos = 0;
  state.mic.finalWords = [];
  state.mic.interimWords = [];
  state.mic.committed = null;
  state.mic.startOffset = 0;
  state.mic.followAyah = null;
  updateHeardLine();
  const ayah = currentMicAyah();
  if (!ayah || !state.currentSurah) return;
  markMicActiveCard(true);
  const doneNote = completedAyahNumber ? `Ayah ${completedAyahNumber} complete ✓ · ` : '';
  setMicStatus(`${doneNote}Listening… recite Ayah ${ayah.numberInSurah} of ${state.currentSurah.numberOfAyahs}`);
}

function highlightMicWords() {
  const ayah = currentMicAyah();
  if (!ayah) return;
  const card = document.getElementById(`ayah-${ayah.numberInSurah}`);
  if (!card) return;
  card.querySelectorAll('.word').forEach((span, i) => {
    span.classList.toggle('word-matched', i < state.mic.wordPos);
  });
}

// In-order sliding-pointer match of spoken words against the ayah's
// expected words. A spoken word matches if it equals the next expected
// word or one of the following three (so a reciter who skips a word or
// two is not stuck), and extra/repeated spoken words are simply passed
// over. Comparison is also alif-insensitive: Uthmani spelling marks many
// long "a" sounds with a dagger alif that normalization strips (so the
// text reads العلمين) while speech recognition returns the spoken form
// with a full alif (العالمين) — without this, such words could never
// match and follow-along would stall on them. Returns the pointer (how
// far into the ayah the recitation has reached, counting skipped words)
// and the set of expected indices that were actually matched.
//
// With collectMistakes, the scan also reports, for mistake feedback:
// - skipped: expected indices the pointer jumped over without a match
//   (words the reciter missed), and
// - wrongs: spoken words that matched nothing in the window, as
//   { heard, expectedIndex } pairs (the expected word at the pointer).
// Two kinds of non-matching words are NOT counted as wrong: a repeat of
// the word just matched correctly (the reciter saying it twice), and a
// stuttered repeat of the immediately preceding wrong word. The scan is
// a pure left-to-right pass, so its results over a growing transcript
// are prefix-stable — earlier events never change when words are added,
// which lets processMicTranscript diff successive runs to find only the
// NEW mistakes.
function matchSpokenWords(expected, spoken, collectMistakes = false) {
  const matched = new Set();
  const wrongs = [];
  const expectedLoose = expected.map((word) => word.replace(/ا/g, ''));
  let pointer = 0;
  let lastMatched = -1;
  let prevSpoken = null;
  let prevWasWrong = false;
  for (const word of spoken) {
    if (pointer >= expected.length) break;
    const loose = word.replace(/ا/g, '');
    let hit = -1;
    for (let k = 0; k <= 3 && pointer + k < expected.length; k++) {
      if (expected[pointer + k] === word || expectedLoose[pointer + k] === loose) {
        hit = pointer + k;
        break;
      }
    }
    if (hit >= 0) {
      matched.add(hit);
      lastMatched = hit;
      pointer = hit + 1;
      prevWasWrong = false;
    } else if (collectMistakes) {
      const repeatsMatch = lastMatched >= 0
        && (expected[lastMatched] === word || expectedLoose[lastMatched] === loose);
      const stutters = prevWasWrong && prevSpoken === word;
      if (!repeatsMatch && !stutters) {
        wrongs.push({ heard: word, expectedIndex: pointer });
        prevWasWrong = true;
      } else if (repeatsMatch) {
        prevWasWrong = false;
      }
      // A stutter keeps prevWasWrong set, so a third identical word in a
      // row is passed over too.
    }
    prevSpoken = word;
  }
  const skipped = [];
  for (let i = 0; i < pointer; i++) {
    if (!matched.has(i)) skipped.push(i);
  }
  return { pointer, matched, skipped, wrongs };
}

// The "Heard:" line shows the last ~12 words the browser reported, so the
// reciter can see what was actually picked up — the main debugging aid
// when follow-along seems stuck.
function updateHeardLine() {
  if (!elements.micHeard) return;
  const words = state.mic.finalWords.concat(state.mic.interimWords);
  if (!state.mic.on || !words.length) {
    elements.micHeard.textContent = '';
    elements.micHeard.hidden = true;
    return;
  }
  elements.micHeard.textContent = `Heard: ${words.slice(-12).join(' ')}`;
  elements.micHeard.hidden = false;
}

// Paint the recorded mistakes for one ayah onto its word spans: missed
// words get .word-missed (rose), wrong-word positions get .word-wrong
// (amber). The classes are only ever added here, so they survive ayah
// advances and coexist with the gold .word-matched highlight.
function applyMistakeClasses(spans, ayahIndex) {
  if (!spans || !spans.length) return;
  state.mic.mistakes.forEach((mistake) => {
    if (mistake.ayahIndex !== ayahIndex) return;
    const span = spans[mistake.expectedIndex];
    if (span) span.classList.add(mistake.type === 'missed' ? 'word-missed' : 'word-wrong');
  });
}

function applyMistakeStyling(ayahIndex) {
  const ayah = state.ayahs[ayahIndex];
  if (!ayah) return;
  const card = document.getElementById(`ayah-${ayah.numberInSurah}`);
  if (!card) return;
  applyMistakeClasses(card.querySelectorAll('.word'), ayahIndex);
}

// The mistakes panel: a session total plus a short detail line for the
// most recent ayah that has mistakes ("Ayah 3 — missed: X · heard "a"
// for "b""), capped with a "+N more" tail so it never grows unbounded.
function renderMicMistakes() {
  if (!elements.micMistakes) return;
  const total = state.mic.mistakes.length;
  if (!total) {
    elements.micMistakes.hidden = true;
    elements.micMistakesTotal.textContent = '';
    elements.micMistakesDetail.textContent = '';
    return;
  }
  elements.micMistakes.hidden = false;
  elements.micMistakesTotal.textContent = `Mistakes this session: ${total}`;
  const last = state.mic.mistakes[total - 1];
  const forAyah = state.mic.mistakes.filter((mistake) => mistake.ayahIndex === last.ayahIndex);
  const parts = forAyah.slice(0, 4).map((mistake) => (mistake.type === 'missed'
    ? `missed: ${mistake.expected}`
    : `heard "${mistake.heard}" for "${mistake.expected}"`));
  let detail = `Ayah ${last.ayahNumber} — ${parts.join(' · ')}`;
  if (forAyah.length > parts.length) detail += ` · +${forAyah.length - parts.length} more`;
  elements.micMistakesDetail.textContent = detail;
}

// Diff the latest committed-transcript analysis for the current ayah
// against the previous one and record only the NEW mistakes (the scan
// is prefix-stable, so nothing is ever double-counted). Runs BEFORE the
// completion check in processMicTranscript, so mistakes made in the
// words that complete an ayah are still recorded for it. The analysis
// indices are relative to the ayah slice being followed (see
// state.mic.startOffset), so they are translated back to absolute word
// indices here. A mistake already recorded for this ayah (same kind,
// same word, same heard word) is never recorded twice — that keeps the
// session count consistent when the reciter jumps away from an ayah
// and later returns to it.
function recordMicMistakes(ayah, analysis, offset = 0) {
  const prev = state.mic.committed;
  state.mic.committed = analysis;
  const prevSkipped = prev ? prev.skipped : [];
  const prevWrongCount = prev ? prev.wrongs.length : 0;
  const newSkips = analysis.skipped.filter((index) => !prevSkipped.includes(index));
  const newWrongs = analysis.wrongs.slice(prevWrongCount);
  if (!newSkips.length && !newWrongs.length) return;

  const ayahIndex = state.mic.ayahIndex;
  const alreadyRecorded = (type, expectedIndex, heard) => state.mic.mistakes.some(
    (mistake) => mistake.ayahIndex === ayahIndex
      && mistake.type === type
      && mistake.expectedIndex === expectedIndex
      && mistake.heard === heard
  );
  let added = false;
  newSkips.forEach((index) => {
    const absolute = offset + index;
    if (alreadyRecorded('missed', absolute, '')) return;
    state.mic.mistakes.push({
      ayahIndex,
      ayahNumber: ayah.numberInSurah,
      type: 'missed',
      expectedIndex: absolute,
      expected: ayah.micPairs[absolute].raw,
      heard: ''
    });
    added = true;
  });
  newWrongs.forEach((wrong) => {
    const absolute = offset + wrong.expectedIndex;
    if (alreadyRecorded('wrong', absolute, wrong.heard)) return;
    state.mic.mistakes.push({
      ayahIndex,
      ayahNumber: ayah.numberInSurah,
      type: 'wrong',
      expectedIndex: absolute,
      expected: ayah.micPairs[absolute] ? ayah.micPairs[absolute].raw : '',
      heard: wrong.heard
    });
    added = true;
  });
  if (!added) return;
  applyMistakeStyling(ayahIndex);
  renderMicMistakes();
}

function processMicTranscript() {
  if (!state.mic.on) return;
  const ayah = currentMicAyah();
  if (!ayah || !ayah.micPairs || !ayah.micPairs.length) return;

  // Follow-along can start mid-ayah (a clicked word): matching then runs
  // against the remaining slice of the ayah, and all indices are offset
  // back to absolute word positions for highlighting and mistakes.
  const fullExpected = ayah.micPairs.map((pair) => pair.norm);
  const offset = Math.min(state.mic.startOffset || 0, Math.max(0, fullExpected.length - 1));
  const expected = fullExpected.slice(offset);
  // Final results are the committed transcript; interim results only feed
  // the live highlight preview (and the Heard line). Mistakes are counted
  // from final results only.
  const committed = matchSpokenWords(expected, state.mic.finalWords, true);
  recordMicMistakes(ayah, committed, offset);
  const preview = matchSpokenWords(expected, state.mic.finalWords.concat(state.mic.interimWords));

  const highlight = offset + Math.max(committed.pointer, preview.pointer);
  if (highlight !== state.mic.wordPos) {
    state.mic.wordPos = highlight;
    highlightMicWords();
  }

  const needed = Math.max(1, Math.ceil(expected.length * 0.7));
  const lastTwoMatched = expected.length >= 2
    && committed.matched.has(expected.length - 1)
    && committed.matched.has(expected.length - 2);
  if (committed.matched.size >= needed || lastTwoMatched) {
    completeMicAyah();
  }
}

function completeMicAyah() {
  const ayah = currentMicAyah();
  if (!ayah || !state.currentSurah) return;
  const card = document.getElementById(`ayah-${ayah.numberInSurah}`);
  if (card) card.classList.add('mic-complete');
  saveLastRead(state.currentSurah.number, ayah.numberInSurah);

  if (state.mic.ayahIndex >= state.ayahs.length - 1) {
    setMicStatus(`Ayah ${ayah.numberInSurah} complete ✓ · Surah complete ✓ — well done!`);
    stopMic({ keepStatus: true });
    return;
  }
  setMicAyah(state.mic.ayahIndex + 1, ayah.numberInSurah);
}

function micListeningStatus() {
  const ayah = currentMicAyah();
  if (!ayah || !state.currentSurah) return 'Listening…';
  const base = `Listening… recite Ayah ${ayah.numberInSurah} of ${state.currentSurah.numberOfAyahs}`;
  // After a click-to-follow jump (or a per-ayah start), keep the
  // "Following from ayah N" marker in the listening status until the
  // ayah is completed and following advances on its own.
  return state.mic.followAyah === ayah.numberInSurah ? `Following from ayah ${ayah.numberInSurah} · ${base}` : base;
}

function scheduleRecognitionRestart() {
  if (!state.mic.on) return;
  state.mic.restarts += 1;
  if (state.mic.restarts > 12) {
    // The browser keeps ending the session: stop honestly instead of
    // leaving the UI claiming to listen when nothing is running.
    setMicStatus('Mic stopped — the browser kept ending the session. Tap Mic mode to try again.');
    stopMic({ keepStatus: true });
    return;
  }
  if (state.mic.restarts >= 3) {
    setMicStatus('Listening paused — reconnecting…');
  }
  const delay = Math.min(250 * Math.pow(1.6, state.mic.restarts - 1), 3000);
  if (state.mic.restartTimer) clearTimeout(state.mic.restartTimer);
  state.mic.restartTimer = setTimeout(() => {
    state.mic.restartTimer = null;
    if (state.mic.on) startRecognition();
  }, delay);
}

function startRecognition() {
  const Ctor = speechRecognitionCtor();
  if (!Ctor || !state.mic.on || state.mic.recognition) return;
  try {
    const recognition = new Ctor();
    recognition.lang = 'ar-SA';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      state.mic.running = true;
      if (state.mic.on) setMicStatus(micListeningStatus());
    };

    recognition.onresult = (event) => {
      if (!state.mic.on) return;
      state.mic.restarts = 0;
      const results = event.results || [];
      const from = typeof event.resultIndex === 'number' ? event.resultIndex : 0;
      const interim = [];
      for (let i = from; i < results.length; i++) {
        const result = results[i];
        const alternative = result && result[0];
        const transcript = alternative && alternative.transcript ? alternative.transcript : '';
        if (!transcript) continue;
        const words = normalizeArabic(transcript).split(' ').filter(Boolean);
        if (!words.length) continue;
        if (result.isFinal) {
          // Final results accumulate into the committed transcript.
          state.mic.finalWords.push(...words);
        } else {
          interim.push(...words);
        }
      }
      // Interim results are replaced wholesale by each new event.
      state.mic.interimWords = interim;
      updateHeardLine();
      processMicTranscript();
    };

    recognition.onerror = (event) => {
      const error = event && event.error;
      if (error === 'not-allowed' || error === 'service-not-allowed') {
        setMicStatus('Mic blocked — allow microphone access in your browser, then turn Mic mode on again.');
        stopMic({ keepStatus: true });
      } else if (error === 'audio-capture') {
        setMicStatus('No microphone was found. Mic mode needs a working microphone.');
        stopMic({ keepStatus: true });
      } else if (error === 'no-speech') {
        if (state.mic.on) setMicStatus('No speech heard — keep reciting, still listening…');
      } else if (error === 'network') {
        if (state.mic.on) setMicStatus('Speech service hiccup — reconnecting…');
      }
      // 'aborted' and anything else: onend drives the watchdog restart.
    };

    recognition.onend = () => {
      state.mic.running = false;
      if (state.mic.recognition === recognition) state.mic.recognition = null;
      if (!state.mic.on) return;
      scheduleRecognitionRestart();
    };

    state.mic.recognition = recognition;
    try {
      recognition.start();
    } catch (error) {
      // Already running (InvalidStateError): the live session keeps going.
      if (!state.mic.running) {
        state.mic.recognition = null;
        scheduleRecognitionRestart();
      }
    }
  } catch (error) {
    setMicStatus('Mic mode could not start in this browser.');
    stopMic({ keepStatus: true });
  }
}

function startMic(startIndex = null) {
  if (!state.currentSurah || !state.ayahs.length) return;
  const Ctor = speechRecognitionCtor();
  if (!Ctor) {
    setMicStatus('Mic mode needs Chrome — speech recognition is not available in this browser.');
    elements.micToggle.setAttribute('aria-pressed', 'false');
    return;
  }

  stopAudio();
  state.mic.on = true;
  state.mic.restarts = 0;
  state.mic.finalWords = [];
  state.mic.interimWords = [];
  // A new Mic session starts with a clean mistake slate.
  state.mic.mistakes = [];
  state.mic.committed = null;
  state.mic.startOffset = 0;
  renderMicMistakes();
  elements.micToggle.setAttribute('aria-pressed', 'true');
  elements.micToggle.textContent = '🎤 Mic mode: On';

  // Without an explicit start ayah (the toolbar toggle), follow from the
  // bookmarked ayah as before; a per-ayah "start here" button passes one.
  let resolvedIndex;
  if (Number.isInteger(startIndex) && state.ayahs[startIndex]) {
    resolvedIndex = startIndex;
  } else {
    const saved = getLastRead();
    const startAyahNumber = saved && saved.surah === state.currentSurah.number ? saved.ayah : 1;
    resolvedIndex = Math.max(0, state.ayahs.findIndex((ayah) => ayah.numberInSurah === startAyahNumber));
  }
  state.mic.ayahIndex = resolvedIndex;

  renderAyahs(); // re-renders Arabic as word spans for highlighting
  setMicAyah(resolvedIndex);
  if (Number.isInteger(startIndex) && state.ayahs[startIndex]) {
    state.mic.followAyah = state.ayahs[startIndex].numberInSurah;
    setMicStatus(micListeningStatus());
  }
  startRecognition();
}

// Move the follow position to a specific word of the current ayah:
// matching restarts from that word (words before it count as passed).
function setMicWordPosition(wordIndex) {
  const ayah = currentMicAyah();
  if (!ayah || !ayah.micPairs || !ayah.micPairs.length) return;
  const clamped = Math.min(Math.max(0, wordIndex), ayah.micPairs.length - 1);
  state.mic.startOffset = clamped;
  state.mic.finalWords = [];
  state.mic.interimWords = [];
  state.mic.committed = null;
  state.mic.wordPos = clamped;
  highlightMicWords();
  updateHeardLine();
}

// Click-to-follow while Mic mode is on: clicking an ayah moves the
// follow position there; clicking a word starts from that word. The
// mistake record is untouched — the session (and its counter) keeps
// running across jumps, and already-recorded mistakes stay recorded.
function jumpMicToAyah(index, wordIndex = null) {
  if (!state.mic.on || !state.ayahs[index] || !state.currentSurah) return;
  if (index !== state.mic.ayahIndex || wordIndex === null) {
    setMicAyah(index);
  }
  if (wordIndex !== null) setMicWordPosition(wordIndex);
  state.mic.followAyah = state.ayahs[index].numberInSurah;
  setMicStatus(micListeningStatus());
}

// The per-ayah mic button: with Mic mode off it starts a session at
// that ayah; with Mic mode on it moves the follow position there.
function handleAyahMicButton(index) {
  if (state.mic.on) {
    jumpMicToAyah(index);
  } else {
    startMic(index);
  }
}

function stopMic(options = {}) {
  const wasOn = state.mic.on;
  state.mic.on = false;
  state.mic.running = false;
  state.mic.restarts = 0;
  state.mic.finalWords = [];
  state.mic.interimWords = [];
  state.mic.committed = null;
  state.mic.startOffset = 0;
  state.mic.followAyah = null;
  if (state.mic.restartTimer) {
    clearTimeout(state.mic.restartTimer);
    state.mic.restartTimer = null;
  }
  if (state.mic.recognition) {
    try { state.mic.recognition.stop(); } catch (error) { /* already stopped */ }
    state.mic.recognition = null;
  }
  elements.micToggle.setAttribute('aria-pressed', 'false');
  elements.micToggle.textContent = '🎤 Mic mode';
  if (!options.keepStatus) {
    setMicStatus('');
    // Manual stop hides the mistakes panel too; a surah-completing stop
    // (keepStatus) leaves the final tally on screen. Either way the
    // re-render below removes the word spans and all mistake styling,
    // and the next Mic session starts from zero.
    if (elements.micMistakes) elements.micMistakes.hidden = true;
  }
  updateHeardLine();
  if (wasOn && elements.ayahList.querySelector('.word')) {
    renderAyahs(); // restore plain Arabic text (removes word spans)
  }
}

function handleMicToggle() {
  if (state.mic.on) {
    stopMic();
  } else {
    startMic();
  }
}

/* ---------------- Tafsir (Quran.com API) ---------------- */

const TAFSIR_ALLOWED_TAGS = new Set([
  'P', 'BR', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SPAN', 'DIV', 'STRONG', 'B',
  'EM', 'I', 'U', 'A', 'BLOCKQUOTE', 'UL', 'OL', 'LI', 'SUP', 'SUB', 'SMALL'
]);
const TAFSIR_DROP_TAGS = new Set([
  'SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'FORM', 'INPUT', 'BUTTON',
  'TEXTAREA', 'SELECT', 'LINK', 'META', 'IMG', 'VIDEO', 'AUDIO', 'SVG', 'TABLE'
]);

function cleanTafsirChildren(source, dest) {
  Array.from(source.childNodes).forEach((node) => {
    if (node.nodeType === 3) {
      dest.append(document.createTextNode(node.textContent));
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName;
    if (TAFSIR_DROP_TAGS.has(tag)) return;
    if (TAFSIR_ALLOWED_TAGS.has(tag)) {
      const clean = document.createElement(tag.toLowerCase());
      if (tag === 'A') {
        const href = node.getAttribute('href') || '';
        if (/^https?:\/\//i.test(href)) {
          clean.setAttribute('href', href);
          clean.setAttribute('target', '_blank');
          clean.setAttribute('rel', 'noopener noreferrer');
        }
      }
      cleanTafsirChildren(node, clean);
      dest.append(clean);
    } else {
      // Unknown but harmless container: keep its (cleaned) children only.
      cleanTafsirChildren(node, dest);
    }
  });
}

// Parse tafsir HTML and rebuild it with a strict tag/attribute whitelist —
// no scripts, no event handlers, no inline styles, no javascript: links.
function sanitizeTafsirHtml(html) {
  const container = document.createElement('div');
  const parsed = new DOMParser().parseFromString(String(html || ''), 'text/html');
  cleanTafsirChildren(parsed.body, container);
  return container;
}

function fillTafsirBlocks(entries, tafsir) {
  document.querySelectorAll('.tafsir-block').forEach((block) => {
    const verseNumber = Number(block.dataset.tafsirFor);
    const html = entries.get(verseNumber);
    const body = block.querySelector('.tafsir-body');
    if (!html || !body) {
      block.hidden = true;
      return;
    }
    body.replaceChildren(sanitizeTafsirHtml(html));
    body.setAttribute('dir', tafsir.rtl ? 'rtl' : 'ltr');
    body.setAttribute('lang', tafsir.lang);
    const heading = block.querySelector('.tafsir-heading');
    if (heading) heading.textContent = `Tafsir · Ayah ${verseNumber} — ${tafsir.short}`;
    block.hidden = false;
  });
}

async function loadTafsir() {
  if (!state.tafsirOn || !state.currentSurah) return;
  const surahNumber = state.currentSurah.number;
  const tafsir = currentTafsir();
  const cacheKey = `${tafsir.id}|${surahNumber}`;

  setTafsirStatus('Loading tafsir…');
  try {
    let entries = state.tafsirCache.get(cacheKey);
    if (!entries) {
      const response = await fetch(`${QURAN_API_BASE}/tafsirs/${tafsir.id}/by_chapter/${surahNumber}`);
      if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      const payload = await response.json();
      entries = new Map();
      (payload.tafsirs || []).forEach((entry) => {
        const verseNumber = Number(String(entry.verse_key || '').split(':')[1]);
        if (Number.isInteger(verseNumber) && entry.text) entries.set(verseNumber, entry.text);
      });
      state.tafsirCache.set(cacheKey, entries);
    }

    if (!state.currentSurah || state.currentSurah.number !== surahNumber || !state.tafsirOn) return;
    fillTafsirBlocks(entries, tafsir);
    setTafsirStatus(entries.size ? '' : 'Tafsir unavailable for this surah in this source.');
  } catch (error) {
    if (!state.currentSurah || state.currentSurah.number !== surahNumber) return;
    setTafsirStatus('Tafsir unavailable right now — check your connection, then toggle Tafsir off and on to retry.', { error: true });
  }
}

function setTafsirOn(on) {
  state.tafsirOn = on;
  elements.tafsirToggle.checked = on;
  storageSet(TAFSIR_ON_KEY, String(on));
  if (!state.currentSurah) return;

  const blocks = elements.ayahList.querySelectorAll('.tafsir-block');
  if (on) {
    if (blocks.length) {
      loadTafsir();
    } else {
      renderAyahs(); // creates the blocks, then loads tafsir
    }
  } else {
    blocks.forEach((block) => { block.hidden = true; });
    setTafsirStatus('');
  }
}

function handleTafsirSourceChange() {
  const id = Number(elements.tafsirSelect.value);
  if (!TAFSIRS.some((tafsir) => tafsir.id === id)) return;
  state.tafsirId = id;
  storageSet(TAFSIR_ID_KEY, String(id));
  if (state.tafsirOn && state.currentSurah) loadTafsir();
}

/* ---------------- Prayer times (Aladhan API) ---------------- */

function setPrayerStatus(message, isError = false) {
  elements.prayerStatus.textContent = message || '';
  elements.prayerStatus.classList.toggle('error', Boolean(isError));
}

function formatTime12h(hours, minutes) {
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${String(minutes).padStart(2, '0')} ${suffix}`;
}

function parseTiming(raw) {
  // Aladhan returns values like "05:11" or "05:11 (EST)".
  const match = String(raw || '').trim().match(/^(\d{1,2}):(\d{2})/);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return { hours, minutes, date };
}

// Bearing from (lat, lng) to the Kaaba, in degrees clockwise from north.
function qiblaBearing(lat, lng) {
  const rad = Math.PI / 180;
  const phi1 = lat * rad;
  const phi2 = KAABA.lat * rad;
  const deltaLambda = (KAABA.lng - lng) * rad;
  const y = Math.sin(deltaLambda);
  const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(deltaLambda);
  return (Math.atan2(y, x) / rad + 360) % 360;
}

function computeNextPrayer() {
  if (!state.prayer.todayTimes) return null;
  const now = new Date();
  for (const entry of state.prayer.todayTimes) {
    if (entry.date > now) return { name: entry.name, at: entry.date, tomorrow: false };
  }
  // After Isha, the next prayer is tomorrow's Fajr — approximated with
  // today's Fajr time (labelled as tomorrow in the UI).
  const fajr = state.prayer.todayTimes[0];
  const at = new Date(fajr.date);
  at.setDate(at.getDate() + 1);
  return { name: 'Fajr', at, tomorrow: true };
}

function formatCountdown(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function refreshNextPrayer() {
  const next = computeNextPrayer();
  if (!next) {
    elements.prayerNext.hidden = true;
    return;
  }
  elements.prayerNext.hidden = false;
  elements.prayerNextLabel.textContent = `Next prayer: ${next.name}${next.tomorrow ? ' (tomorrow)' : ''} · ${formatTime12h(next.at.getHours(), next.at.getMinutes())}`;
  elements.prayerCountdown.textContent = formatCountdown(next.at - new Date());
  document.querySelectorAll('.prayer-time').forEach((card) => {
    card.classList.toggle('next', card.dataset.prayer === next.name);
  });
}

function startPrayerCountdown() {
  if (!state.prayer.todayTimes || state.prayer.timer) return;
  refreshNextPrayer();
  state.prayer.timer = setInterval(refreshNextPrayer, 1000);
}

function stopPrayerCountdown() {
  if (state.prayer.timer) {
    clearInterval(state.prayer.timer);
    state.prayer.timer = null;
  }
}

function renderPrayerTimes(data, location) {
  const timings = (data && data.timings) || {};
  const parsed = [];
  for (const name of PRAYER_NAMES) {
    const timing = parseTiming(timings[name]);
    if (!timing) throw new Error(`Missing timing for ${name}`);
    parsed.push({ name, ...timing });
  }
  state.prayer.todayTimes = parsed;

  elements.prayerGrid.replaceChildren();
  parsed.forEach((entry) => {
    const card = document.createElement('div');
    card.className = 'prayer-time';
    card.dataset.prayer = entry.name;
    const name = document.createElement('span');
    name.className = 'prayer-name';
    name.textContent = entry.name;
    const value = document.createElement('span');
    value.className = 'prayer-value';
    value.textContent = formatTime12h(entry.hours, entry.minutes);
    card.append(name, value);
    elements.prayerGrid.append(card);
  });

  const hijri = data && data.date && data.date.hijri;
  elements.prayerHijri.textContent = hijri && hijri.month
    ? `${hijri.day} ${hijri.month.en} ${hijri.year} AH`
    : '';
  elements.prayerGregorian.textContent = (data && data.date && data.date.readable)
    || new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  elements.prayerLocationLabel.textContent = location.type === 'coords'
    ? `Showing times for ${location.label || 'your location'}`
    : `Showing times for ${location.city}, ${location.country}`;

  // Qibla: from the saved coordinates, or the coordinates Aladhan reports
  // for the city in the response meta.
  const meta = (data && data.meta) || {};
  const lat = location.type === 'coords' ? location.lat : Number(meta.latitude);
  const lng = location.type === 'coords' ? location.lng : Number(meta.longitude);
  if (Number.isFinite(lat) && Number.isFinite(lng)) {
    elements.prayerQibla.textContent = `🧭 Qibla direction: ${Math.round(qiblaBearing(lat, lng))}° from north`;
    elements.prayerQibla.hidden = false;
  } else {
    elements.prayerQibla.hidden = true;
  }

  setPrayerStatus('');
  stopPrayerCountdown();
  startPrayerCountdown();
}

async function loadPrayerTimes() {
  const location = state.prayer.location;
  const method = state.prayer.method;
  setPrayerStatus('Loading prayer times…');
  try {
    let url;
    if (location.type === 'coords') {
      const now = new Date();
      const dd = String(now.getDate()).padStart(2, '0');
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      url = `${ALADHAN_BASE}/timings/${dd}-${mm}-${now.getFullYear()}?latitude=${location.lat}&longitude=${location.lng}&method=${method}`;
    } else {
      url = `${ALADHAN_BASE}/timingsByCity?city=${encodeURIComponent(location.city)}&country=${encodeURIComponent(location.country)}&method=${method}`;
    }
    const data = await fetchJson(url);
    renderPrayerTimes(data, location);
  } catch (error) {
    setPrayerStatus('Prayer times could not be loaded. Check your connection and try again.', true);
  }
}

function savePrayerLocation(location) {
  state.prayer.location = location;
  storageSet(PRAYER_LOCATION_KEY, JSON.stringify(location));
}

function handlePrayerLocate() {
  if (!navigator.geolocation) {
    setPrayerStatus('Geolocation is not available in this browser — set your city instead.', true);
    return;
  }
  setPrayerStatus('Finding your location…');
  navigator.geolocation.getCurrentPosition(
    (position) => {
      savePrayerLocation({
        type: 'coords',
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        label: 'Your location'
      });
      loadPrayerTimes();
    },
    () => {
      setPrayerStatus('Location was denied or unavailable — you can set your city instead.', true);
    },
    { timeout: 10000 }
  );
}

function handlePrayerCitySubmit(event) {
  event.preventDefault();
  const city = elements.prayerCity.value.trim();
  const country = elements.prayerCountry.value.trim();
  if (!city || !country) {
    setPrayerStatus('Enter both a city and a country.', true);
    return;
  }
  savePrayerLocation({ type: 'city', city, country });
  loadPrayerTimes();
}

function handlePrayerMethodChange() {
  const value = Number(elements.prayerMethod.value);
  if (!PRAYER_METHODS.some((method) => method.id === value)) return;
  state.prayer.method = value;
  storageSet(PRAYER_METHOD_KEY, String(value));
  loadPrayerTimes();
}

/* ---------------- Guided tour ---------------- */

const tourState = { active: false, index: 0 };
let tourOfferTimer = null;

// Steps run in order; a step whose element is missing or hidden on the
// current view is skipped, and reader steps first open a surah.
const TOUR_STEPS = [
  {
    view: 'home',
    target: () => elements.surahSearch,
    title: 'Search the surahs',
    text: 'Find any of the 114 surahs by its number, English name, or meaning — try "Light" or "The Cow".'
  },
  {
    view: 'home',
    target: () => elements.continueCard,
    title: 'Continue reading',
    text: 'The site remembers where you stopped. Your last-read ayah appears here so you can pick up right where you left off.'
  },
  {
    view: 'home',
    target: () => document.querySelector('.surah-card'),
    title: 'Open a surah',
    text: 'Tap any surah card to open it. Let\'s step inside one now — the next stops are in the reader.'
  },
  {
    view: 'reader',
    target: () => elements.reciterSelect,
    title: 'Choose your reciter',
    text: 'Pick from 13 reciters — Alafasy, Sheikh Yasser Al-Dosari, Husary, Minshawi, Abdul Basit and more. Your choice is remembered for next time.'
  },
  {
    view: 'reader',
    target: () => elements.playAllButton,
    title: 'Play all, at your pace',
    text: 'Play the whole surah with ayah-by-ayah highlighting, and use the Speed control below to slow down to 0.5x or speed up to 2.5x.'
  },
  {
    view: 'reader',
    target: () => elements.repeatSelect,
    title: 'Repeat for memorization',
    text: 'Set any ayah to repeat up to 100 times — or choose a From–To range of ayahs and repeat the whole passage with Play range. Perfect for memorizing little by little.'
  },
  {
    view: 'reader',
    target: () => elements.micToggle,
    title: 'Mic mode follows your recitation',
    text: 'Turn on Mic mode and recite aloud: the site listens in your browser, highlights the words as you say them, and moves to the next ayah with you.'
  },
  {
    view: 'reader',
    target: () => elements.tafsirSelect,
    title: 'Read the tafsir',
    text: 'Switch on Tafsir to read commentary under each ayah, including Ma\'arif al-Qur\'an by Mufti Muhammad Shafi and Ibn Kathir in English, Urdu, and Arabic.'
  },
  {
    view: 'any',
    target: () => document.querySelector('.made-by-badge'),
    title: 'Made By Al-Islam MD',
    text: 'This badge sits on every page. Hover over it any time to read the Al-Islam MD notice again. That\'s the tour — enjoy reading!'
  }
];

function isElementShown(el) {
  let node = el;
  while (node && node !== document.body) {
    if (node.hidden) return false;
    if (node.style && node.style.display === 'none') return false;
    node = node.parentElement;
  }
  return Boolean(el);
}

async function tourPrepareView(view) {
  if (view === 'home') {
    if (!elements.readerView.hidden) showHome();
    return true;
  }
  if (view === 'reader') {
    if (!elements.readerView.hidden) return true;
    if (!state.surahs.length) return false;
    const saved = getLastRead();
    const number = saved && state.surahs.some((surah) => surah.number === saved.surah) ? saved.surah : 1;
    await openSurah(number, saved && saved.surah === number ? saved.ayah : null);
    return true;
  }
  return true;
}

function tourPosition(el) {
  const rect = el.getBoundingClientRect();
  const pad = 6;
  const highlight = elements.tourHighlight;
  highlight.style.left = `${Math.max(0, rect.left - pad)}px`;
  highlight.style.top = `${Math.max(0, rect.top - pad)}px`;
  highlight.style.width = `${Math.max(0, rect.width + pad * 2)}px`;
  highlight.style.height = `${Math.max(0, rect.height + pad * 2)}px`;

  const card = elements.tourCard;
  const cardWidth = Math.min(352, window.innerWidth - 32);
  const cardHeight = card.offsetHeight || 210;
  let left = Math.min(Math.max(16, rect.left), Math.max(16, window.innerWidth - cardWidth - 16));
  let top = rect.bottom + pad + 14;
  if (top + cardHeight > window.innerHeight - 12) {
    top = Math.max(12, rect.top - pad - 14 - cardHeight);
  }
  card.style.left = `${left}px`;
  card.style.top = `${top}px`;
}

function tourRenderStep(el, step) {
  elements.tourStepCount.textContent = `Step ${tourState.index + 1} of ${TOUR_STEPS.length}`;
  elements.tourCardTitle.textContent = step.title;
  elements.tourCardText.textContent = step.text;
  elements.tourBack.disabled = tourState.index <= 0;
  elements.tourNext.textContent = tourState.index >= TOUR_STEPS.length - 1 ? 'Finish' : 'Next';
  try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (error) { /* not scrollable here */ }
  tourPosition(el);
  // Re-position once smooth scrolling settles.
  setTimeout(() => { if (tourState.active) tourPosition(el); }, 280);
}

async function tourShowStep(index, direction = 1) {
  let i = index;
  while (tourState.active && i >= 0 && i < TOUR_STEPS.length) {
    const step = TOUR_STEPS[i];
    await tourPrepareView(step.view);
    if (!tourState.active) return;
    const el = step.target();
    if (el && isElementShown(el)) {
      tourState.index = i;
      tourRenderStep(el, step);
      return;
    }
    i += direction;
  }
  if (tourState.active) endTour();
}

function tourReposition() {
  if (!tourState.active) return;
  const step = TOUR_STEPS[tourState.index];
  if (!step) return;
  const el = step.target();
  if (el) tourPosition(el);
}

function tourKeydown(event) {
  if (event.key === 'Escape') endTour();
}

function startTour() {
  hideTourPrompt();
  if (tourState.active) return;
  tourState.active = true;
  tourState.index = 0;
  elements.tourOverlay.hidden = false;
  document.addEventListener('keydown', tourKeydown, true);
  window.addEventListener('resize', tourReposition);
  window.addEventListener('scroll', tourReposition, true);
  tourShowStep(0, 1);
}

function endTour() {
  if (!tourState.active) return;
  tourState.active = false;
  elements.tourOverlay.hidden = true;
  document.removeEventListener('keydown', tourKeydown, true);
  window.removeEventListener('resize', tourReposition);
  window.removeEventListener('scroll', tourReposition, true);
}

function hideTourPrompt() {
  elements.tourPrompt.hidden = true;
}

// Offered once, and only once the Al-Islam MD notice is out of the way —
// the flag is stored when the prompt is shown so it never nags again.
function maybeOfferTour() {
  if (storageGet(TOUR_OFFER_KEY) === '1' || tourState.active) return;
  storageSet(TOUR_OFFER_KEY, '1');
  if (tourOfferTimer) clearTimeout(tourOfferTimer);
  tourOfferTimer = setTimeout(() => {
    if (!tourState.active && elements.accountOverlay.hidden && elements.mushafOverlay.hidden) {
      elements.tourPrompt.hidden = false;
    }
  }, 600);
}

/* ---------------- Mushaf picker (first visit) ----------------
   First-entry sequence: Al-Islam MD notice → mushaf picker → tour
   offer (never stacked). The picker appears only until a mushaf choice
   is stored; afterwards the toolbar Mushaf menu is the way to change. */
function mushafChosen() {
  return MUSHAFS.some((mushaf) => mushaf.id === storageGet(MUSHAF_KEY));
}

function afterNoticeSequence() {
  if (!mushafChosen()) {
    elements.mushafOverlay.hidden = false;
    return;
  }
  maybeOfferTour();
}

function chooseMushaf(id) {
  setMushaf(id);
  elements.mushafOverlay.hidden = true;
  maybeOfferTour();
}

/* ---------------- Accounts (Supabase Auth) ----------------
   Optional accounts: email + password sign-in with email confirmation.
   Subscriptions come later — the account menu only carries a disabled
   "Premium — coming soon" placeholder for now. Nothing on the site is
   locked behind an account. */

const authState = {
  client: null,
  configured: false,
  user: null,
  mode: 'signin',
  pendingEmail: '',
  resendTimer: null,
  resendSeconds: 0
};

function authRedirectUrl() {
  return window.location.href.split(/[?#]/)[0];
}

function cleanAuthUrl() {
  try {
    const url = new URL(window.location.href);
    let changed = false;
    ['code', 'error', 'error_code', 'error_description'].forEach((param) => {
      if (url.searchParams.has(param)) {
        url.searchParams.delete(param);
        changed = true;
      }
    });
    if (url.hash && /access_token|refresh_token|error/.test(url.hash)) {
      url.hash = '';
      changed = true;
    }
    if (changed) window.history.replaceState({}, document.title, url.toString());
  } catch (error) {
    // A URL we cannot parse needs no cleaning.
  }
}

function readAuthErrorFromUrl() {
  try {
    const search = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    return search.get('error_description') || hash.get('error_description') || '';
  } catch (error) {
    return '';
  }
}

function renderAuthUi() {
  const user = authState.user;
  if (user) {
    elements.accountButton.textContent = user.email || 'Account';
    elements.accountMenuEmail.textContent = user.email || '';
  } else {
    elements.accountButton.textContent = 'Sign in';
    closeAccountMenu();
  }
}

function closeAccountMenu() {
  elements.accountMenu.hidden = true;
  elements.accountButton.setAttribute('aria-expanded', 'false');
}

function handleAccountButton() {
  if (!authState.user) {
    openAccountModal('signin');
    return;
  }
  const willOpen = elements.accountMenu.hidden;
  elements.accountMenu.hidden = !willOpen;
  elements.accountButton.setAttribute('aria-expanded', String(willOpen));
}

function setAuthMessage(message, options = {}) {
  elements.authMessage.textContent = message || '';
  elements.authMessage.classList.toggle('error', Boolean(options.error));
  elements.authMessage.hidden = !message;
}

function showAuthForm(mode) {
  authState.mode = mode;
  elements.accountTitle.textContent = mode === 'signup' ? 'Create account' : 'Sign in';
  elements.accountSetup.hidden = true;
  elements.authTabs.hidden = false;
  elements.authForm.hidden = false;
  elements.accountDetails.hidden = true;
  elements.verifyAlert.hidden = true;
  setAuthMessage('');
  elements.authTabSignIn.classList.toggle('is-active', mode === 'signin');
  elements.authTabSignUp.classList.toggle('is-active', mode === 'signup');
  elements.authTabSignIn.setAttribute('aria-selected', String(mode === 'signin'));
  elements.authTabSignUp.setAttribute('aria-selected', String(mode === 'signup'));
  elements.authSubmit.textContent = mode === 'signup' ? 'Create account' : 'Sign in';
  elements.authPassword.setAttribute('autocomplete', mode === 'signup' ? 'new-password' : 'current-password');
  updatePasswordHint();
}

function showAccountDetails() {
  const user = authState.user;
  if (!user) {
    showAuthForm('signin');
    return;
  }
  elements.accountTitle.textContent = 'Your account';
  elements.accountSetup.hidden = true;
  elements.authTabs.hidden = true;
  elements.authForm.hidden = true;
  elements.verifyAlert.hidden = true;
  elements.accountDetails.hidden = false;
  elements.accountDetailEmail.textContent = user.email || '';
  elements.accountDetailSince.textContent = formatMemberSince(user);
}

function formatMemberSince(user) {
  if (!user || !user.created_at) return '—';
  const date = new Date(user.created_at);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}

function openAccountModal(mode = 'signin') {
  closeAccountMenu();
  hideTourPrompt();
  elements.accountOverlay.hidden = false;
  if (!authState.configured) {
    elements.accountTitle.textContent = 'Accounts coming soon';
    elements.accountSetup.hidden = false;
    elements.authTabs.hidden = true;
    elements.authForm.hidden = true;
    elements.verifyAlert.hidden = true;
    elements.accountDetails.hidden = true;
    return;
  }
  if (authState.user && mode === 'account') {
    showAccountDetails();
    return;
  }
  showAuthForm(mode === 'signup' ? 'signup' : 'signin');
}

function closeAccountModal() {
  elements.accountOverlay.hidden = true;
}

function showVerifyAlert(email) {
  authState.pendingEmail = email;
  elements.verifyEmail.textContent = email;
  elements.verifyAlert.hidden = false;
}

function updateResendButton() {
  if (authState.resendSeconds > 0) {
    elements.resendButton.disabled = true;
    elements.resendButton.textContent = `Resend confirmation email (${authState.resendSeconds}s)`;
  } else {
    elements.resendButton.disabled = false;
    elements.resendButton.textContent = 'Resend confirmation email';
  }
}

function startResendCooldown() {
  authState.resendSeconds = 30;
  updateResendButton();
  if (authState.resendTimer) clearInterval(authState.resendTimer);
  authState.resendTimer = setInterval(() => {
    authState.resendSeconds -= 1;
    if (authState.resendSeconds <= 0) {
      authState.resendSeconds = 0;
      clearInterval(authState.resendTimer);
      authState.resendTimer = null;
    }
    updateResendButton();
  }, 1000);
}

async function handleResend() {
  if (!authState.client || !authState.pendingEmail || authState.resendSeconds > 0) return;
  elements.resendButton.disabled = true;
  try {
    const { error } = await authState.client.auth.resend({
      type: 'signup',
      email: authState.pendingEmail,
      options: { emailRedirectTo: authRedirectUrl() }
    });
    if (error) throw error;
    setAuthMessage(`Another confirmation email is on its way to ${authState.pendingEmail}.`);
  } catch (error) {
    setAuthMessage(friendlyAuthError(error), { error: true });
  }
  startResendCooldown();
}

function friendlyAuthError(error) {
  return (error && error.message) || 'Something went wrong. Please try again.';
}

function isUnconfirmedError(error) {
  const message = (error && error.message) || '';
  return /email not confirmed/i.test(message) || Boolean(error && error.code === 'email_not_confirmed');
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  if (!authState.client) return;
  const email = elements.authEmail.value.trim();
  const password = elements.authPassword.value;
  if (!email || !password) {
    setAuthMessage('Please enter your email and password.', { error: true });
    return;
  }

  elements.authSubmit.disabled = true;
  setAuthMessage('');
  try {
    if (authState.mode === 'signup') {
      const { data, error } = await authState.client.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: authRedirectUrl() }
      });
      if (error) throw error;
      if (data && data.session) {
        // Confirmation off or already confirmed: signed in straight away.
        closeAccountModal();
      } else {
        // Email confirmation is on: no session until the link is clicked.
        showVerifyAlert(email);
      }
    } else {
      const { error } = await authState.client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      closeAccountModal();
    }
  } catch (error) {
    if (isUnconfirmedError(error)) {
      showVerifyAlert(email);
      setAuthMessage('This email is not confirmed yet. Please click the confirmation link in your inbox first, then sign in.', { error: true });
    } else {
      setAuthMessage(friendlyAuthError(error), { error: true });
    }
  } finally {
    elements.authSubmit.disabled = false;
  }
}

async function handleSignOut() {
  closeAccountMenu();
  closeAccountModal();
  if (authState.client) {
    try {
      await authState.client.auth.signOut();
    } catch (error) {
      // The local session is dropped either way.
    }
  }
  authState.user = null;
  renderAuthUi();
}

function passwordStrengthLabel(password) {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'][Math.min(score, 4)];
}

function updatePasswordHint() {
  if (authState.mode !== 'signup') {
    elements.passwordHint.hidden = true;
    return;
  }
  const password = elements.authPassword.value;
  elements.passwordHint.hidden = false;
  if (!password) {
    elements.passwordHint.textContent = 'Use at least 8 characters with a mix of letters, numbers, and symbols.';
    return;
  }
  elements.passwordHint.replaceChildren();
  const label = document.createTextNode('Password strength: ');
  const value = document.createElement('strong');
  value.textContent = passwordStrengthLabel(password);
  const tip = document.createTextNode(' — a longer password with numbers and symbols is stronger.');
  elements.passwordHint.append(label, value, tip);
}

function initAuth() {
  try {
    if (SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase && typeof window.supabase.createClient === 'function') {
      authState.client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true }
      });
      authState.configured = true;
    }
  } catch (error) {
    authState.client = null;
    authState.configured = false;
  }

  renderAuthUi();
  if (!authState.client) return;

  // PKCE callback: supabase-js exchanges the ?code= from the confirmation
  // link while the session loads; afterwards the URL is cleaned up.
  authState.client.auth.getSession()
    .then(({ data }) => {
      authState.user = data && data.session ? data.session.user : null;
      renderAuthUi();
      cleanAuthUrl();
    })
    .catch(() => cleanAuthUrl());

  authState.client.auth.onAuthStateChange((_event, session) => {
    authState.user = session ? session.user : null;
    renderAuthUi();
    if (session) cleanAuthUrl();
  });

  const authError = readAuthErrorFromUrl();
  if (authError) {
    openAccountModal('signin');
    setAuthMessage(authError, { error: true });
    cleanAuthUrl();
  }
}

/* ---------------- Events, notice, init ---------------- */

function installEventListeners() {
  elements.brandButton.addEventListener('click', showHome);
  elements.surahSearch.addEventListener('input', renderSurahList);
  elements.continueButton.addEventListener('click', () => {
    const saved = getLastRead();
    if (saved) openSurah(saved.surah, saved.ayah);
  });
  elements.backButtons.forEach((button) => button.addEventListener('click', showHome));
  elements.previousButtons.forEach((button) => button.addEventListener('click', () => {
    if (state.currentSurah && state.currentSurah.number > 1) openSurah(state.currentSurah.number - 1);
  }));
  elements.nextButtons.forEach((button) => button.addEventListener('click', () => {
    if (state.currentSurah && state.currentSurah.number < 114) openSurah(state.currentSurah.number + 1);
  }));

  elements.fontDecrease.addEventListener('click', () => {
    state.fontScale = Math.round((state.fontScale - 0.1) * 10) / 10;
    applyFontScale();
  });
  elements.fontIncrease.addEventListener('click', () => {
    state.fontScale = Math.round((state.fontScale + 0.1) * 10) / 10;
    applyFontScale();
  });
  elements.translationToggle.addEventListener('change', () => setTranslationVisible(elements.translationToggle.checked));
  elements.playAllButton.addEventListener('click', togglePlayAll);
  elements.playRangeButton.addEventListener('click', toggleRangePlayback);
  elements.stopAudioButton.addEventListener('click', stopAudio);
  elements.reciterSelect.addEventListener('change', handleReciterChange);
  elements.repeatSelect.addEventListener('change', handleRepeatChange);
  elements.rangeFrom.addEventListener('change', () => handleRangeChange('from'));
  elements.rangeTo.addEventListener('change', () => handleRangeChange('to'));
  elements.speedSelect.addEventListener('change', handleSpeedChange);
  elements.mushafSelect.addEventListener('change', handleMushafChange);
  elements.mushafSkip.addEventListener('click', () => chooseMushaf('regular'));
  document.querySelectorAll('.mushaf-option').forEach((button) => {
    button.addEventListener('click', () => chooseMushaf(button.dataset.mushaf));
  });
  document.querySelectorAll('.page-prev').forEach((button) => {
    button.addEventListener('click', () => goToPage(state.pageIndex - 1));
  });
  document.querySelectorAll('.page-next').forEach((button) => {
    button.addEventListener('click', () => goToPage(state.pageIndex + 1));
  });
  elements.micToggle.addEventListener('click', handleMicToggle);
  elements.tafsirToggle.addEventListener('change', () => setTafsirOn(elements.tafsirToggle.checked));
  elements.tafsirSelect.addEventListener('change', handleTafsirSourceChange);
  [elements.audioPlayer, elements.echoPlayer].forEach((player) => {
    if (!player) return;
    player.addEventListener('play', updatePlaybackUi);
    player.addEventListener('pause', updatePlaybackUi);
    player.addEventListener('ended', () => {
      if (player === activePlayer()) handleAudioEnded();
    });
    player.addEventListener('loadedmetadata', () => {
      player.playbackRate = state.speed;
    });
    player.addEventListener('error', () => handlePlayerError(player));
  });
  elements.echoToggle.addEventListener('change', handleEchoToggle);
  elements.echoLevel.addEventListener('input', handleEchoLevel);

  // Prayer times
  elements.prayerLocate.addEventListener('click', handlePrayerLocate);
  elements.prayerCityForm.addEventListener('submit', handlePrayerCitySubmit);
  elements.prayerMethod.addEventListener('change', handlePrayerMethodChange);

  // Guided tour
  elements.tourButton.addEventListener('click', startTour);
  elements.tourPromptStart.addEventListener('click', startTour);
  elements.tourPromptDismiss.addEventListener('click', hideTourPrompt);
  elements.tourNext.addEventListener('click', () => {
    if (tourState.index >= TOUR_STEPS.length - 1) {
      endTour();
    } else {
      tourShowStep(tourState.index + 1, 1);
    }
  });
  elements.tourBack.addEventListener('click', () => tourShowStep(tourState.index - 1, -1));
  elements.tourSkip.addEventListener('click', endTour);

  // Accounts
  elements.accountButton.addEventListener('click', handleAccountButton);
  elements.accountDetailsButton.addEventListener('click', () => openAccountModal('account'));
  elements.signOutButton.addEventListener('click', handleSignOut);
  elements.detailsSignOut.addEventListener('click', handleSignOut);
  elements.accountClose.addEventListener('click', closeAccountModal);
  elements.accountOverlay.addEventListener('click', (event) => {
    if (event.target === elements.accountOverlay) closeAccountModal();
  });
  elements.authTabSignIn.addEventListener('click', () => showAuthForm('signin'));
  elements.authTabSignUp.addEventListener('click', () => showAuthForm('signup'));
  elements.authForm.addEventListener('submit', handleAuthSubmit);
  elements.authPasswordToggle.addEventListener('click', () => {
    const showing = elements.authPassword.type === 'text';
    elements.authPassword.type = showing ? 'password' : 'text';
    elements.authPasswordToggle.textContent = showing ? 'Show' : 'Hide';
    elements.authPasswordToggle.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
  });
  elements.authPassword.addEventListener('input', updatePasswordHint);
  elements.resendButton.addEventListener('click', handleResend);
  document.addEventListener('click', (event) => {
    if (!elements.accountMenu.hidden && event.target instanceof Element && !event.target.closest('.account-area')) {
      closeAccountMenu();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !elements.accountOverlay.hidden) closeAccountModal();
  });
}

function initNotice() {
  const alreadySeen = storageGet(NOTICE_KEY) === '1';
  let noticeOpen = false;
  let noticeFinished = alreadySeen;

  function openNotice() {
    if (noticeFinished || noticeOpen) return;
    noticeOpen = true;
    elements.noticeOverlay.hidden = false;
    elements.noticeUnderstand.focus();
  }

  function dismissNotice() {
    storageSet(NOTICE_KEY, '1');
    noticeFinished = true;
    noticeOpen = false;
    elements.noticeOverlay.hidden = true;
    removeNoticeListeners();
    // Let the tour offer follow the notice (it only ever appears once the
    // notice is gone, so the two are never stacked on top of each other).
    document.dispatchEvent(new CustomEvent('alquran:notice-dismissed'));
  }

  function isNoticeDismissAction(event) {
    if (!noticeOpen || !(event.target instanceof Element)) return false;
    return elements.noticeUnderstand.contains(event.target)
      || Boolean(event.target.closest('#noticeMessage a'));
  }

  function shouldBlockScrollKey(event) {
    const target = event.target;
    const isFormField = target instanceof HTMLInputElement
      || target instanceof HTMLTextAreaElement
      || target instanceof HTMLSelectElement
      || (target instanceof HTMLElement && target.isContentEditable);
    if (isFormField) return false;

    const scrollKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'];
    if (scrollKeys.includes(event.key)) return true;
    return event.key === ' ' && !(target instanceof HTMLButtonElement)
      && !(target instanceof HTMLAnchorElement);
  }

  function blockFirstInteraction(event) {
    if (noticeFinished) return;

    if (isNoticeDismissAction(event)) {
      // Let the button's own click handler dismiss the modal normally.
      return;
    }

    if (noticeOpen) {
      event.preventDefault();
      event.stopPropagation();
      if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
      return;
    }

    if (event.type === 'keydown' && !shouldBlockScrollKey(event)) return;

    event.preventDefault();
    event.stopPropagation();
    if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
    openNotice();
  }

  function removeNoticeListeners() {
    window.removeEventListener('wheel', blockFirstInteraction, true);
    window.removeEventListener('touchmove', blockFirstInteraction, true);
    window.removeEventListener('keydown', blockFirstInteraction, true);
    document.removeEventListener('click', blockFirstInteraction, true);
  }

  elements.noticeUnderstand.addEventListener('click', dismissNotice);

  // Once the notice has been seen, hovering the "Made By Al-Islam MD" badge
  // brings it back. The pointer must leave the badge before it can trigger
  // again, so it doesn't reopen while the visitor is still hovering after
  // dismissing it. Hovering never navigates; the badge link click is unchanged.
  const badge = document.querySelector('.made-by-badge');
  let badgeHoverArmed = true;
  if (badge) {
    badge.addEventListener('mouseenter', () => {
      if (!badgeHoverArmed || noticeOpen) return;
      if (storageGet(NOTICE_KEY) !== '1') return;
      badgeHoverArmed = false;
      noticeOpen = true;
      elements.noticeOverlay.hidden = false;
      elements.noticeUnderstand.focus();
    });
    badge.addEventListener('mouseleave', () => {
      badgeHoverArmed = true;
    });
  }

  if (alreadySeen) return;

  // Capture phase puts this guard ahead of the page's own click handlers.
  window.addEventListener('wheel', blockFirstInteraction, { capture: true, passive: false });
  window.addEventListener('touchmove', blockFirstInteraction, { capture: true, passive: false });
  window.addEventListener('keydown', blockFirstInteraction, { capture: true });
  document.addEventListener('click', blockFirstInteraction, { capture: true });
}

function populateSelects() {
  elements.reciterSelect.replaceChildren();
  RECITERS.forEach((reciter) => {
    const option = document.createElement('option');
    option.value = reciter.id;
    option.textContent = reciter.note ? `${reciter.name} — ${reciter.note}` : reciter.name;
    elements.reciterSelect.append(option);
  });

  elements.prayerMethod.replaceChildren();
  PRAYER_METHODS.forEach((method) => {
    const option = document.createElement('option');
    option.value = String(method.id);
    option.textContent = method.label;
    elements.prayerMethod.append(option);
  });
  elements.prayerMethod.value = String(state.prayer.method);
  if (state.prayer.location.type === 'city') {
    elements.prayerCity.value = state.prayer.location.city;
    elements.prayerCountry.value = state.prayer.location.country;
  }

  elements.tafsirSelect.replaceChildren();
  TAFSIRS.forEach((tafsir) => {
    const option = document.createElement('option');
    option.value = String(tafsir.id);
    option.textContent = tafsir.label;
    elements.tafsirSelect.append(option);
  });

  elements.repeatSelect.value = String(state.repeatCount);
  elements.speedSelect.value = String(state.speed);
  elements.tafsirSelect.value = String(state.tafsirId);
  elements.tafsirToggle.checked = state.tafsirOn;
}

function init() {
  initNotice();
  installEventListeners();
  initAuth();
  // The tour offers itself once, only after the notice has been dismissed
  // (or on later visits, when the notice was seen long ago).
  document.addEventListener('alquran:notice-dismissed', afterNoticeSequence);
  if (storageGet(NOTICE_KEY) === '1') afterNoticeSequence();
  populateSelects();
  applyFontScale();
  setTranslationVisible(state.translationVisible);
  applyScript();
  updateReciterUi();
  elements.audioPlayer.playbackRate = state.speed;
  if (elements.echoPlayer) {
    elements.echoPlayer.playbackRate = state.speed;
    // Only the echo element ever requests CORS — the plain player never does.
    elements.echoPlayer.crossOrigin = 'anonymous';
  }
  updateEchoUi();
  updatePlaybackUi();
  loadSurahs();
  loadPrayerTimes();
}

init();
