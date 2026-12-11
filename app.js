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
const TRANSLATION_EDITION_KEY = 'alquran_translation_edition';
const HIFZ_LEVEL_KEY = 'alquran_hifz_level';
const WBW_KEY = 'alquran_wbw_on';
const BOOKMARKS_KEY = 'alquran_bookmarks';
const AUTH_EMAIL_KEY = 'alquran_auth_email';
const LOOP_KEY = 'alquran_loop_surah';
const SLEEP_KEY = 'alquran_sleep_timer';
const THEME_KEY = 'alquran_theme';
const SLEEP_OPTIONS = ['off', '5', '10', '15', '30', '60', 'surah'];
// First ayah of each of the 30 ajza (standard Madani division).
const JUZ_STARTS = [
  [1, 1], [2, 142], [2, 253], [3, 93], [4, 24], [4, 148], [5, 82],
  [6, 111], [7, 88], [8, 41], [9, 94], [11, 6], [12, 53], [15, 1],
  [17, 1], [18, 75], [21, 1], [23, 1], [25, 21], [27, 56], [29, 46],
  [33, 31], [36, 28], [39, 32], [41, 47], [46, 1], [51, 31], [58, 1],
  [67, 1], [78, 1]
];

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
// `echoFolder` is the reciter's EveryAyah folder, used ONLY for Echo
// playback: everyayah.com sends `Access-Control-Allow-Origin: *`
// (verified live with curl Origin requests — ranged GETs returned 206
// audio/mpeg AND the ACAO header for sample files from surahs 1, 2, 36
// and 114), so the browser CAN route those files through Web Audio,
// unlike cdn.islamic.network. When Echo is on, playback uses the
// EveryAyah file for the same reciter; when Echo is off, playback uses
// the AlQuran Cloud files as before. Ibrahim Akhdar has NO folder here:
// his EveryAyah directories hold only zip archives (no loose per-ayah
// MP3s at the {SSS}{AAA}.mp3 pattern — checked live), so for him Echo
// keeps the honest "unavailable for this reciter" fallback.
const RECITERS = [
  { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy', echoFolder: 'Alafasy_128kbps' },
  { id: 'ar.yasseraldossari', name: 'Sheikh Yasser Al-Dosari', everyayah: 'Yasser_Ad-Dussary_128kbps', echoFolder: 'Yasser_Ad-Dussary_128kbps' },
  { id: 'ar.husary', name: 'Mahmoud Khalil Al-Husary', echoFolder: 'Husary_128kbps' },
  { id: 'ar.minshawi', name: 'Mohamed Siddiq El-Minshawi', echoFolder: 'Minshawy_Murattal_128kbps' },
  { id: 'ar.abdulbasitmurattal', name: 'Abdul Basit', echoFolder: 'Abdul_Basit_Murattal_192kbps' },
  { id: 'ar.hudhaify', name: 'Ali Al-Hudhaify', echoFolder: 'Hudhaify_128kbps' },
  { id: 'ar.mahermuaiqly', name: 'Maher Al Muaiqly', echoFolder: 'MaherAlMuaiqly128kbps' },
  { id: 'ar.saoodshuraym', name: 'Saood ash-Shuraym', echoFolder: 'Saood_ash-Shuraym_128kbps' },
  { id: 'ar.ahmedajamy', name: 'Ahmed ibn Ali al-Ajamy', echoFolder: 'ahmed_ibn_ali_al_ajamy_128kbps' },
  { id: 'ar.hanirifai', name: 'Hani ar-Rifai', echoFolder: 'Hani_Rifai_192kbps' },
  { id: 'ar.abdullahbasfar', name: 'Abdullah Basfar', echoFolder: 'Abdullah_Basfar_192kbps' },
  { id: 'ar.muhammadjibreel', name: 'Muhammad Jibreel', echoFolder: 'Muhammad_Jibreel_128kbps' },
  { id: 'ar.ibrahimakhbar', name: 'Ibrahim Akhdar' }
];
const FALLBACK_RECITER = 'ar.alafasy';
const REPEAT_OPTIONS = [1, 3, 5, 10, 25, 50, 100];
const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5, 4];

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

// Translation editions, verified live against
// https://api.alquran.cloud/v1/edition/format/text (every identifier
// below appears in that response as type "translation"), and
// spot-checked for real text: ur.jalandhry on surah 1 and fa.fooladvand
// on surah 36. `rtl` editions (Urdu, Persian) render right-to-left.
// en.sahih (Saheeh International) stays the default.
const TRANSLATIONS = [
  { id: 'en.sahih', label: 'English — Saheeh International', short: 'Saheeh International', lang: 'en', rtl: false },
  { id: 'en.asad', label: 'English — Muhammad Asad', short: 'Muhammad Asad', lang: 'en', rtl: false },
  { id: 'en.pickthall', label: 'English — Pickthall', short: 'Pickthall', lang: 'en', rtl: false },
  { id: 'ur.jalandhry', label: 'Urdu — Fateh Muhammad Jalandhry', short: 'Urdu · Jalandhry', lang: 'ur', rtl: true },
  { id: 'bn.bengali', label: 'Bengali — Muhiuddin Khan', short: 'Bengali · Muhiuddin Khan', lang: 'bn', rtl: false },
  { id: 'fr.hamidullah', label: 'French — Muhammad Hamidullah', short: 'French · Hamidullah', lang: 'fr', rtl: false },
  { id: 'tr.diyanet', label: 'Turkish — Diyanet İşleri', short: 'Turkish · Diyanet', lang: 'tr', rtl: false },
  { id: 'id.indonesian', label: 'Indonesian — Bahasa Indonesia', short: 'Indonesian', lang: 'id', rtl: false },
  { id: 'fa.fooladvand', label: 'Persian — Mohammad Mahdi Fooladvand', short: 'Persian · Fooladvand', lang: 'fa', rtl: true },
  { id: 'hi.farooq', label: 'Hindi — Muhammad Farooq Khan', short: 'Hindi · Farooq Khan', lang: 'hi', rtl: false },
  { id: 'ru.kuliev', label: 'Russian — Elmir Kuliev', short: 'Russian · Kuliev', lang: 'ru', rtl: false }
];
const DEFAULT_TRANSLATION = 'en.sahih';

function currentTranslation() {
  return TRANSLATIONS.find((item) => item.id === state.translationEdition) || TRANSLATIONS[0];
}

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
  hijriDate: document.getElementById('hijriDate'),
  randomAyahButton: document.getElementById('randomAyahButton'),
  exportBookmarksButton: document.getElementById('exportBookmarksButton'),
  goToAyahForm: document.getElementById('goToAyahForm'),
  goToAyahInput: document.getElementById('goToAyahInput'),
  goToAyahHint: document.getElementById('goToAyahHint'),
  jumpSuggestions: document.getElementById('jumpSuggestions'),
  surahInfo: document.getElementById('surahInfo'),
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
  pauseResumeButton: document.getElementById('pauseResumeButton'),
  stopAudioButton: document.getElementById('stopAudioButton'),
  audioStatus: document.getElementById('audioStatus'),
  reciterNow: document.getElementById('reciterNow'),
  editRecitationButton: document.getElementById('editRecitationButton'),
  recitationPanel: document.getElementById('recitationPanel'),
  recitationClose: document.getElementById('recitationClose'),
  reciterSelect: document.getElementById('reciterSelect'),
  repeatSelect: document.getElementById('repeatSelect'),
  rangeFrom: document.getElementById('rangeFrom'),
  rangeTo: document.getElementById('rangeTo'),
  playRangeButton: document.getElementById('playRangeButton'),
  speedSelect: document.getElementById('speedSelect'),
  loopToggle: document.getElementById('loopToggle'),
  sleepSelect: document.getElementById('sleepSelect'),
  sleepStatus: document.getElementById('sleepStatus'),
  juzSelect: document.getElementById('juzSelect'),
  pageJumpForm: document.getElementById('pageJumpForm'),
  pageJumpInput: document.getElementById('pageJumpInput'),
  pageJumpHint: document.getElementById('pageJumpHint'),
  readingProgressFill: document.getElementById('readingProgressFill'),
  readingProgressLabel: document.getElementById('readingProgressLabel'),
  listenEstimate: document.getElementById('listenEstimate'),
  themeToggle: document.getElementById('themeToggle'),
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
  translationSelect: document.getElementById('translationSelect'),
  hifzToggle: document.getElementById('hifzToggle'),
  hifzLevel: document.getElementById('hifzLevel'),
  hifzRevealAll: document.getElementById('hifzRevealAll'),
  hifzHideAll: document.getElementById('hifzHideAll'),
  wbwToggle: document.getElementById('wbwToggle'),
  wbwStatus: document.getElementById('wbwStatus'),
  wordTip: document.getElementById('wordTip'),
  wordTipGloss: document.getElementById('wordTipGloss'),
  wordTipTranslit: document.getElementById('wordTipTranslit'),
  downloadAudioButton: document.getElementById('downloadAudioButton'),
  downloadStatus: document.getElementById('downloadStatus'),
  dailyAyahCard: document.getElementById('dailyAyahCard'),
  dailyAyahArabic: document.getElementById('dailyAyahArabic'),
  dailyAyahTranslation: document.getElementById('dailyAyahTranslation'),
  dailyAyahRef: document.getElementById('dailyAyahRef'),
  dailyAyahOpen: document.getElementById('dailyAyahOpen'),
  dailyAyahShare: document.getElementById('dailyAyahShare'),
  bookmarksSection: document.getElementById('bookmarksSection'),
  bookmarksList: document.getElementById('bookmarksList'),
  bookmarksSyncNote: document.getElementById('bookmarksSyncNote'),
  quranSearchForm: document.getElementById('quranSearchForm'),
  quranSearchInput: document.getElementById('quranSearchInput'),
  quranSearchStatus: document.getElementById('quranSearchStatus'),
  quranSearchResults: document.getElementById('quranSearchResults'),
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
  forgotPasswordLink: document.getElementById('forgotPasswordLink'),
  resetView: document.getElementById('resetView'),
  resetForm: document.getElementById('resetForm'),
  resetEmail: document.getElementById('resetEmail'),
  resetMessage: document.getElementById('resetMessage'),
  resetSubmit: document.getElementById('resetSubmit'),
  resetBackButton: document.getElementById('resetBackButton'),
  resetConfirm: document.getElementById('resetConfirm'),
  resetDoneButton: document.getElementById('resetDoneButton'),
  recoveryView: document.getElementById('recoveryView'),
  recoveryForm: document.getElementById('recoveryForm'),
  recoveryPassword: document.getElementById('recoveryPassword'),
  recoveryPasswordToggle: document.getElementById('recoveryPasswordToggle'),
  recoveryPasswordHint: document.getElementById('recoveryPasswordHint'),
  recoveryPasswordConfirm: document.getElementById('recoveryPasswordConfirm'),
  recoveryMessage: document.getElementById('recoveryMessage'),
  recoverySubmit: document.getElementById('recoverySubmit'),
  recoverySuccess: document.getElementById('recoverySuccess'),
  recoveryContinueButton: document.getElementById('recoveryContinueButton'),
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
// - uthmani15: TRUE 15-line Madani mushaf pages. The Quran.com API v4
//   returns a verified `line_number` (1..15) and `page_number` (1..604)
//   for every word (verses/by_chapter and verses/by_page, checked
//   live), so each page is rendered with its real printed lines.
// - indopak:   Indo-Pak 15-line, the Hafizi print layout (610 text
//   pages, every page ending at an ayah) with equranschool page
//   numbering (Hafizi page + 1, so 611 pages with the title page;
//   e.g. 9:118-122 is page 207). The Quran.com API has NO Indo-Pak
//   pagination — every `mushaf` id returns the same Madani line/page
//   numbers (re-verified live 2026-12-10) — so the Hafizi page
//   boundaries are embedded below (HAFIZI_PAGE_STARTS, checked
//   against the published Hafizi page index) and the words of each
//   exact page are set into its 15 lines in the browser.
const MUSHAFS = [
  { id: 'regular', label: 'Regular', blurb: 'The familiar scrolling list of ayahs, with translation and audio for each ayah.' },
  { id: 'uthmani15', label: 'Uthmani — 15-line', blurb: 'The printed Madani mushaf, page by page — real 15-line pages (604 pages), in the Uthmani script.' },
  { id: 'indopak', label: 'Indo-Pak — 15-line', blurb: 'Indo-Pak — 15-line (Hafizi print, 611 pages, same layout as equranschool)' }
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
  if (raw === null) return 1;
  const value = Number(raw);
  return Number.isFinite(value) && value >= 0 && value <= 300 ? value : 1;
}

function readTranslationSetting() {
  const saved = storageGet(TRANSLATION_EDITION_KEY);
  return TRANSLATIONS.some((item) => item.id === saved) ? saved : DEFAULT_TRANSLATION;
}

const HIFZ_LEVELS = ['first-letter', 'blur', 'hidden'];

function readHifzLevelSetting() {
  const saved = storageGet(HIFZ_LEVEL_KEY);
  return HIFZ_LEVELS.includes(saved) ? saved : 'first-letter';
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
  focusIndex: -1,
  surahFilePlaying: false,
  playbackMode: null,
  queue: [],
  queuePos: -1,
  repeatIteration: 0,
  range: { from: 1, to: 1 },
  rangeBlock: 0,
  fontScale: readNumberSetting(FONT_SCALE_KEY, 1),
  translationVisible: readBooleanSetting(TRANSLATION_KEY, true),
  translationEdition: readTranslationSetting(),
  reciter: readReciterSetting(),
  repeatCount: readRepeatSetting(),
  speed: readSpeedSetting(),
  loopSurah: readBooleanSetting(LOOP_KEY, false),
  sleepChoice: SLEEP_OPTIONS.includes(storageGet(SLEEP_KEY)) ? storageGet(SLEEP_KEY) : 'off',
  sleepTimerId: null,
  sleepTickId: null,
  sleepEndsAt: 0,
  theme: storageGet(THEME_KEY) === 'paper' ? 'paper' : 'dark',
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
    followAyah: null,
    matchedSet: new Set(),
    lastAnalysis: null,
    pending: []
  },
  // Hifz (memorization) mode: `on` and the revealed-word set are
  // per-session only; just the chosen hide level persists.
  hifz: {
    on: false,
    level: readHifzLevelSetting(),
    revealed: new Map()
  },
  // Word-by-word glosses (Quran.com API): per-surah cache of
  // ayahNumber -> [{ text, gloss, translit }] in API word order.
  wbw: {
    on: readBooleanSetting(WBW_KEY, false),
    cache: new Map(),
    loading: false
  },
  // Mushaf word data (same Quran.com payload as word-by-word — it also
  // carries per-word line/page numbers and per-verse juz): the 15-line
  // modes load it through ensureWordData even when word-by-word is off.
  // `juz` maps surahNumber -> Map(ayahNumber -> juzNumber).
  mushafData: {
    loading: false,
    failed: new Set(),
    juz: new Map()
  },
  // Bookmarks collection ({ surah, ayah, note, created_at }) — the
  // last-read star keeps its old meaning too; see the bookmarks section.
  bookmarks: [],
  dailyAyah: null,
  audioDownloads: {
    busy: false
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
  if (type === 'Meccan') return 'Makki';
  if (type === 'Medinan') return 'Madani';
  return type || '';
}

function surahMeta(surah) {
  return `${surah.numberOfAyahs} ayahs · ${revelationLabel(surah.revelationType)}`;
}

function reciterName(id) {
  const reciter = RECITERS.find((item) => item.id === id);
  return reciter ? reciter.name : id;
}

function everyAyahUrl(folder, surahNumber, ayahNumber) {
  const pad = (value) => String(value).padStart(3, '0');
  return `https://everyayah.com/data/${folder}/${pad(surahNumber)}${pad(ayahNumber)}.mp3`;
}

// Echo sources: the EveryAyah folder for a reciter, or null when that
// reciter has no CORS-verified per-ayah source there.
function reciterEchoFolder(id) {
  const reciter = RECITERS.find((item) => item.id === id);
  return reciter && reciter.echoFolder ? reciter.echoFolder : null;
}

function currentEchoFolder() {
  return reciterEchoFolder(state.reciter);
}

function ayahEchoUrl(ayah) {
  const folder = currentEchoFolder();
  if (!folder || !state.currentSurah || !ayah) return '';
  return everyAyahUrl(folder, state.currentSurah.number, ayah.numberInSurah);
}

function echoUnavailableNote() {
  return `Echo isn't available for ${reciterName(state.reciter)} yet — playing without echo.`;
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
  return `${textEdition},${state.translationEdition},${reciterId}`;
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
    renderBookmarksList();
    if (elements.randomAyahButton) elements.randomAyahButton.disabled = false;
    loadDailyAyah();
    // A shared #surah:ayah link opens straight at that ayah. The
    // first-visit notice / mushaf picker / tour sequence is untouched
    // (it runs from init/notice dismissal, never stacked).
    openDeepLinkIfAny();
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
  closeRecitationPanel();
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
  const cacheKey = `${surahNumber}|${state.reciter}|${state.translationEdition}`;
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

    state.focusIndex = ayahToSave - 1;
    if (targetAyah) {
      requestAnimationFrame(() => highlightAyah(targetAyah, 'auto'));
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
  if (elements.surahInfo) {
    const parts = [revelationLabel(surah.revelationType), `${surah.numberOfAyahs} ayahs`];
    if (surah.englishNameTranslation) parts.push(`“${surah.englishNameTranslation}”`);
    elements.surahInfo.textContent = parts.filter(Boolean).join(' · ');
  }
  if (elements.goToAyahInput) elements.goToAyahInput.value = '';
  if (elements.goToAyahHint) elements.goToAyahHint.textContent = '';
  hideJumpSuggestions();
  updateListenEstimate();
  updateReadingProgress(1);
}

function ayahDisplayText(surah, ayah) {
  return surah.number !== 1 && surah.number !== 9 && ayah.numberInSurah === 1
    ? stripBismillah(ayah.arabic)
    : ayah.arabic;
}

// The post-render pass shared by the card list and the mushaf page
// renderer: font scale, bookmarks, range controls, playback UI, the
// last-read observer, Mic highlighting, tafsir, word data, the
// offline-download button and the page nav.
function afterRender() {
  applyFontScale();
  markBookmarkedAyah();
  populateRangeControls();
  updatePlaybackUi();
  observeAyahs();
  if (state.mic.on) {
    markMicActiveCard(false);
    highlightMicWords();
  }
  if (state.tafsirOn) loadTafsir();
  if (state.wbw.on) ensureWbwData();
  updateDownloadUi();
  updatePageNav();
  updateReadingProgress();
  updateListenEstimate();
}

function renderAyahs() {
  const surah = state.currentSurah;
  if (!surah) return;

  if (isMushafMode()) {
    renderMushafAyahs();
    return;
  }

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

    if (state.hifz.on) {
      const revealButton = document.createElement('button');
      revealButton.type = 'button';
      revealButton.className = 'ayah-action ayah-hifz-reveal';
      revealButton.textContent = '👁';
      revealButton.title = 'Reveal this ayah';
      revealButton.setAttribute('aria-label', `Reveal ayah ${ayah.numberInSurah}`);
      revealButton.addEventListener('click', (event) => {
        event.stopPropagation();
        revealHifzAyah(index);
      });
      actions.append(revealButton);
    }

    actions.append(playButton, micButton, bookmarkButton, makeCopyAyahButton(ayah), makeShareAyahButton(ayah));
    top.append(badge, actions);

    // Word / ayah clicks, in priority order (buttons keep their own
    // behavior):
    // - Hifz on: tapping a still-hidden word reveals just that word.
    // - Mic on: clicking the ayah moves the follow position to it, and
    //   clicking a word starts following from that word.
    // - Word-by-word on: tapping a word floats its gloss tip.
    article.addEventListener('click', (event) => {
      if (event.target.closest('button')) return;
      const wordSpan = event.target.closest('.word');
      let wordIndex = -1;
      if (wordSpan && article.contains(wordSpan)) {
        wordIndex = Array.from(article.querySelectorAll('.word')).indexOf(wordSpan);
      }
      if (state.hifz.on && wordIndex >= 0 && !isHifzWordRevealed(index, wordIndex)) {
        revealHifzWord(index, wordIndex);
        return;
      }
      if (state.mic.on) {
        if (wordIndex >= 0) jumpMicToAyah(index, wordIndex);
        else jumpMicToAyah(index);
        return;
      }
      if (state.wbw.on && wordIndex >= 0) {
        showWordTip(wordSpan, index, wordIndex);
      }
    });

    const displayText = ayahDisplayText(surah, ayah);
    ayah.displayText = displayText;
    ayah.micPairs = micWordPairs(displayText);

    const arabic = document.createElement('p');
    arabic.className = 'arabic-text';
    arabic.lang = 'ar';
    arabic.dir = 'rtl';
    if (needsWordSpans()) {
      arabic.classList.toggle('wbw-on', state.wbw.on);
      ayah.micPairs.forEach((pair, wordIndex) => {
        const span = document.createElement('span');
        span.className = 'word';
        span.dataset.wordIndex = String(wordIndex);
        span.textContent = pair.raw;
        arabic.append(span, document.createTextNode(' '));
      });
      const spans = arabic.querySelectorAll('.word');
      // Re-apply any mistakes already recorded for this ayah this session
      // (renderAyahs can run again mid-session, e.g. toggling tafsir).
      applyMistakeClasses(spans, index);
    } else {
      arabic.textContent = displayText;
    }

    article.append(top, arabic);

    // Hifz painting and word-by-word glosses look the word spans up on
    // the article, so they must run only AFTER the Arabic element (and
    // its spans) has been attached to it.
    if (needsWordSpans()) {
      if (state.hifz.on) applyHifzToCard(article, index);
      if (state.wbw.on) attachWbwGlosses(article, ayah, index);
    }

    if (ayah.translation) {
      const translation = document.createElement('p');
      translation.className = 'translation-text';
      const edition = currentTranslation();
      if (edition.rtl) {
        translation.classList.add('translation-rtl');
        translation.setAttribute('dir', 'rtl');
      } else {
        translation.setAttribute('dir', 'ltr');
      }
      translation.setAttribute('lang', edition.lang);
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

  afterRender();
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
  const surahNumber = state.currentSurah.number;
  const saved = getLastRead();
  if (saved && saved.surah === surahNumber && saved.ayah === ayahNumber) {
    clearLastRead();
    removeBookmarkEntry(surahNumber, ayahNumber);
  } else {
    saveLastRead(surahNumber, ayahNumber);
    addBookmarkEntry(surahNumber, ayahNumber);
    scrollToAyah(ayahNumber, 'smooth');
  }
}

/* ---------------- Bookmarks collection, notes & Supabase sync --------
   The star keeps its original last-read meaning (above) AND maintains
   a bookmarks collection (alquran_bookmarks) shown in the home
   Bookmarks view, where each entry can carry a note. Signed out,
   everything is local-only, exactly as before. Signed in, the
   collection syncs with the Supabase `bookmarks` table (see
   supabase-bookmarks.sql — the table is created by a separate
   dashboard step; until it exists, the remote calls fail quietly and
   local behavior is unaffected):
   - on sign-in, remote rows merge with local ones and local-only
     entries upload;
   - add / remove / note edits write through immediately. */

function loadLocalBookmarks() {
  try {
    const saved = JSON.parse(storageGet(BOOKMARKS_KEY));
    if (Array.isArray(saved)) {
      return saved
        .filter((entry) => entry && Number.isInteger(entry.surah) && Number.isInteger(entry.ayah))
        .map((entry) => ({
          surah: entry.surah,
          ayah: entry.ayah,
          note: typeof entry.note === 'string' ? entry.note : '',
          created_at: entry.created_at || null
        }));
    }
  } catch (error) {
    // Fall through to the seed.
  }
  // First run of the collection: seed it with the existing last-read
  // bookmark so it shows up in the Bookmarks view.
  const lastRead = getLastRead();
  return lastRead ? [{ surah: lastRead.surah, ayah: lastRead.ayah, note: '', created_at: null }] : [];
}

function persistLocalBookmarks() {
  storageSet(BOOKMARKS_KEY, JSON.stringify(state.bookmarks));
}

function findBookmark(surah, ayah) {
  return state.bookmarks.find((entry) => entry.surah === surah && entry.ayah === ayah) || null;
}

function bookmarksTable() {
  if (!authState.configured || !authState.client || !authState.user) return null;
  try {
    return authState.client.from('bookmarks');
  } catch (error) {
    return null;
  }
}

async function remoteUpsertBookmark(entry) {
  const table = bookmarksTable();
  if (!table || !authState.user) return;
  try {
    await table.upsert(
      { user_id: authState.user.id, surah: entry.surah, ayah: entry.ayah, note: entry.note || '' },
      { onConflict: 'user_id,surah,ayah' }
    );
  } catch (error) {
    // Table may not exist yet (dashboard step) — local copy is safe.
  }
}

async function remoteDeleteBookmark(surah, ayah) {
  const table = bookmarksTable();
  if (!table || !authState.user) return;
  try {
    await table.delete()
      .eq('user_id', authState.user.id)
      .eq('surah', surah)
      .eq('ayah', ayah);
  } catch (error) {
    // Local removal already happened; see remoteUpsertBookmark.
  }
}

async function remoteUpdateBookmarkNote(surah, ayah, note) {
  const table = bookmarksTable();
  if (!table || !authState.user) return;
  try {
    await table.update({ note })
      .eq('user_id', authState.user.id)
      .eq('surah', surah)
      .eq('ayah', ayah);
  } catch (error) {
    // Local note already saved; see remoteUpsertBookmark.
  }
}

function addBookmarkEntry(surah, ayah, note = '', options = {}) {
  let entry = findBookmark(surah, ayah);
  if (!entry) {
    entry = { surah, ayah, note: note || '', created_at: new Date().toISOString() };
    state.bookmarks.push(entry);
  } else if (note && !entry.note) {
    entry.note = note;
  }
  persistLocalBookmarks();
  renderBookmarksList();
  if (!options.skipRemote) remoteUpsertBookmark(entry);
  return entry;
}

function removeBookmarkEntry(surah, ayah, options = {}) {
  const before = state.bookmarks.length;
  state.bookmarks = state.bookmarks.filter((entry) => !(entry.surah === surah && entry.ayah === ayah));
  if (state.bookmarks.length === before) return;
  persistLocalBookmarks();
  renderBookmarksList();
  markBookmarkedAyah();
  if (!options.skipRemote) remoteDeleteBookmark(surah, ayah);
}

function setBookmarkNote(surah, ayah, note) {
  const entry = findBookmark(surah, ayah);
  if (!entry) return;
  entry.note = note;
  persistLocalBookmarks();
  remoteUpdateBookmarkNote(surah, ayah, note);
}

// Merge on sign-in: union of local + remote by (surah, ayah); a note
// survives from whichever side has one (remote wins a true conflict);
// local-only entries upload. Runs once per signed-in user per session.
async function syncBookmarksOnSignIn() {
  const table = bookmarksTable();
  if (!table || !authState.user) return;
  if (authState.syncedUserId === authState.user.id) return;
  authState.syncedUserId = authState.user.id;
  try {
    const { data, error } = await table.select('surah, ayah, note, created_at');
    if (error) throw error;
    const remote = Array.isArray(data) ? data : [];
    const remoteKeys = new Set(remote.map((entry) => `${entry.surah}:${entry.ayah}`));
    remote.forEach((entry) => {
      const local = findBookmark(entry.surah, entry.ayah);
      if (!local) {
        state.bookmarks.push({
          surah: entry.surah,
          ayah: entry.ayah,
          note: entry.note || '',
          created_at: entry.created_at || null
        });
      } else if (!local.note && entry.note) {
        local.note = entry.note;
      }
    });
    persistLocalBookmarks();
    renderBookmarksList();
    // Upload the local-only entries (first sign-in migration).
    for (const entry of state.bookmarks) {
      if (!remoteKeys.has(`${entry.surah}:${entry.ayah}`)) {
        // eslint-disable-next-line no-await-in-loop
        await remoteUpsertBookmark(entry);
      }
    }
  } catch (error) {
    // Table missing or offline: local bookmarks keep working; the
    // merge simply happens on a later sign-in.
    authState.syncedUserId = null;
  }
}

function renderBookmarksList() {
  if (!elements.bookmarksSection || !elements.bookmarksList) return;
  const entries = state.bookmarks.slice().sort((a, b) => a.surah - b.surah || a.ayah - b.ayah);
  elements.bookmarksSection.hidden = entries.length === 0;
  if (elements.exportBookmarksButton) elements.exportBookmarksButton.disabled = entries.length === 0;
  elements.bookmarksSyncNote.textContent = authState.user
    ? 'Bookmarks sync to your account.'
    : 'Bookmarks are saved on this device. Sign in to sync them to your account.';
  elements.bookmarksList.replaceChildren();
  entries.forEach((entry) => {
    const surah = state.surahs.find((item) => item.number === entry.surah);
    const row = document.createElement('div');
    row.className = 'bookmark-row';

    const jump = document.createElement('button');
    jump.type = 'button';
    jump.className = 'bookmark-jump';
    jump.textContent = surah
      ? `Surah ${entry.surah} · ${surah.englishName} — Ayah ${entry.ayah}`
      : `Surah ${entry.surah} — Ayah ${entry.ayah}`;
    jump.addEventListener('click', () => openSurah(entry.surah, entry.ayah));

    const noteInput = document.createElement('input');
    noteInput.type = 'text';
    noteInput.className = 'bookmark-note-input';
    noteInput.placeholder = 'Add a note…';
    noteInput.value = entry.note || '';
    noteInput.setAttribute('aria-label', `Note for Surah ${entry.surah}, Ayah ${entry.ayah}`);

    const saveNote = document.createElement('button');
    saveNote.type = 'button';
    saveNote.className = 'button button-quiet bookmark-note-save';
    saveNote.textContent = 'Save note';
    saveNote.addEventListener('click', () => setBookmarkNote(entry.surah, entry.ayah, noteInput.value.trim()));

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'button button-quiet bookmark-remove';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove bookmark for Surah ${entry.surah}, Ayah ${entry.ayah}`);
    remove.addEventListener('click', () => removeBookmarkEntry(entry.surah, entry.ayah));

    row.append(jump, noteInput, saveNote, remove);
    elements.bookmarksList.append(row);
  });
}

/* ---------------- Quick features: copy/share ayah, deep links,
   go-to-ayah, keyboard shortcuts, hijri date, random ayah,
   bookmarks export ---------------- */

function ayahReference(surah, ayahNumber) {
  return `Surah ${surah.englishName} ${surah.number}:${ayahNumber}`;
}

function ayahShareText(surah, ayah) {
  const lines = [ayahDisplayText(surah, ayah)];
  if (ayah.translation) lines.push(ayah.translation);
  lines.push(`— ${ayahReference(surah, ayah.numberInSurah)}`);
  return lines.join('\n');
}

function ayahDeepLink(surahNumber, ayahNumber) {
  return `${window.location.origin}${window.location.pathname}#${surahNumber}:${ayahNumber}`;
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      // Fall through to the legacy path (permission denied, etc.).
    }
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch (error) {
    return false;
  }
}

function flashAyahButton(button, label) {
  if (!button.dataset.label) button.dataset.label = button.textContent;
  button.textContent = label;
  button.classList.add('copied');
  window.clearTimeout(button._flashTimer);
  button._flashTimer = window.setTimeout(() => {
    button.textContent = button.dataset.label;
    button.classList.remove('copied');
  }, 1800);
}

function makeCopyAyahButton(ayah) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ayah-action ayah-copy-button';
  button.dataset.ayah = String(ayah.numberInSurah);
  button.textContent = '⧉';
  button.title = 'Copy ayah';
  button.setAttribute('aria-label', `Copy ayah ${ayah.numberInSurah}`);
  button.addEventListener('click', async (event) => {
    event.stopPropagation();
    if (!state.currentSurah) return;
    const ok = await copyTextToClipboard(ayahShareText(state.currentSurah, ayah));
    flashAyahButton(button, ok ? 'Copied ✓' : 'Copy failed');
  });
  return button;
}

function makeShareAyahButton(ayah) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ayah-action ayah-share-button';
  button.dataset.ayah = String(ayah.numberInSurah);
  button.textContent = '↗';
  button.title = 'Share ayah';
  button.setAttribute('aria-label', `Share ayah ${ayah.numberInSurah}`);
  button.addEventListener('click', async (event) => {
    event.stopPropagation();
    if (!state.currentSurah) return;
    const surah = state.currentSurah;
    const url = ayahDeepLink(surah.number, ayah.numberInSurah);
    const text = ayahShareText(surah, ayah);
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: ayahReference(surah, ayah.numberInSurah), text, url });
        return;
      } catch (error) {
        if (error && error.name === 'AbortError') return; // user cancelled
        // Any other share failure falls back to copying the link.
      }
    }
    const ok = await copyTextToClipboard(url);
    flashAyahButton(button, ok ? 'Link copied ✓' : 'Copy failed');
  });
  return button;
}

// Scroll to an ayah (flipping the mushaf page when needed) and flash
// a brief highlight on it.
function highlightAyah(ayahNumber, behavior = 'smooth') {
  state.focusIndex = ayahNumber - 1;
  updateReadingProgress(ayahNumber);
  scrollToAyah(ayahNumber, behavior);
  const targets = document.querySelectorAll(
    `.ayah-card[data-ayah="${ayahNumber}"], .ayah-run[data-ayah="${ayahNumber}"]`
  );
  targets.forEach((target) => target.classList.add('ayah-flash'));
  window.setTimeout(() => {
    targets.forEach((target) => target.classList.remove('ayah-flash'));
  }, 2400);
}

function parseAyahHash(hash) {
  const match = String(hash || '').match(/^#(\d{1,3}):(\d{1,3})$/);
  if (!match) return null;
  return { surah: Number(match[1]), ayah: Number(match[2]) };
}

function openDeepLinkIfAny() {
  const target = parseAyahHash(window.location.hash);
  if (!target || !state.surahs.length) return false;
  const surah = state.surahs.find((item) => item.number === target.surah);
  if (!surah || target.ayah < 1 || target.ayah > surah.numberOfAyahs) return false;
  openSurah(target.surah, target.ayah);
  return true;
}


/* ---- Quick features: progress, estimate, juz, page jump, loop,
   sleep timer, paper theme ---- */

function currentAyahNumber() {
  if (!state.currentSurah) return 1;
  if (state.playingIndex >= 0 && state.ayahs[state.playingIndex]) {
    return state.ayahs[state.playingIndex].numberInSurah;
  }
  if (state.focusIndex >= 0 && state.ayahs[state.focusIndex]) {
    return state.ayahs[state.focusIndex].numberInSurah;
  }
  const saved = getLastRead();
  if (saved && saved.surah === state.currentSurah.number) return saved.ayah;
  return 1;
}

function updateReadingProgress(ayahNumber) {
  if (!elements.readingProgressFill || !state.currentSurah) return;
  const total = state.currentSurah.numberOfAyahs || 1;
  const current = Math.min(total, Math.max(1, ayahNumber || currentAyahNumber()));
  const pct = Math.round((current / total) * 100);
  elements.readingProgressFill.style.width = `${pct}%`;
  if (elements.readingProgressLabel) {
    elements.readingProgressLabel.textContent = `Ayah ${current} of ${total} · ${pct}%`;
  }
}

function updateListenEstimate() {
  if (!elements.listenEstimate || !state.currentSurah) return;
  let seconds;
  if (state.ayahs.length) {
    // ~2.2 Arabic words per second at 1x for a typical murattal pace.
    const words = state.ayahs.reduce(
      (sum, ayah) => sum + String(ayah.arabic || '').split(/\s+/).filter(Boolean).length, 0);
    seconds = words / 2.2;
  } else {
    seconds = state.currentSurah.numberOfAyahs * 12;
  }
  seconds /= state.speed;
  let label;
  if (seconds < 90) label = `≈ ${Math.max(5, Math.round(seconds / 5) * 5)} sec`;
  else if (seconds < 3600) label = `≈ ${Math.round(seconds / 60)} min`;
  else label = `≈ ${Math.floor(seconds / 3600)} h ${Math.round((seconds % 3600) / 60)} min`;
  elements.listenEstimate.textContent = `🎧 ${label} to listen at ${state.speed}x (estimate)`;
}

function handleJuzChange() {
  const value = Number(elements.juzSelect.value);
  elements.juzSelect.value = '';
  const start = JUZ_STARTS[value - 1];
  if (start) openSurah(start[0], start[1]);
}

async function handlePageJump(event) {
  event.preventDefault();
  if (!isPageMode()) return;
  const groups = pageGroups();
  const max = state.mushaf === 'indopak' ? INDOPAK_DISPLAY_TOTAL : 604;
  const raw = Number(elements.pageJumpInput.value);
  if (!Number.isFinite(raw)) {
    elements.pageJumpHint.textContent = `Enter 1–${max}`;
    return;
  }
  const page = Math.min(max, Math.max(1, Math.round(raw)));
  elements.pageJumpInput.value = String(page);
  elements.pageJumpHint.textContent = '';
  if (state.mushaf === 'indopak') {
    // Equranschool numbering: display page N is Hafizi page N-1
    // (page 1 is the title page, so it lands on Al-Fatiha).
    const hafiziPage = Math.max(1, page - 1);
    const localIndex = groups.findIndex((group) => group.page === hafiziPage);
    if (localIndex >= 0) {
      goToPage(localIndex);
      return;
    }
    const start = HAFIZI_STARTS[hafiziPage - 1];
    if (start) openSurah(start.surah, start.ayah);
    return;
  }
  const localIndex = groups.findIndex((group) => group.page === page);
  if (localIndex >= 0) {
    goToPage(localIndex);
    return;
  }
  // Page is in another surah: ask Quran.com which ayah starts it.
  elements.pageJumpHint.textContent = 'Finding page…';
  try {
    const response = await fetch(`${QURAN_API_BASE}/verses/by_page/${page}?per_page=1`);
    if (!response.ok) throw new Error('page lookup failed');
    const payload = await response.json();
    const key = payload && payload.verses && payload.verses[0] && payload.verses[0].verse_key;
    const match = String(key || '').match(/^(\d+):(\d+)$/);
    if (!match) throw new Error('page lookup failed');
    elements.pageJumpHint.textContent = '';
    openSurah(Number(match[1]), Number(match[2]));
  } catch (error) {
    elements.pageJumpHint.textContent = 'Could not find that page — check your connection.';
  }
}

function setSleepStatus(text) {
  if (elements.sleepStatus) elements.sleepStatus.textContent = text;
}

function clearSleepTimer() {
  if (state.sleepTimerId) window.clearTimeout(state.sleepTimerId);
  if (state.sleepTickId) window.clearInterval(state.sleepTickId);
  state.sleepTimerId = null;
  state.sleepTickId = null;
  state.sleepEndsAt = 0;
}

function fireSleepTimer() {
  clearSleepTimer();
  const player = activePlayer();
  if (player && !player.paused) player.pause();
  setSleepStatus('🌙 Sleep timer — paused');
  updatePlaybackUi();
}

function armSleepTimer() {
  clearSleepTimer();
  const minutes = Number(state.sleepChoice);
  if (!Number.isFinite(minutes) || minutes <= 0) {
    setSleepStatus(state.sleepChoice === 'surah' ? '🌙 Sleep at end of surah' : '');
    return;
  }
  state.sleepEndsAt = Date.now() + minutes * 60000;
  const tick = () => {
    const left = Math.max(0, state.sleepEndsAt - Date.now());
    const m = Math.floor(left / 60000);
    const s = Math.floor((left % 60000) / 1000);
    setSleepStatus(`🌙 Sleep in ${m}:${String(s).padStart(2, '0')}`);
  };
  tick();
  state.sleepTickId = window.setInterval(tick, 1000);
  state.sleepTimerId = window.setTimeout(fireSleepTimer, minutes * 60000);
}

function handleSleepChange() {
  const value = elements.sleepSelect.value;
  state.sleepChoice = SLEEP_OPTIONS.includes(value) ? value : 'off';
  storageSet(SLEEP_KEY, state.sleepChoice);
  armSleepTimer();
}

function handleLoopChange() {
  state.loopSurah = elements.loopToggle.checked;
  storageSet(LOOP_KEY, String(state.loopSurah));
}

function applyTheme() {
  const paper = state.theme === 'paper';
  document.body.classList.toggle('theme-paper', paper);
  if (elements.themeToggle) {
    elements.themeToggle.textContent = paper ? '🌙 Dark' : '📜 Paper';
    elements.themeToggle.setAttribute('aria-pressed', String(paper));
  }
}

function handleThemeToggle() {
  state.theme = state.theme === 'paper' ? 'dark' : 'paper';
  storageSet(THEME_KEY, state.theme);
  applyTheme();
}

/* ---- Type-to-jump: choose ayat by typing instead of dropdowns.
   Accepts "9:118", "9 118", "118" (ayah in current surah when the
   number can't be a surah), "36" (surah), "ayah 5", and surah names
   with or without an ayah ("Taubah 118", "Al-Kahf"). ---- */
const SURAH_ALIASES = {
  1: ['fatiha', 'fateha', 'opening'], 2: ['baqarah', 'bakara', 'cow'],
  3: ['imran', 'aal e imran'], 4: ['nisa', 'women'], 5: ['maidah', 'maida', 'table'],
  6: ['anam', 'cattle'], 7: ['araf'], 8: ['anfal'], 9: ['taubah', 'tawbah', 'tawba', 'toba'],
  10: ['yunus', 'jonah'], 11: ['hud'], 12: ['yusuf', 'yousuf', 'joseph'],
  13: ['rad', 'thunder'], 14: ['ibrahim', 'abraham'], 15: ['hijr'],
  16: ['nahl', 'bee'], 17: ['isra', 'bani israil'], 18: ['kahf', 'kahaf', 'cave'],
  19: ['maryam', 'mariam', 'mary'], 20: ['taha', 'ta ha'], 21: ['anbiya', 'prophets'],
  22: ['hajj'], 23: ['muminun', 'believers'], 24: ['nur', 'noor', 'light'],
  25: ['furqan'], 26: ['shuara', 'poets'], 27: ['naml', 'ant'],
  28: ['qasas', 'stories'], 29: ['ankabut', 'spider'], 30: ['rum', 'rome'],
  31: ['luqman'], 32: ['sajdah', 'sajda'], 33: ['ahzab'], 34: ['saba'],
  35: ['fatir'], 36: ['yaseen', 'yasin', 'ya sin'], 37: ['saffat'],
  38: ['sad'], 39: ['zumar'], 40: ['ghafir', 'mumin'], 41: ['fussilat'],
  42: ['shura'], 43: ['zukhruf'], 44: ['dukhan', 'smoke'], 45: ['jathiyah'],
  46: ['ahqaf'], 47: ['muhammad'], 48: ['fath', 'victory'], 49: ['hujurat'],
  50: ['qaf'], 51: ['dhariyat', 'zariyat'], 52: ['tur', 'mount'], 53: ['najm', 'star'],
  54: ['qamar', 'moon'], 55: ['rahman', 'rehman'], 56: ['waqiah', 'waqia'],
  57: ['hadid', 'iron'], 58: ['mujadila'], 59: ['hashr'], 60: ['mumtahanah'],
  61: ['saff'], 62: ['jumuah', 'jumma', 'friday'], 63: ['munafiqun'],
  64: ['taghabun'], 65: ['talaq', 'divorce'], 66: ['tahrim'], 67: ['mulk'],
  68: ['qalam', 'pen'], 69: ['haqqah'], 70: ['maarij'], 71: ['nuh', 'noah'],
  72: ['jinn'], 73: ['muzzammil'], 74: ['muddaththir'], 75: ['qiyamah', 'qiyama'],
  76: ['insan', 'dahr'], 77: ['mursalat'], 78: ['naba'], 79: ['naziat'],
  80: ['abasa'], 81: ['takwir'], 82: ['infitar'], 83: ['mutaffifin'],
  84: ['inshiqaq'], 85: ['buruj'], 86: ['tariq'], 87: ['ala'],
  88: ['ghashiyah'], 89: ['fajr', 'dawn'], 90: ['balad', 'city'],
  91: ['shams', 'sun'], 92: ['layl', 'lail', 'night'], 93: ['duha'],
  94: ['sharh', 'inshirah'], 95: ['tin', 'fig'], 96: ['alaq', 'iqra'],
  97: ['qadr'], 98: ['bayyinah'], 99: ['zalzalah', 'zilzal'],
  100: ['adiyat'], 101: ['qariah'], 102: ['takathur'], 103: ['asr'],
  104: ['humazah'], 105: ['fil', 'feel', 'elephant'], 106: ['quraish', 'quraysh'],
  107: ['maun'], 108: ['kausar', 'kawthar', 'kauthar'], 109: ['kafirun'],
  110: ['nasr', 'help'], 111: ['masad', 'lahab'], 112: ['ikhlas'],
  113: ['falaq'], 114: ['nas', 'naas']
};

function normalizeJumpName(value) {
  let text = String(value || '').toLowerCase()
    .replace(/[’'`ʿʼ]/g, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b(surah|sura|the)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  // Drop a leading article: Al-Kahf / At-Taubah / Ar-Rahman -> kahf…
  text = text.replace(/^(al|at|as|ar|an|ash|az|ad|adh|ath)\s+/, '');
  return text.replace(/\s+/g, '')
    .replace(/au/g, 'aw')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/ou/g, 'u')
    .replace(/ph/g, 'f')
    .replace(/(.)\1+/g, '$1')
    .replace(/h$/, '');
}

function jumpNameSkeleton(normalized) {
  return normalized.replace(/[aeiou]/g, '');
}

function surahJumpNames(surah) {
  const names = [surah.englishName, surah.englishNameTranslation]
    .concat(SURAH_ALIASES[surah.number] || []);
  return names.filter(Boolean).map(normalizeJumpName);
}

function matchSurahByName(namePart) {
  const query = normalizeJumpName(namePart);
  if (!query) return null;
  let prefixMatch = null;
  let prefixCount = 0;
  for (const surah of state.surahs) {
    const names = surahJumpNames(surah);
    if (names.includes(query)) return surah;
    if (query.length >= 3 && names.some((name) => name.startsWith(query))) {
      prefixMatch = surah;
      prefixCount += 1;
    }
  }
  if (prefixCount === 1) return prefixMatch;
  // Vowel-less skeleton catches Kahaf/Kahf style spellings.
  const skeleton = jumpNameSkeleton(query);
  const skeletonMatches = state.surahs.filter((surah) =>
    surahJumpNames(surah).some((name) => jumpNameSkeleton(name) === skeleton));
  return skeletonMatches.length === 1 ? skeletonMatches[0] : null;
}

function jumpTargetError(message) {
  return { error: message };
}

function makeJumpTarget(surah, ayah) {
  if (!surah) return jumpTargetError('Surah must be 1–114');
  if (ayah == null) return { surah: surah.number, ayah: null };
  if (!Number.isInteger(ayah) || ayah < 1 || ayah > surah.numberOfAyahs) {
    return jumpTargetError(`Surah ${surah.englishName} has ${surah.numberOfAyahs} ayahs`);
  }
  return { surah: surah.number, ayah };
}

function parseJumpQuery(raw) {
  const query = String(raw || '').trim().replace(/\s+/g, ' ');
  if (!query) return null;
  if (!state.surahs.length) return jumpTargetError('Surahs are still loading — try again in a moment.');
  let match;
  // "9:118", "9.118", "9/118", "9 118"
  if ((match = query.match(/^(\d{1,3})\s*[:.\/]\s*(\d{1,3})$/))
    || (match = query.match(/^(\d{1,3})\s+(\d{1,3})$/))) {
    const surah = state.surahs.find((item) => item.number === Number(match[1]));
    return makeJumpTarget(surah, Number(match[2]));
  }
  // "ayah 5" — ayah in the current surah
  if ((match = query.match(/^ayah?\s*(\d{1,3})$/i))) {
    if (!state.currentSurah) return jumpTargetError('Open a surah first, or type like 9:118');
    return makeJumpTarget(state.currentSurah, Number(match[1]));
  }
  // "surah 36"
  if ((match = query.match(/^surah\s+(\d{1,3})$/i))) {
    return makeJumpTarget(state.surahs.find((item) => item.number === Number(match[1])), null);
  }
  // Single number: 1–114 is a surah, above that an ayah here.
  if ((match = query.match(/^(\d{1,3})$/))) {
    const value = Number(match[1]);
    if (value >= 1 && value <= 114) {
      return makeJumpTarget(state.surahs.find((item) => item.number === value), null);
    }
    if (!state.currentSurah) return jumpTargetError('Open a surah first, or type like 9:118');
    return makeJumpTarget(state.currentSurah, value);
  }
  // "Taubah 118" / "Yaseen 1"
  if ((match = query.match(/^(.+?)[\s:.-]+(\d{1,3})$/))) {
    const surah = matchSurahByName(match[1]);
    if (surah) return makeJumpTarget(surah, Number(match[2]));
  }
  // Name alone: "Al-Kahf"
  const surah = matchSurahByName(query);
  if (surah) return makeJumpTarget(surah, null);
  return jumpTargetError(`No surah matches “${query}” — try 9:118 or Taubah 118`);
}

function buildJumpSuggestions(raw) {
  const query = String(raw || '').trim().replace(/\s+/g, ' ');
  if (!query || !state.surahs.length) return [];
  const single = query.match(/^(\d{1,3})$/);
  if (single) {
    const value = Number(single[1]);
    const items = [];
    if (value >= 1 && value <= 114) {
      items.push({ surah: value, ayah: null });
      if (state.currentSurah && value <= state.currentSurah.numberOfAyahs) {
        items.push({ surah: state.currentSurah.number, ayah: value, currentAyah: true });
      }
    } else if (state.currentSurah && value <= state.currentSurah.numberOfAyahs) {
      items.push({ surah: state.currentSurah.number, ayah: value, currentAyah: true });
    }
    return items;
  }
  const parsed = parseJumpQuery(query);
  if (parsed && !parsed.error && /\d/.test(query)) return [parsed];
  if (parsed && parsed.error && /\d/.test(query)) return [];
  // Partial name: rank exact, then prefix, then contains, then skeleton.
  const needle = normalizeJumpName(query.replace(/[\s:.-]+\d{1,3}$/, ''));
  if (!needle || !/[a-z]/.test(needle)) return [];
  const scored = [];
  for (const surah of state.surahs) {
    const names = surahJumpNames(surah);
    let score = -1;
    if (names.includes(needle)) score = 0;
    else if (names.some((name) => name.startsWith(needle))) score = 1;
    else if (names.some((name) => name.includes(needle))) score = 2;
    else if (names.some((name) => jumpNameSkeleton(name).startsWith(jumpNameSkeleton(needle)))) score = 3;
    if (score >= 0) scored.push({ surah: surah.number, ayah: null, score });
  }
  scored.sort((a, b) => a.score - b.score || a.surah - b.surah);
  return scored.slice(0, 8);
}

let jumpSuggestionItems = [];
let jumpActiveIndex = -1;

function hideJumpSuggestions() {
  jumpSuggestionItems = [];
  jumpActiveIndex = -1;
  if (elements.jumpSuggestions) {
    elements.jumpSuggestions.hidden = true;
    elements.jumpSuggestions.replaceChildren();
  }
  if (elements.goToAyahInput) elements.goToAyahInput.setAttribute('aria-expanded', 'false');
}

function renderJumpSuggestions() {
  if (!elements.jumpSuggestions || !elements.goToAyahInput) return;
  jumpSuggestionItems = buildJumpSuggestions(elements.goToAyahInput.value);
  jumpActiveIndex = jumpSuggestionItems.length ? 0 : -1;
  elements.jumpSuggestions.replaceChildren();
  jumpSuggestionItems.forEach((item, index) => {
    const surah = state.surahs.find((entry) => entry.number === item.surah);
    if (!surah) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'jump-suggestion' + (index === jumpActiveIndex ? ' active' : '');
    button.id = `jumpSuggestion-${index}`;
    button.setAttribute('role', 'option');
    button.setAttribute('aria-selected', String(index === jumpActiveIndex));
    button.dataset.surah = String(item.surah);
    if (item.ayah) button.dataset.ayah = String(item.ayah);
    const main = document.createElement('span');
    main.className = 'jump-suggestion-main';
    main.textContent = item.currentAyah
      ? `Ayah ${item.ayah} in ${surah.englishName}`
      : `${surah.number}. ${surah.englishName}${item.ayah ? ` : ${item.ayah}` : ''}`;
    const meta = document.createElement('span');
    meta.className = 'jump-suggestion-meta';
    meta.textContent = `${surah.name} · ${surah.numberOfAyahs} ayahs`;
    button.append(main, meta);
    button.addEventListener('mousedown', (event) => event.preventDefault());
    button.addEventListener('click', () => jumpToTarget(item));
    elements.jumpSuggestions.append(button);
  });
  const show = jumpSuggestionItems.length > 0;
  elements.jumpSuggestions.hidden = !show;
  elements.goToAyahInput.setAttribute('aria-expanded', String(show));
}

function setJumpActive(index) {
  if (!jumpSuggestionItems.length) return;
  jumpActiveIndex = (index + jumpSuggestionItems.length) % jumpSuggestionItems.length;
  elements.jumpSuggestions.querySelectorAll('.jump-suggestion').forEach((el, i) => {
    el.classList.toggle('active', i === jumpActiveIndex);
    el.setAttribute('aria-selected', String(i === jumpActiveIndex));
  });
  elements.goToAyahInput.setAttribute('aria-activedescendant', `jumpSuggestion-${jumpActiveIndex}`);
}

function jumpToTarget(target) {
  if (!target || target.error) return;
  hideJumpSuggestions();
  if (elements.goToAyahInput) elements.goToAyahInput.value = '';
  if (elements.goToAyahHint) elements.goToAyahHint.textContent = '';
  if (state.currentSurah && state.currentSurah.number === target.surah && state.ayahs.length) {
    highlightAyah(target.ayah || 1);
    updateReadingProgress(target.ayah || 1);
    return;
  }
  openSurah(target.surah, target.ayah || null);
}

function handleGoToAyah(event) {
  event.preventDefault();
  const suggestionsOpen = elements.jumpSuggestions && !elements.jumpSuggestions.hidden;
  if (suggestionsOpen && jumpActiveIndex >= 0 && jumpSuggestionItems[jumpActiveIndex]) {
    jumpToTarget(jumpSuggestionItems[jumpActiveIndex]);
    return;
  }
  const target = parseJumpQuery(elements.goToAyahInput.value);
  if (!target || target.error) {
    elements.goToAyahHint.textContent = target && target.error
      ? target.error
      : 'Type like 9:118 or Taubah 118';
    elements.goToAyahForm.classList.remove('shake');
    // Restart the shake animation even on repeated invalid submits.
    void elements.goToAyahForm.offsetWidth;
    elements.goToAyahForm.classList.add('shake');
    elements.goToAyahInput.focus();
    elements.goToAyahInput.select();
    return;
  }
  jumpToTarget(target);
}

function handleJumpInput() {
  if (elements.goToAyahHint) elements.goToAyahHint.textContent = '';
  renderJumpSuggestions();
}

function handleJumpKeydown(event) {
  if (event.key === 'Escape') {
    hideJumpSuggestions();
    return;
  }
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  if (!jumpSuggestionItems.length) renderJumpSuggestions();
  if (!jumpSuggestionItems.length) return;
  event.preventDefault();
  setJumpActive(jumpActiveIndex + (event.key === 'ArrowDown' ? 1 : -1));
}

function keyboardAyahIndex() {
  if (state.playingIndex >= 0) return state.playingIndex;
  if (state.focusIndex >= 0 && state.focusIndex < state.ayahs.length) return state.focusIndex;
  return 0;
}

function anyOverlayOpen() {
  return [elements.noticeOverlay, elements.mushafOverlay, elements.accountOverlay,
    elements.tourOverlay, elements.tourPrompt]
    .some((el) => el && !el.hidden)
    || (typeof recitationPanelState !== 'undefined' && recitationPanelState.open)
    || (typeof tourState !== 'undefined' && tourState.active);
}

function handleReaderKeys(event) {
  if (![' ', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  if (!state.currentSurah || !state.ayahs.length || elements.readerView.hidden) return;
  const target = event.target;
  if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
    || target instanceof HTMLSelectElement
    || (target instanceof HTMLElement && target.isContentEditable)) return;
  if (anyOverlayOpen()) return;
  // Space on a focused button/link keeps its native activation.
  if (event.key === ' ' && target instanceof Element && target.closest('button, a')) return;

  event.preventDefault();
  if (event.key === ' ') {
    if (state.queuePos >= 0) togglePauseResume();
    else if (isSurahFileMode()) togglePlayAll();
    else toggleAyahPlayback(keyboardAyahIndex());
    return;
  }
  // RTL reading flow: ← moves forward to the next ayah, → back.
  const step = event.key === 'ArrowLeft' ? 1 : -1;
  const nextIndex = Math.min(state.ayahs.length - 1, Math.max(0, keyboardAyahIndex() + step));
  state.focusIndex = nextIndex;
  highlightAyah(state.ayahs[nextIndex].numberInSurah);
  if (state.queuePos >= 0 && !isSurahFileMode()) {
    startQueuedPlayback('single', nextIndex);
  }
}

function formatHijriDate(date = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric', month: 'long', year: 'numeric'
    }).formatToParts(date);
    const get = (type) => {
      const part = parts.find((item) => item.type === type);
      return part ? part.value : '';
    };
    const day = get('day');
    const month = get('month');
    const year = get('year');
    if (!day || !month || !year) return '';
    return `${day} ${month} ${year} AH`;
  } catch (error) {
    return '';
  }
}

function renderHijriDate() {
  if (!elements.hijriDate) return;
  const text = formatHijriDate();
  elements.hijriDate.textContent = text;
  elements.hijriDate.hidden = !text;
}

// Uniform over every ayah in the Quran (weighted by surah length),
// so long surahs appear proportionally more often.
function pickRandomAyah(random = Math.random) {
  if (!state.surahs.length) return null;
  const total = state.surahs.reduce((sum, surah) => sum + surah.numberOfAyahs, 0);
  let ticket = Math.floor(random() * total);
  for (const surah of state.surahs) {
    if (ticket < surah.numberOfAyahs) return { surah: surah.number, ayah: ticket + 1 };
    ticket -= surah.numberOfAyahs;
  }
  const last = state.surahs[state.surahs.length - 1];
  return { surah: last.number, ayah: last.numberOfAyahs };
}

function openRandomAyah() {
  const pick = pickRandomAyah();
  if (pick) openSurah(pick.surah, pick.ayah);
}

function bookmarkArabicSnippet(entry) {
  // Arabic text is only included when that surah is already loaded
  // this session — export never triggers a fetch.
  for (const [key, result] of state.surahCache.entries()) {
    if (Number(String(key).split('|')[0]) !== entry.surah) continue;
    const ayah = (result.ayahs || []).find((item) => item.numberInSurah === entry.ayah);
    if (ayah) {
      const surah = state.surahs.find((item) => item.number === entry.surah);
      return surah ? ayahDisplayText(surah, ayah) : ayah.arabic;
    }
  }
  return '';
}

function buildBookmarksExportText() {
  const entries = state.bookmarks.slice().sort((a, b) => a.surah - b.surah || a.ayah - b.ayah);
  const lines = ['Al-Quran Al Ghani — my bookmarked ayahs', ''];
  entries.forEach((entry) => {
    const surah = state.surahs.find((item) => item.number === entry.surah);
    lines.push(surah ? ayahReference(surah, entry.ayah) : `Surah ${entry.surah}:${entry.ayah}`);
    const arabic = bookmarkArabicSnippet(entry);
    if (arabic) lines.push(arabic);
    if (entry.note) lines.push(`Note: ${entry.note}`);
    lines.push(ayahDeepLink(entry.surah, entry.ayah));
    lines.push('');
  });
  return lines.join('\n');
}

function downloadBookmarks() {
  if (!state.bookmarks.length) return;
  const text = buildBookmarksExportText();
  const filename = 'al-quran-al-ghani-bookmarks.txt';
  let url = '';
  try {
    url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  } catch (error) {
    url = `data:text/plain;charset=utf-8,${encodeURIComponent(text)}`;
  }
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  if (url.startsWith('blob:')) window.setTimeout(() => URL.revokeObjectURL(url), 1000);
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
      updateReadingProgress(ayahNumber);
      const saved = getLastRead();
      if (!saved || saved.surah !== state.currentSurah.number || saved.ayah !== ayahNumber) {
        saveLastRead(state.currentSurah.number, ayahNumber);
      }
    }
  }, { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 });

  document.querySelectorAll('.ayah-card, .ayah-run').forEach((card) => state.ayahObserver.observe(card));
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
  elements.readerView.style.setProperty('--arabic-size', `${(2.21 * state.fontScale).toFixed(2)}rem`);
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

// The two 15-line mushaf modes: Uthmani renders the real Madani pages
// (per-word line data from the Quran.com API); Indo-Pak renders the
// Hafizi print's exact pages (embedded boundaries, equranschool
// numbering) in the Indo-Pak script. Both are paged: one page at a
// time, positioned by state.pageIndex into pageGroups().
function isMushafMode() {
  return state.mushaf === 'uthmani15' || state.mushaf === 'indopak';
}

function isPageMode() {
  return isMushafMode();
}

/* --- Indo-Pak Hafizi page boundaries ---
   The first ayah of every page of the 15-line Hafizi print (610
   text pages; page 1 is Al-Fatiha, page 610 ends at 114:6), as
   "surah:ayah" starts. Displayed with equranschool numbering
   (Hafizi page + 1 = 611 pages counting the title page), so
   9:118-122 reads "Page 207 of 611" exactly as on equranschool.
   Boundaries checked against the published Hafizi page index
   (AmalKit's 15-line Quran para tables, rebuilt from the Imdadia
   print; see SOURCES.md) and validated for contiguity: every page
   starts where the previous ended, each page ending at an ayah. */
const HAFIZI_PAGE_STARTS =
    '1:1,2:1,2:5,2:16,2:24,2:30,2:38,2:49,2:58,2:62,2:70,2:77,2:84,2:89,2:94,2:102,2:106,2:113,2:120,'
  + '2:127,2:135,2:142,2:147,2:157,2:165,2:173,2:178,2:185,2:188,2:194,2:198,2:204,2:212,2:216,2:220,'
  + '2:225,2:230,2:233,2:236,2:243,2:248,2:253,2:257,2:260,2:265,2:270,2:275,2:282,2:283,3:1,3:9,'
  + '3:16,3:23,3:30,3:38,3:46,3:54,3:63,3:71,3:78,3:84,3:92,3:101,3:109,3:116,3:122,3:133,3:141,'
  + '3:148,3:154,3:158,3:166,3:174,3:181,3:187,3:194,4:1,4:6,4:11,4:13,4:19,4:24,4:29,4:35,4:42,4:47,'
  + '4:55,4:61,4:69,4:76,4:81,4:88,4:92,4:96,4:102,4:106,4:114,4:122,4:128,4:135,4:141,4:148,4:155,'
  + '4:163,4:171,4:176,5:3,5:6,5:10,5:14,5:18,5:24,5:32,5:37,5:42,5:46,5:51,5:57,5:64,5:69,5:76,5:83,'
  + '5:90,5:96,5:104,5:109,5:114,6:1,6:9,6:19,6:27,6:35,6:44,6:52,6:59,6:68,6:73,6:82,6:91,6:95,'
  + '6:102,6:111,6:119,6:125,6:131,6:138,6:143,6:147,6:152,6:158,7:1,7:12,7:23,7:31,7:38,7:44,7:52,'
  + '7:58,7:68,7:74,7:82,7:88,7:96,7:105,7:122,7:131,7:138,7:144,7:150,7:156,7:160,7:164,7:171,7:179,'
  + '7:188,7:196,8:1,8:9,8:17,8:26,8:34,8:41,8:46,8:53,8:62,8:70,9:1,9:7,9:14,9:21,9:27,9:32,9:37,'
  + '9:42,9:48,9:55,9:62,9:69,9:73,9:80,9:87,9:94,9:100,9:107,9:112,9:118,9:123,10:1,10:7,10:15,'
  + '10:21,10:26,10:34,10:42,10:53,10:62,10:71,10:79,10:89,10:98,10:107,11:6,11:13,11:20,11:29,11:38,'
  + '11:46,11:54,11:63,11:73,11:82,11:89,11:98,11:109,11:118,12:5,12:15,12:23,12:31,12:38,12:44,'
  + '12:53,12:64,12:70,12:79,12:87,12:96,12:103,13:1,13:6,13:14,13:18,13:27,13:34,13:42,14:6,14:11,'
  + '14:21,14:27,14:36,14:44,15:2,15:19,15:34,15:53,15:73,15:91,16:7,16:15,16:27,16:35,16:43,16:55,'
  + '16:65,16:73,16:80,16:88,16:94,16:103,16:112,16:119,17:1,17:8,17:18,17:30,17:41,17:52,17:61,'
  + '17:70,17:81,17:93,17:101,18:1,18:12,18:19,18:23,18:30,18:39,18:48,18:55,18:63,18:75,18:84,18:97,'
  + '18:110,19:12,19:26,19:39,19:52,19:64,19:76,19:96,20:13,20:39,20:52,20:66,20:77,20:87,20:98,'
  + '20:114,20:127,21:1,21:12,21:25,21:36,21:46,21:58,21:73,21:82,21:91,21:103,22:2,22:7,22:16,22:24,'
  + '22:31,22:38,22:47,22:56,22:65,22:73,23:1,23:18,23:28,23:43,23:59,23:75,23:90,23:105,24:1,24:8,'
  + '24:19,24:27,24:32,24:37,24:44,24:54,24:59,24:62,25:3,25:12,25:21,25:33,25:45,25:58,25:69,26:5,'
  + '26:24,26:44,26:65,26:91,26:118,26:143,26:167,26:190,26:216,27:6,27:17,27:27,27:40,27:47,27:60,'
  + '27:67,27:80,27:89,28:6,28:14,28:21,28:29,28:36,28:44,28:51,28:60,28:71,28:78,28:85,29:6,29:14,'
  + '29:22,29:29,29:37,29:45,29:53,29:64,30:6,30:16,30:25,30:33,30:42,30:50,30:59,31:11,31:19,31:28,'
  + '32:1,32:11,32:21,33:1,33:7,33:16,33:23,33:31,33:36,33:44,33:51,33:55,33:63,34:1,34:8,34:15,'
  + '34:23,34:33,34:41,34:49,35:4,35:12,35:19,35:30,35:38,35:44,36:10,36:22,36:38,36:53,36:71,37:4,'
  + '37:30,37:57,37:83,37:108,37:134,37:161,38:4,38:19,38:28,38:44,38:63,38:83,39:6,39:11,39:22,'
  + '39:32,39:41,39:48,39:57,39:68,39:75,40:8,40:17,40:26,40:33,40:41,40:50,40:59,40:67,40:78,41:1,'
  + '41:12,41:21,41:29,41:39,41:47,42:1,42:11,42:16,42:23,42:32,42:44,42:52,43:12,43:24,43:36,43:50,'
  + '43:64,43:80,44:5,44:27,44:49,45:7,45:18,45:27,46:1,46:9,46:16,46:23,46:30,47:2,47:12,47:19,'
  + '47:30,48:1,48:10,48:16,48:24,48:29,49:5,49:12,50:1,50:16,50:35,51:7,51:31,51:51,52:15,52:32,'
  + '53:1,53:26,53:40,54:4,54:25,54:45,55:14,55:39,55:67,56:17,56:52,56:77,57:4,57:11,57:18,57:25,'
  + '58:1,58:7,58:12,58:21,59:4,59:10,59:17,60:1,60:5,60:11,61:5,61:14,62:7,63:4,64:1,64:9,65:1,65:6,'
  + '66:1,66:7,67:1,67:11,67:23,68:7,68:32,68:49,69:13,69:35,70:5,70:32,71:3,71:19,72:2,72:15,72:28,'
  + '73:16,74:1,74:31,74:50,75:15,76:1,76:15,76:31,77:26,78:1,78:28,79:9,79:39,80:21,81:8,82:6,83:11,'
  + '83:34,84:22,85:14,87:1,88:8,89:10,90:1,91:6,92:19,95:1,96:18,98:7,100:9,103:1,106:1,109:3,113:1';
const HAFIZI_STARTS = HAFIZI_PAGE_STARTS.split(',').map((pair) => {
  const [surah, ayah] = pair.split(':').map(Number);
  return { surah, ayah };
});
const HAFIZI_TOTAL_PAGES = HAFIZI_STARTS.length; // 610 text pages
const INDOPAK_DISPLAY_TOTAL = HAFIZI_TOTAL_PAGES + 1; // 611 with title page

// Hafizi page (1..610) containing an ayah.
function hafiziPageForAyah(surahNumber, ayahNumber) {
  let lo = 0;
  let hi = HAFIZI_STARTS.length - 1;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    const start = HAFIZI_STARTS[mid];
    if (start.surah < surahNumber
      || (start.surah === surahNumber && start.ayah <= ayahNumber)) {
      lo = mid;
    } else {
      hi = mid - 1;
    }
  }
  return lo + 1;
}

function pageGroups() {
  if (state.mushaf === 'indopak') {
    // Groups are the exact Hafizi pages holding this surah's ayahs
    // (group.page is the Hafizi page; the label adds 1 for
    // equranschool numbering). A page shared with the previous or
    // next surah shows this surah's ayahs on it, as in Uthmani mode.
    const groups = [];
    let current = null;
    state.ayahs.forEach((ayah, index) => {
      const page = state.currentSurah
        ? hafiziPageForAyah(state.currentSurah.number, ayah.numberInSurah)
        : 1;
      if (!current || current.page !== page) {
        current = { page, entries: [] };
        groups.push(current);
      }
      current.entries.push({ ayah, index });
    });
    return groups.length ? groups : [{ page: 1, entries: [] }];
  }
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
  if (elements.pageJumpForm) {
    elements.pageJumpForm.hidden = !isPageMode();
    if (isPageMode() && elements.pageJumpInput) {
      const max = state.mushaf === 'indopak' ? INDOPAK_DISPLAY_TOTAL : 604;
      elements.pageJumpInput.max = String(max);
      elements.pageJumpInput.placeholder = `Page 1–${max}`;
    }
  }
  if (!isPageMode() || !state.currentSurah || !state.ayahs.length) {
    navs.forEach((nav) => { nav.hidden = true; });
    return;
  }
  const groups = pageGroups();
  const index = Math.min(Math.max(0, state.pageIndex), groups.length - 1);
  const group = groups[index];
  const label = state.mushaf === 'indopak'
    ? (group && Number.isFinite(group.page) ? `Page ${group.page + 1} of ${INDOPAK_DISPLAY_TOTAL}` : '')
    : (group && Number.isFinite(group.page) ? `Page ${group.page} of 604` : '');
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
  if (first) {
    state.focusIndex = first.index;
    updateReadingProgress(first.ayah.numberInSurah);
    scrollToAyah(first.ayah.numberInSurah, 'auto');
  }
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

/* ---------------- 15-line mushaf rendering ----------------
   Both 15-line modes render ONE page into the ayah list: a framed
   .mushaf-page holding exactly 15 .mushaf-line rows. Inside the lines,
   each ayah's words form an inline .ayah-run of .word spans (carrying
   absolute data-word-index values, so Mic following, mistake painting
   and Hifz all address words exactly as in the card list), closed by
   an inline ayah-end marker. A tools strip under the page keeps the
   per-ayah play / mic / bookmark buttons, translations and tafsir
   blocks sit below the page, and the shared page nav moves between
   pages. */

// Make sure an ayah's display text + Mic word pairs exist (the card
// renderer builds them per card; the mushaf layout needs them for
// every ayah up front).
function ensureAyahPairs(ayah) {
  if (!ayah || ayah.micPairs || !state.currentSurah) return;
  ayah.displayText = ayahDisplayText(state.currentSurah, ayah);
  ayah.micPairs = micWordPairs(ayah.displayText);
}

function toArabicDigits(value) {
  return String(value).replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]);
}

// The text each rendered word span shows, aligned 1:1 with the ayah's
// micPairs: in Indo-Pak mode the API's real Indo-Pak word text when
// the segmentation lines up; otherwise our own ayah text split (which
// in Indo-Pak mode renders in the Nastaliq typeface, as before).
function mushafSpanTexts(ayah) {
  if (state.mushaf === 'indopak') {
    const words = wbwWordsFor(ayah);
    if (words) return words.map((word) => word.indopak || word.text || '');
  }
  return (ayah.micPairs || []).map((pair) => pair.raw);
}

// Per-word { page, line } for an ayah from the API line data, aligned
// to micPairs indices (proportionally interpolated when the API word
// count differs from ours). Null when the surah's word payload has not
// loaded; words without any line data fall back to the ayah's Madani
// page with line null (the page builder then chunks them into lines).
function ayahLineLayout(ayah) {
  if (!state.currentSurah) return null;
  const verses = state.wbw.cache.get(state.currentSurah.number);
  if (!verses) return null;
  const words = verses.get(ayah.numberInSurah);
  const count = (ayah.micPairs || []).length;
  if (!words || !words.length || !words.some((word) => Number.isFinite(word.line))) {
    return (ayah.micPairs || []).map(() => ({ page: ayah.page, line: null }));
  }
  const pick = (index) => {
    if (words.length === count) return words[index];
    if (count <= 1 || words.length <= 1) return words[0];
    return words[Math.round((index * (words.length - 1)) / (count - 1))] || words[words.length - 1];
  };
  return (ayah.micPairs || []).map((pair, index) => {
    const word = pick(index) || {};
    return {
      page: Number.isFinite(word.page) ? word.page : ayah.page,
      line: Number.isFinite(word.line) ? word.line : null
    };
  });
}

// The ordered word items of one Madani page: [{ ayahIndex, wordIndex,
// line }] across every ayah of the surah whose words land on it —
// including the tail of an ayah that started on the previous page.
function uthmaniPageItems(pageNumber) {
  const items = [];
  state.ayahs.forEach((ayah, ayahIndex) => {
    const layout = ayahLineLayout(ayah);
    (ayah.micPairs || []).forEach((pair, wordIndex) => {
      const cell = layout ? layout[wordIndex] : { page: ayah.page, line: null };
      if (cell && cell.page === pageNumber) {
        items.push({ ayahIndex, wordIndex, line: cell.line });
      }
    });
  });
  // If any word lacks a real line number, lay the whole page out by
  // order instead: even chunks over at most 15 lines (degradation for
  // missing API data — production data always carries line numbers).
  if (items.some((item) => !Number.isFinite(item.line))) {
    const perLine = Math.max(1, Math.ceil(items.length / 15));
    items.forEach((item, index) => { item.line = Math.floor(index / perLine) + 1; });
  }
  return items;
}

/* --- Indo-Pak line setting (exact Hafizi pages) ---
   Page boundaries are the print's own (HAFIZI_PAGE_STARTS); inside
   a page, its words are measured (canvas measureText in the mushaf
   typeface where available, a character estimate otherwise) and
   balanced across the page's 15 lines, so the page starts and ends
   exactly where the printed page does and every page ends at an
   ayah. */

const MUSHAF_FALLBACK_LINE_WIDTH = 940;
let mushafMeasureCanvas = null;

function measureWordPx(text, fontPx) {
  try {
    if (!mushafMeasureCanvas) mushafMeasureCanvas = document.createElement('canvas');
    const ctx = mushafMeasureCanvas.getContext('2d');
    if (ctx) {
      ctx.font = `${fontPx}px "Noto Nastaliq Urdu", serif`;
      const width = ctx.measureText(text).width;
      if (width > 0) return width;
    }
  } catch (error) {
    // No canvas (or no 2d context): use the estimate below.
  }
  return String(text).length * fontPx * 0.5;
}

function mushafLineWidthPx() {
  try {
    const probe = document.createElement('div');
    probe.className = 'mushaf-page mushaf-probe';
    const line = document.createElement('div');
    line.className = 'mushaf-line';
    probe.append(line);
    probe.style.visibility = 'hidden';
    probe.style.position = 'absolute';
    elements.ayahList.append(probe);
    const width = line.clientWidth || 0;
    probe.remove();
    if (width > 40) return width;
  } catch (error) {
    // No layout available (e.g. jsdom): fall through to the default.
  }
  return MUSHAF_FALLBACK_LINE_WIDTH;
}

// The 15 lines of one Hafizi page: the page's word items (this
// surah's ayahs on it) balanced across exactly 15 lines by measured
// width — contiguous chunks minimizing the widest line, like the
// printed page's even lines. Ayah-end markers ride with their ayah.
function indopakPageLines(group) {
  const entries = group ? group.entries : [];
  const fontPx = 2.21 * state.fontScale * 16;
  const spaceWidth = measureWordPx(' ', fontPx);
  const items = [];
  entries.forEach(({ ayah, index: ayahIndex }) => {
    ensureAyahPairs(ayah);
    mushafSpanTexts(ayah).forEach((text, wordIndex) => {
      items.push({
        item: { ayahIndex, wordIndex, marker: false },
        width: measureWordPx(text, fontPx)
      });
    });
    const markerText = `﴿${toArabicDigits(ayah.numberInSurah)}﴾`;
    items.push({
      item: { ayahIndex, wordIndex: -1, marker: true },
      width: measureWordPx(markerText, fontPx)
    });
  });
  const lines = Array.from({ length: 15 }, () => []);
  if (!items.length) return lines;
  const lineCount = Math.min(15, items.length);
  const totalWidth = items.reduce((sum, entry) => sum + entry.width + spaceWidth, 0);
  // Smallest capacity that still fits the items in lineCount lines.
  let lo = Math.max(...items.map((entry) => entry.width));
  let hi = totalWidth;
  const fits = (capacity) => {
    let usedLines = 1;
    let used = 0;
    items.forEach(({ width }) => {
      const add = (used ? spaceWidth : 0) + width;
      if (used && used + add > capacity) {
        usedLines += 1;
        used = width;
      } else {
        used += add;
      }
    });
    return usedLines <= lineCount;
  };
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (fits(mid)) hi = mid; else lo = mid;
  }
  let lineIndex = 0;
  let used = 0;
  items.forEach(({ item, width }) => {
    const add = (used ? spaceWidth : 0) + width;
    if (used && used + add > hi && lineIndex < lineCount - 1) {
      lineIndex += 1;
      used = width;
    } else {
      used += add;
    }
    lines[lineIndex].push(item);
  });
  return lines;
}

// All rendered .word spans belonging to an ayah, in word order — the
// card in list modes, or every .ayah-run segment in mushaf modes.
function ayahWordSpans(ayahNumber) {
  const runs = document.querySelectorAll(`.ayah-run[data-ayah="${ayahNumber}"]`);
  if (runs.length) {
    const spans = [];
    runs.forEach((run) => { spans.push(...run.querySelectorAll('.word')); });
    return spans;
  }
  const card = document.getElementById(`ayah-${ayahNumber}`);
  return card ? Array.from(card.querySelectorAll('.word')) : [];
}

// { ayahIndex, wordIndex } for a rendered word span, whichever mode
// rendered it (mushaf spans carry both in data attributes; card spans
// resolve through their card).
function wordSpanInfo(span) {
  if (!span) return null;
  if (span.dataset.ayahIndex != null && span.dataset.wordIndex != null) {
    return { ayahIndex: Number(span.dataset.ayahIndex), wordIndex: Number(span.dataset.wordIndex) };
  }
  const card = span.closest('.ayah-card');
  if (!card) return null;
  const ayahIndex = state.ayahs.findIndex((ayah) => ayah.numberInSurah === Number(card.dataset.ayah));
  const wordIndex = Array.from(card.querySelectorAll('.word')).indexOf(span);
  return ayahIndex >= 0 && wordIndex >= 0 ? { ayahIndex, wordIndex } : null;
}

function renderMushafAyahs() {
  const surah = state.currentSurah;
  elements.bismillah.hidden = true;
  elements.bismillah.textContent = '';
  elements.ayahList.classList.toggle('hide-translation', !state.translationVisible);
  elements.ayahList.replaceChildren();
  state.ayahs.forEach((ayah) => ensureAyahPairs(ayah));

  if (!wordDataReady(surah.number)) {
    const loading = document.createElement('div');
    loading.className = 'mushaf-page mushaf-loading';
    const note = document.createElement('p');
    note.className = 'mushaf-loading-note';
    note.textContent = 'Loading the mushaf pages…';
    loading.append(note);
    elements.ayahList.append(loading);
    ensureWordData();
    afterRender();
    return;
  }

  const groups = pageGroups();
  const groupIndex = Math.min(Math.max(0, state.pageIndex), groups.length - 1);
  const group = groups[groupIndex];

  // The page's lines as item lists, exactly 15 entries.
  let lineItems;
  let pageLabel;
  let juzNumber = null;
  if (state.mushaf === 'indopak') {
    lineItems = indopakPageLines(group);
    pageLabel = group && Number.isFinite(group.page)
      ? `Page ${group.page + 1} of ${INDOPAK_DISPLAY_TOTAL}` : '';
    const juzMap = state.mushafData.juz.get(surah.number);
    const firstEntry = group && group.entries[0];
    if (juzMap && firstEntry) {
      juzNumber = juzMap.get(firstEntry.ayah.numberInSurah) || null;
    }
  } else {
    const items = uthmaniPageItems(group ? group.page : null);
    lineItems = Array.from({ length: 15 }, () => []);
    items.forEach((item) => {
      const lineIndex = Math.min(15, Math.max(1, item.line || 1)) - 1;
      lineItems[lineIndex].push(item);
      // The ayah-end ornament follows the ayah's final word inline,
      // on the same line, like the printed mushaf.
      const itemAyah = state.ayahs[item.ayahIndex];
      if (itemAyah && item.wordIndex === (itemAyah.micPairs || []).length - 1) {
        lineItems[lineIndex].push({ ayahIndex: item.ayahIndex, wordIndex: -1, marker: true });
      }
    });
    pageLabel = group && Number.isFinite(group.page) ? `Page ${group.page} of 604` : '';
    const juzMap = state.mushafData.juz.get(surah.number);
    const firstItem = items[0];
    if (juzMap && firstItem) {
      juzNumber = juzMap.get(state.ayahs[firstItem.ayahIndex].numberInSurah) || null;
    }
  }
  while (lineItems.length < 15) lineItems.push([]);

  const page = document.createElement('div');
  page.className = 'mushaf-page';
  if (group && Number.isFinite(group.page)) {
    page.dataset.page = String(state.mushaf === 'indopak' ? group.page + 1 : group.page);
  }

  const head = document.createElement('div');
  head.className = 'mushaf-page-head';
  const headLabel = document.createElement('span');
  headLabel.className = 'mushaf-page-label';
  headLabel.textContent = pageLabel;
  head.append(headLabel);
  if (juzNumber) {
    const juz = document.createElement('span');
    juz.className = 'mushaf-juz-label';
    juz.textContent = `Juz ${juzNumber}`;
    head.append(juz);
  }
  const headSurah = document.createElement('span');
  headSurah.className = 'mushaf-surah-label';
  headSurah.textContent = surah.englishName;
  head.append(headSurah);
  page.append(head);

  // Ayahs (by index) with at least one word on this page, in order.
  const ayahsOnPage = [];
  lineItems.forEach((items) => {
    items.forEach((item) => {
      if (!ayahsOnPage.includes(item.ayahIndex)) ayahsOnPage.push(item.ayahIndex);
    });
  });

  // Surah header band + Bismillah, like the printed mushaf, on the
  // page where the surah begins.
  if (ayahsOnPage.includes(0)) {
    const band = document.createElement('div');
    band.className = 'mushaf-surah-head';
    band.lang = 'ar';
    band.dir = 'rtl';
    band.textContent = surah.name;
    page.append(band);
    if (surah.number !== 1 && surah.number !== 9) {
      const bismillahLine = document.createElement('div');
      bismillahLine.className = 'mushaf-bismillah';
      bismillahLine.lang = 'ar';
      bismillahLine.dir = 'rtl';
      bismillahLine.textContent = BISMILLAH;
      page.append(bismillahLine);
    }
  }

  const linesBox = document.createElement('div');
  linesBox.className = 'mushaf-lines arabic-text';
  linesBox.lang = 'ar';
  linesBox.dir = 'rtl';

  const spansByAyah = new Map();
  const textsByAyah = new Map();
  ayahsOnPage.forEach((ayahIndex) => {
    spansByAyah.set(ayahIndex, []);
    textsByAyah.set(ayahIndex, mushafSpanTexts(state.ayahs[ayahIndex]));
  });

  lineItems.forEach((items, lineIndex) => {
    const lineEl = document.createElement('div');
    lineEl.className = 'mushaf-line';
    lineEl.dataset.line = String(lineIndex + 1);
    if (!items.length) lineEl.classList.add('mushaf-line-empty');
    let run = null;
    let runAyah = -1;
    const closeRun = () => { run = null; runAyah = -1; };
    items.forEach((item) => {
      if (item.ayahIndex !== runAyah) {
        closeRun();
        const ayah = state.ayahs[item.ayahIndex];
        run = document.createElement('span');
        run.className = 'ayah-run';
        run.dataset.ayah = String(ayah.numberInSurah);
        if (!document.getElementById(`ayah-${ayah.numberInSurah}`) && !lineEl.querySelector(`[id="ayah-${ayah.numberInSurah}"]`) && !linesBox.querySelector(`[id="ayah-${ayah.numberInSurah}"]`)) {
          run.id = `ayah-${ayah.numberInSurah}`;
        }
        runAyah = item.ayahIndex;
        lineEl.append(run);
      }
      if (item.marker) {
        const marker = document.createElement('span');
        marker.className = 'ayah-end-marker';
        marker.textContent = `﴿${toArabicDigits(state.ayahs[item.ayahIndex].numberInSurah)}﴾`;
        marker.setAttribute('aria-label', `End of ayah ${state.ayahs[item.ayahIndex].numberInSurah}`);
        run.append(marker);
        return;
      }
      const span = document.createElement('span');
      span.className = 'word';
      span.dataset.wordIndex = String(item.wordIndex);
      span.dataset.ayahIndex = String(item.ayahIndex);
      span.textContent = textsByAyah.get(item.ayahIndex)[item.wordIndex] || '';
      run.append(span, document.createTextNode(' '));
      spansByAyah.get(item.ayahIndex).push(span);
    });
    closeRun();
    linesBox.append(lineEl);
  });
  page.append(linesBox);

  // Per-ayah tools (play / start-mic-here / bookmark) for the ayahs
  // on this page — the same buttons, classes and handlers as the
  // card list, so playback UI and bookmark state stay shared.
  const tools = document.createElement('div');
  tools.className = 'mushaf-tools';
  ayahsOnPage.forEach((ayahIndex) => {
    const ayah = state.ayahs[ayahIndex];
    const groupEl = document.createElement('span');
    groupEl.className = 'mushaf-ayah-tools';

    const label = document.createElement('span');
    label.className = 'mushaf-ayah-label';
    label.textContent = `Ayah ${ayah.numberInSurah}`;
    groupEl.append(label);

    const playButton = document.createElement('button');
    playButton.type = 'button';
    playButton.className = 'ayah-action ayah-play-button';
    playButton.dataset.index = String(ayahIndex);
    playButton.textContent = '▶';
    if (isSurahFileMode()) {
      playButton.disabled = true;
      playButton.title = 'Full-surah reciter';
      playButton.setAttribute('aria-label', `Ayah ${ayah.numberInSurah} — full-surah reciter, use Play all to hear the whole surah`);
    } else {
      playButton.setAttribute('aria-label', `Play ayah ${ayah.numberInSurah}`);
      playButton.disabled = !ayah.audio;
    }
    playButton.addEventListener('click', () => toggleAyahPlayback(ayahIndex));

    const micButton = document.createElement('button');
    micButton.type = 'button';
    micButton.className = 'ayah-action ayah-mic-button';
    micButton.dataset.ayah = String(ayah.numberInSurah);
    micButton.textContent = '🎤';
    micButton.title = 'Start Mic mode here';
    micButton.setAttribute('aria-label', `Start Mic mode at ayah ${ayah.numberInSurah}`);
    micButton.addEventListener('click', (event) => {
      event.stopPropagation();
      handleAyahMicButton(ayahIndex);
    });

    const bookmarkButton = document.createElement('button');
    bookmarkButton.type = 'button';
    bookmarkButton.className = 'ayah-action ayah-bookmark-button';
    bookmarkButton.dataset.ayah = String(ayah.numberInSurah);
    bookmarkButton.textContent = '☆';
    bookmarkButton.setAttribute('aria-label', `Bookmark ayah ${ayah.numberInSurah}`);
    bookmarkButton.setAttribute('aria-pressed', 'false');
    bookmarkButton.addEventListener('click', () => toggleBookmark(ayah.numberInSurah));

    groupEl.append(playButton, micButton, bookmarkButton, makeCopyAyahButton(ayah), makeShareAyahButton(ayah));
    tools.append(groupEl);
  });
  page.append(tools);

  // Translations for the ayahs on this page, under the page (the
  // printed mushaf has none; ours stay available and still obey the
  // translation visibility toggle via .translation-text).
  const translated = ayahsOnPage.filter((ayahIndex) => state.ayahs[ayahIndex].translation);
  if (translated.length) {
    const translations = document.createElement('div');
    translations.className = 'mushaf-translations';
    const edition = currentTranslation();
    translated.forEach((ayahIndex) => {
      const ayah = state.ayahs[ayahIndex];
      const p = document.createElement('p');
      p.className = 'translation-text';
      if (edition.rtl) {
        p.classList.add('translation-rtl');
        p.setAttribute('dir', 'rtl');
      } else {
        p.setAttribute('dir', 'ltr');
      }
      p.setAttribute('lang', edition.lang);
      p.textContent = `${ayah.numberInSurah}. ${ayah.translation}`;
      translations.append(p);
    });
    page.append(translations);
  }

  if (state.tafsirOn) {
    ayahsOnPage.forEach((ayahIndex) => {
      const ayah = state.ayahs[ayahIndex];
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
      page.append(block);
    });
  }

  page.addEventListener('click', (event) => handleMushafPageClick(event, page));
  elements.ayahList.append(page);

  // Session paint that the card renderer applies per card: recorded
  // Mic mistakes and Hifz hiding.
  ayahsOnPage.forEach((ayahIndex) => {
    const spans = spansByAyah.get(ayahIndex) || [];
    const byIndex = [];
    spans.forEach((span) => { byIndex[Number(span.dataset.wordIndex)] = span; });
    applyMistakeClasses(byIndex, ayahIndex);
    if (state.hifz.on) {
      page.querySelectorAll(`.ayah-run[data-ayah="${state.ayahs[ayahIndex].numberInSurah}"]`)
        .forEach((run) => applyHifzToCard(run, ayahIndex));
    }
  });

  afterRender();
}

// Word / ayah clicks inside a mushaf page — the same priority order
// as the card list: Hifz reveal, Mic follow jump, word tip.
function handleMushafPageClick(event, page) {
  if (event.target.closest('button')) return;
  const wordSpan = event.target.closest('.word');
  const info = wordSpan && page.contains(wordSpan) ? wordSpanInfo(wordSpan) : null;
  let ayahIndex = info ? info.ayahIndex : -1;
  if (ayahIndex < 0) {
    const run = event.target.closest('.ayah-run');
    if (run) ayahIndex = state.ayahs.findIndex((ayah) => ayah.numberInSurah === Number(run.dataset.ayah));
  }
  if (ayahIndex < 0) return;
  if (state.hifz.on && info && !isHifzWordRevealed(ayahIndex, info.wordIndex)) {
    markHifzWordRevealed(ayahIndex, info.wordIndex);
    paintHifzSpan(wordSpan, ayahIndex, info.wordIndex);
    return;
  }
  if (state.mic.on) {
    if (info) jumpMicToAyah(ayahIndex, info.wordIndex);
    else jumpMicToAyah(ayahIndex);
    return;
  }
  if (wordTipEnabled() && info) {
    showWordTip(wordSpan, ayahIndex, info.wordIndex);
  }
}

/* ---------------- Word hover tip (Quran.com style) ----------------
   Hovering (or tapping) a word lifts it slightly and floats a small
   label directly above it with the word's English gloss and
   transliteration — an inline tag, not a panel. Active whenever
   word-by-word is on, and by default in the 15-line mushaf modes.
   One label at a time; it is absolutely positioned so the line
   layout never shifts, and flips below the word when there is no
   room above. */

let wordTipSpan = null;

function wordTipEnabled() {
  return state.wbw.on || isMushafMode();
}

function showWordTip(span, ayahIndex, wordIndex) {
  const ayah = state.ayahs[ayahIndex];
  const words = wbwWordsFor(ayah);
  if (!words || !words[wordIndex] || !span || !elements.wordTip) return;
  const entry = words[wordIndex];
  if (!entry.gloss && !entry.translit) return;
  hideWordTip();
  elements.wordTipGloss.textContent = entry.gloss || '';
  elements.wordTipTranslit.textContent = entry.translit || '';
  elements.wordTip.hidden = false;
  wordTipSpan = span;
  span.classList.add('word-lifted');
  const rect = span.getBoundingClientRect();
  const tip = elements.wordTip;
  const tipHeight = tip.offsetHeight || 64;
  const tipWidth = tip.offsetWidth || 180;
  let left = rect.left + rect.width / 2 - tipWidth / 2;
  left = Math.min(Math.max(8, left), Math.max(8, window.innerWidth - tipWidth - 8));
  let top = rect.top - tipHeight - 10;
  if (top < 8) top = rect.bottom + 10;
  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
}

function hideWordTip() {
  if (elements.wordTip) elements.wordTip.hidden = true;
  if (wordTipSpan) {
    wordTipSpan.classList.remove('word-lifted');
    wordTipSpan = null;
  }
}

/* ---------------- Hifz mode (memorization) ----------------
   When on, the Arabic words of the open surah are hidden at the chosen
   level and revealed word by word:
   - 'first-letter': only the first letter of each word shows.
   - 'blur': words are blurred until tapped.
   - 'hidden': words are invisible until tapped.
   Reveals are per-session (state.hifz.revealed maps a state.ayahs index
   to a Set of word indices); only the level persists. While Mic mode is
   also on, words Mic mode matches are revealed automatically (see
   processMicTranscript); missed words stay hidden until tapped. */

function needsWordSpans() {
  return state.mic.on || state.hifz.on || state.wbw.on;
}

function isHifzWordRevealed(ayahIndex, wordIndex) {
  const set = state.hifz.revealed.get(ayahIndex);
  return Boolean(set && set.has(wordIndex));
}

function markHifzWordRevealed(ayahIndex, wordIndex) {
  let set = state.hifz.revealed.get(ayahIndex);
  if (!set) {
    set = new Set();
    state.hifz.revealed.set(ayahIndex, set);
  }
  set.add(wordIndex);
}

// Set just the word text of a span, preserving a word-by-word gloss
// child element when one is attached.
function setSpanWordText(span, text) {
  const gloss = span.querySelector('.wbw-gloss');
  if (!gloss) {
    if (span.textContent !== text) span.textContent = text;
    return;
  }
  if (span.firstChild && span.firstChild.nodeType === 3) {
    if (span.firstChild.textContent !== text) span.firstChild.textContent = text;
  }
}

// Paint one word span for the current hifz state: hidden words carry the
// level's class (and, at the first-letter level, truncated text); a
// revealed word always shows its full text with no hiding class.
function paintHifzSpan(span, ayahIndex, wordIndex) {
  const ayah = state.ayahs[ayahIndex];
  if (!ayah || !ayah.micPairs || !ayah.micPairs[wordIndex]) return;
  const raw = ayah.micPairs[wordIndex].raw;
  const revealed = !state.hifz.on || isHifzWordRevealed(ayahIndex, wordIndex);
  span.classList.toggle('hifz-blur', state.hifz.on && !revealed && state.hifz.level === 'blur');
  span.classList.toggle('hifz-hidden-word', state.hifz.on && !revealed && state.hifz.level === 'hidden');
  if (state.hifz.on && !revealed && state.hifz.level === 'first-letter') {
    setSpanWordText(span, `${raw.charAt(0)}…`);
  } else {
    setSpanWordText(span, raw);
  }
  // Glosses stay hidden while the word itself is hidden.
  const gloss = span.querySelector('.wbw-gloss');
  if (gloss) gloss.style.visibility = state.hifz.on && !revealed ? 'hidden' : '';
}

function applyHifzToCard(card, ayahIndex) {
  card.querySelectorAll('.word').forEach((span, position) => {
    // Absolute word index from the span itself (mushaf runs can hold
    // a mid-ayah slice); DOM position is the fallback.
    const parsed = Number(span.dataset.wordIndex);
    const wordIndex = Number.isInteger(parsed) && span.dataset.wordIndex != null ? parsed : position;
    paintHifzSpan(span, ayahIndex, wordIndex);
  });
}

function applyHifzStyling() {
  document.querySelectorAll('.ayah-card, .ayah-run').forEach((card) => {
    const ayahNumber = Number(card.dataset.ayah);
    const ayahIndex = state.ayahs.findIndex((ayah) => ayah.numberInSurah === ayahNumber);
    if (ayahIndex >= 0) applyHifzToCard(card, ayahIndex);
  });
}

function revealHifzWord(ayahIndex, wordIndex) {
  markHifzWordRevealed(ayahIndex, wordIndex);
  const ayah = state.ayahs[ayahIndex];
  if (!ayah) return;
  const span = ayahWordSpans(ayah.numberInSurah)
    .find((candidate) => Number(candidate.dataset.wordIndex) === wordIndex);
  if (span) paintHifzSpan(span, ayahIndex, wordIndex);
}

function revealHifzAyah(ayahIndex) {
  const ayah = state.ayahs[ayahIndex];
  if (!ayah || !ayah.micPairs) return;
  ayah.micPairs.forEach((pair, wordIndex) => markHifzWordRevealed(ayahIndex, wordIndex));
  const runs = document.querySelectorAll(`.ayah-run[data-ayah="${ayah.numberInSurah}"]`);
  if (runs.length) {
    runs.forEach((run) => applyHifzToCard(run, ayahIndex));
    return;
  }
  const card = document.getElementById(`ayah-${ayah.numberInSurah}`);
  if (card) applyHifzToCard(card, ayahIndex);
}

function revealAllHifz() {
  state.ayahs.forEach((ayah, ayahIndex) => {
    (ayah.micPairs || []).forEach((pair, wordIndex) => markHifzWordRevealed(ayahIndex, wordIndex));
  });
  applyHifzStyling();
}

function hideAllHifz() {
  state.hifz.revealed.clear();
  applyHifzStyling();
}

function updateHifzUi() {
  elements.hifzToggle.setAttribute('aria-pressed', String(state.hifz.on));
  elements.hifzToggle.textContent = state.hifz.on ? '🧠 Hifz mode: On' : '🧠 Hifz mode';
  elements.hifzLevel.value = state.hifz.level;
  elements.hifzRevealAll.disabled = !state.hifz.on;
  elements.hifzHideAll.disabled = !state.hifz.on;
}

function setHifzOn(on) {
  state.hifz.on = on;
  if (!on) state.hifz.revealed.clear();
  hideWbwPopup();
  updateHifzUi();
  if (state.currentSurah && state.ayahs.length) renderAyahs();
}

function handleHifzLevelChange() {
  const level = elements.hifzLevel.value;
  if (!HIFZ_LEVELS.includes(level)) return;
  state.hifz.level = level;
  storageSet(HIFZ_LEVEL_KEY, level);
  if (state.hifz.on) applyHifzStyling();
}

/* ---------------- Word by word (Quran.com API) ----------------
   Per-word English glosses + transliteration from
   GET /v4/verses/by_chapter/{n}?words=true&word_fields=text_uthmani,
   translation,transliteration (verified live: each verse carries
   `words[]` with char_type_name 'word' entries holding text_uthmani,
   translation.text and transliteration.text; 'end' entries are the
   ayah-end markers and are filtered out). Fetched per surah (paged at
   50 verses), cached in memory for the session.
   The same payload also carries the mushaf data the 15-line modes
   need — verified live (see SOURCES.md): every word has `line_number`
   (1..15) and `page_number` (1..604) of the printed Madani mushaf,
   a `text_indopak` form, and every verse has `juz_number`.
   Segmentation note: the API's word split usually matches our text
   split word-for-word; where the counts for an ayah differ, glosses
   are NOT guessed — the ayah gets a small "word-by-word unavailable"
   note instead (degrade gracefully). */

async function fetchWbwSurah(surahNumber) {
  const verses = new Map();
  const juzByVerse = new Map();
  let page = 1;
  let totalPages = 1;
  do {
    const url = `${QURAN_API_BASE}/verses/by_chapter/${surahNumber}?words=true`
      + `&word_fields=text_uthmani,text_indopak,translation,transliteration,line_number,page_number&per_page=50&page=${page}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Request failed with ${response.status}`);
    const payload = await response.json();
    (payload.verses || []).forEach((verse) => {
      const words = (verse.words || [])
        .filter((word) => word.char_type_name === 'word')
        .map((word) => ({
          text: word.text_uthmani || word.text || '',
          indopak: word.text_indopak || '',
          gloss: (word.translation && word.translation.text) || '',
          translit: (word.transliteration && word.transliteration.text) || '',
          line: Number.isFinite(word.line_number) ? word.line_number : null,
          page: Number.isFinite(word.page_number) ? word.page_number : null
        }));
      verses.set(verse.verse_number, words);
      if (Number.isFinite(verse.juz_number)) juzByVerse.set(verse.verse_number, verse.juz_number);
    });
    totalPages = (payload.pagination && payload.pagination.total_pages) || 1;
    page += 1;
  } while (page <= totalPages);
  state.mushafData.juz.set(surahNumber, juzByVerse);
  return verses;
}

// Load the Quran.com word payload for the open surah because a 15-line
// mushaf mode needs it (line data / Indo-Pak word text), whether or
// not word-by-word is on. Shares the word-by-word cache; on success
// or failure the mushaf page re-renders (failure degrades the layout,
// it never blocks reading).
async function ensureWordData() {
  if (!state.currentSurah || !isMushafMode()) return;
  const surahNumber = state.currentSurah.number;
  if (state.wbw.cache.has(surahNumber) || state.mushafData.loading || state.wbw.loading) return;
  if (state.mushafData.failed.has(surahNumber)) return;
  state.mushafData.loading = true;
  try {
    const verses = await fetchWbwSurah(surahNumber);
    state.wbw.cache.set(surahNumber, verses);
  } catch (error) {
    state.mushafData.failed.add(surahNumber);
  } finally {
    state.mushafData.loading = false;
    if (state.currentSurah && state.currentSurah.number === surahNumber && isMushafMode()) {
      renderAyahs();
    }
  }
}

function wordDataReady(surahNumber) {
  return state.wbw.cache.has(surahNumber) || state.mushafData.failed.has(surahNumber);
}

async function ensureWbwData() {
  if (!state.wbw.on || !state.currentSurah) return;
  const surahNumber = state.currentSurah.number;
  if (state.wbw.cache.has(surahNumber) || state.wbw.loading || state.mushafData.loading) return;
  state.wbw.loading = true;
  elements.wbwStatus.textContent = 'Loading word-by-word…';
  try {
    const verses = await fetchWbwSurah(surahNumber);
    state.wbw.cache.set(surahNumber, verses);
    elements.wbwStatus.textContent = '';
    if (state.wbw.on && state.currentSurah && state.currentSurah.number === surahNumber) {
      renderAyahs();
    }
  } catch (error) {
    elements.wbwStatus.textContent = 'Word-by-word could not be loaded.';
  } finally {
    state.wbw.loading = false;
  }
}

// The API words for an ayah, but only when they line up 1:1 with our
// rendered word spans; otherwise null (segmentation differs).
function wbwWordsFor(ayah) {
  if (!state.currentSurah || !ayah) return null;
  const verses = state.wbw.cache.get(state.currentSurah.number);
  if (!verses) return null;
  const words = verses.get(ayah.numberInSurah);
  if (!words || !ayah.micPairs || words.length !== ayah.micPairs.length) return null;
  return words;
}

function attachWbwGlosses(article, ayah, ayahIndex) {
  const words = wbwWordsFor(ayah);
  const spans = article.querySelectorAll('.word');
  if (!words) {
    // Data loaded but this ayah's segmentation differs (or no data):
    // say so once, at ayah level, instead of misaligning glosses.
    if (state.currentSurah && state.wbw.cache.has(state.currentSurah.number)) {
      const note = document.createElement('p');
      note.className = 'wbw-note';
      note.textContent = 'Word-by-word is not available for this ayah.';
      article.append(note);
    }
    return;
  }
  spans.forEach((span, wordIndex) => {
    const gloss = document.createElement('span');
    gloss.className = 'wbw-gloss';
    gloss.textContent = words[wordIndex].gloss;
    // A word still hidden by Hifz keeps its gloss hidden too.
    if (state.hifz.on && !isHifzWordRevealed(ayahIndex, wordIndex)) {
      gloss.style.visibility = 'hidden';
    }
    span.append(gloss);
  });
}

// The old word-by-word popup is retired in favor of the floating
// hover tip (see showWordTip); this name is kept for existing callers
// that simply need "any word overlay closed".
function hideWbwPopup() {
  hideWordTip();
}

function setWbwOn(on) {
  state.wbw.on = on;
  elements.wbwToggle.checked = on;
  storageSet(WBW_KEY, String(on));
  if (!on) {
    hideWbwPopup();
    elements.wbwStatus.textContent = '';
  }
  if (state.currentSurah && state.ayahs.length) renderAyahs();
}

function updateReciterUi() {
  elements.reciterSelect.value = state.reciter;
  const suffix = isSurahFileReciter(state.reciter) ? ' · full-surah audio' : '';
  elements.reciterNow.textContent = `Reciter: ${reciterName(state.reciter)}${suffix}`;
  if (elements.headerNote) {
    elements.headerNote.textContent = `Arabic · ${currentTranslation().short} · ${reciterName(state.reciter)} recitation`;
  }
}

/* ---------------- Edit recitation panel ----------------
   The recitation settings (reciter, repeat, range, speed, echo) live in
   a slide-in panel so the playback bar stays slim. Opening it narrows
   the reader via a class on the reader view; it never touches the
   audio elements, so playback continues uninterrupted. The open state
   is session-only — nothing about it is persisted. */

const recitationPanelState = { open: false };

function rescrollToPlayingAyah() {
  if (state.queuePos < 0 || state.playingIndex < 0) return;
  const ayah = state.ayahs[state.playingIndex];
  if (!ayah) return;
  // Wait out the 300ms layout transition, then make sure the playing
  // ayah's highlight is back in view at its new, narrower position.
  setTimeout(() => scrollToAyah(ayah.numberInSurah, 'auto'), 340);
}

function openRecitationPanel() {
  if (recitationPanelState.open) return;
  recitationPanelState.open = true;
  elements.recitationPanel.classList.add('open');
  elements.recitationPanel.setAttribute('aria-hidden', 'false');
  elements.readerView.classList.add('recitation-open');
  elements.editRecitationButton.setAttribute('aria-expanded', 'true');
  rescrollToPlayingAyah();
}

function closeRecitationPanel() {
  if (!recitationPanelState.open) return;
  recitationPanelState.open = false;
  elements.recitationPanel.classList.remove('open');
  elements.recitationPanel.setAttribute('aria-hidden', 'true');
  elements.readerView.classList.remove('recitation-open');
  elements.editRecitationButton.setAttribute('aria-expanded', 'false');
  rescrollToPlayingAyah();
}

function toggleRecitationPanel() {
  if (recitationPanelState.open) {
    closeRecitationPanel();
  } else {
    openRecitationPanel();
  }
}

/* ---------------- Playback (queue-based, with per-ayah repeat) ---------------- */

function setPlayingCard() {
  document.querySelectorAll('.ayah-card').forEach((card, index) => {
    card.classList.toggle('playing', index === state.playingIndex);
  });
  // Mushaf modes have no cards: highlight the playing ayah's runs.
  const playingAyah = state.playingIndex >= 0 && state.ayahs[state.playingIndex]
    ? state.ayahs[state.playingIndex].numberInSurah
    : null;
  document.querySelectorAll('.ayah-run').forEach((run) => {
    run.classList.toggle('playing', playingAyah !== null && Number(run.dataset.ayah) === playingAyah);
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
  // Prominent Pause/Resume: same source of truth (queue + player state)
  // as Play all, per-ayah buttons, Space, and the sleep timer. Disabled
  // until something is playing/paused; a paused queue shows Resume.
  if (elements.pauseResumeButton) {
    const showResume = hasTrack && !isPlaying;
    elements.pauseResumeButton.disabled = !hasTrack;
    elements.pauseResumeButton.textContent = showResume ? '▶ Resume' : '⏸ Pause';
    elements.pauseResumeButton.setAttribute('aria-label', showResume ? 'Resume playback' : 'Pause playback');
  }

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
  updateReadingProgress();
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
  let src = isSurahFile ? state.surahAudio : ayah.audio;
  if (!isSurahFile && state.echo.active) {
    // Echo playback reads the SAME reciter from EveryAyah, whose files
    // the browser may route through Web Audio (CORS-verified — see the
    // RECITERS note). The plain player keeps the AlQuran Cloud files.
    src = ayahEchoUrl(ayah) || src;
  }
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
  // Refresh now that playback has been requested (the UI above ran
  // while the player was still paused, which would flash "Resume"),
  // and again when it actually starts; the 'play' event also syncs.
  updatePlaybackUi();
  if (playPromise && typeof playPromise.then === 'function') {
    playPromise.then(() => updatePlaybackUi()).catch(() => {});
  }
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
    if (!currentEchoFolder()) {
      // This reciter has no CORS-verified echo source: stay on the
      // plain player and say so. This is a per-reciter fallback, not
      // a session failure — another reciter may still echo.
      showEchoNote(echoUnavailableNote());
    } else {
      state.echo.active = ensureEchoGraph();
      if (!state.echo.active) {
        state.echo.failed = true;
        showEchoNote('Echo unavailable for this audio — playing without echo.');
      } else {
        if (state.echo.ctx && state.echo.ctx.state === 'suspended') {
          state.echo.ctx.resume();
        }
        showEchoNote('Echo on — Masjid al-Haram ambience');
      }
    }
  }
  if (Number(state.sleepChoice) > 0 && !state.sleepTimerId) armSleepTimer();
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
  if (state.queuePos < 0) return;
  const player = activePlayer();
  if (player.paused) {
    // Keep the Echo (Web Audio) chain alive across pause/resume.
    if (state.echo.active && state.echo.ctx && state.echo.ctx.state === 'suspended') {
      state.echo.ctx.resume();
    }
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


// Early page turn (mushaf modes): when the playing ayah is about one
// word from finishing and the NEXT queued ayah lives on another page,
// flip to that page now so the reader sees it coming. Audio and
// highlight continue untouched — only the visible page changes; the
// next ayah's own start then scrolls/highlights as usual.
function maybeEarlyPageTurn(player) {
  if (!isPageMode() || state.queuePos < 0 || state.playingIndex < 0) return;
  if (!player || player !== activePlayer()) return;
  const nextEntry = state.queue[state.queuePos + 1];
  if (nextEntry === undefined || nextEntry === SURAH_ENTRY
    || nextEntry === state.playingIndex) return;
  const nextAyah = state.ayahs[nextEntry];
  if (!nextAyah) return;
  const groups = pageGroups();
  const nextGroupIndex = groups.findIndex((group) =>
    group.entries.some((entry) => entry.ayah.numberInSurah === nextAyah.numberInSurah));
  if (nextGroupIndex < 0 || nextGroupIndex === state.pageIndex) return;
  const duration = player.duration;
  if (!Number.isFinite(duration) || duration <= 0) return;
  const ayah = state.ayahs[state.playingIndex];
  const words = Math.max(1, String(ayah ? ayah.arabic : '').split(/\s+/).filter(Boolean).length);
  // About one word before the end (clamped to a sane window).
  const threshold = Math.min(1.5, Math.max(0.35, duration / words));
  const remaining = duration - player.currentTime;
  if (remaining > 0 && remaining <= threshold) {
    state.pageIndex = nextGroupIndex;
    renderAyahs();
  }
}

function handleAudioEnded() {
  if (state.queuePos >= 0 && state.queuePos < state.queue.length - 1) {
    playQueueAt(state.queuePos + 1);
    return;
  }
  const finishedMode = state.playbackMode;
  if (finishedMode === 'all' && state.sleepChoice === 'surah') {
    setSleepStatus('🌙 Sleep timer — paused at end of surah');
  } else if (finishedMode === 'all' && state.loopSurah && state.ayahs.length) {
    startQueuedPlayback('all', 0);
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
   graph, so normal playback is untouched.
   CORS reality (verified live with curl Origin requests):
   cdn.islamic.network (the AlQuran Cloud files) sends NO
   Access-Control-Allow-Origin, so its files can never enter Web Audio.
   everyayah.com sends `Access-Control-Allow-Origin: *` — so while Echo
   is on, the echo player reads the SAME reciter's per-ayah files from
   EveryAyah instead (see RECITERS' echoFolder map and playQueueAt).
   Reciters without a verified EveryAyah source (Ibrahim Akhdar) keep
   the honest per-reciter fallback note and plain playback. */

// Echo strength runs 0-300% (default 1%). Up to 100% the wet gain
// scales as before; past 100% it keeps rising but compressed, the
// feedback/delay taps deepen, and the dry signal pulls back a
// little — strong hall without feedback blowup or clipping (a
// compressor also guards the output where available).
function echoWetValue() {
  const level = state.echo.level;
  if (level <= 100) return (level / 100) * 0.9;
  return 0.9 + ((level - 100) / 200) * 0.9;
}

function echoFeedbackValue() {
  return 0.16 + (state.echo.level / 300) * 0.29;
}

function echoDelayGainValue() {
  return 0.1 + (state.echo.level / 300) * 0.25;
}

function echoDryValue() {
  const over = Math.max(0, state.echo.level - 100) / 200;
  return 1 - over * 0.3;
}

function applyEchoLevel() {
  if (!state.echo.nodes) return;
  state.echo.nodes.wetGain.gain.value = echoWetValue();
  state.echo.nodes.feedback.gain.value = echoFeedbackValue();
  state.echo.nodes.delayGain.gain.value = echoDelayGainValue();
  state.echo.nodes.dryGain.gain.value = echoDryValue();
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
    dryGain.gain.value = echoDryValue();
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
    feedback.gain.value = echoFeedbackValue();
    const delayGain = ctx.createGain();
    delayGain.gain.value = echoDelayGainValue();

    const output = typeof ctx.createDynamicsCompressor === 'function'
      ? ctx.createDynamicsCompressor()
      : null;
    if (output) output.connect(ctx.destination);
    const destination = output || ctx.destination;
    source.connect(dryGain);
    dryGain.connect(destination);
    source.connect(convolver);
    convolver.connect(lowpass);
    lowpass.connect(wetGain);
    wetGain.connect(destination);
    source.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(destination);

    state.echo.ctx = ctx;
    state.echo.nodes = { source, dryGain, convolver, lowpass, wetGain, delay, feedback, delayGain, output };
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
    if (!currentEchoFolder()) {
      // Per-reciter fallback: no CORS-verified echo source for the
      // selected reciter (today: Ibrahim Akhdar).
      showEchoNote(echoUnavailableNote());
      updateEchoUi();
      return;
    }
    if (!ensureEchoGraph()) {
      state.echo.failed = true;
      showEchoNote('Echo is not available in this browser — playing without echo.');
      return;
    }
    showEchoNote('Echo on — Masjid al-Haram ambience');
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
  state.echo.level = Math.min(300, Math.max(0, value));
  storageSet(ECHO_LEVEL_KEY, String(state.echo.level));
  elements.echoLevelValue.textContent = `${state.echo.level}%`;
  applyEchoLevel();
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

  // Echo follows the reciter: if echo routing is live but the new
  // reciter has no echo source, drop back to the plain player with the
  // per-reciter note; if echo is on and usable, clear any stale note.
  if (state.echo.active && !currentEchoFolder()) {
    setEchoActive(false);
    showEchoNote(echoUnavailableNote());
  } else if (state.echo.on && !state.echo.failed && currentEchoFolder()) {
    hideEchoNote();
  }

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
  updateListenEstimate();
}

function handleMushafChange() {
  // The mushaf setting subsumes the old Script toggle (see MUSHAFS). The
  // API text edition is Uthmani for every mode (no Indo-Pak text edition
  // exists), so switching never needs a refetch — setMushaf re-renders.
  setMushaf(elements.mushafSelect.value);
}

function handleTranslationChange() {
  const id = elements.translationSelect.value;
  if (!TRANSLATIONS.some((item) => item.id === id) || id === state.translationEdition) return;

  const resumeAyah = state.currentSurah
    ? (() => {
      const saved = getLastRead();
      return saved && saved.surah === state.currentSurah.number ? saved.ayah : 1;
    })()
    : null;

  state.translationEdition = id;
  storageSet(TRANSLATION_EDITION_KEY, id);
  updateReciterUi();

  if (state.currentSurah) {
    // openSurah refetches with the new translation edition (the fetch
    // cache key includes the edition, so nothing stale is reused).
    openSurah(state.currentSurah.number, resumeAyah);
  }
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
  document.querySelectorAll('.ayah-card, .ayah-run').forEach((card) => {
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
  state.mic.lastAnalysis = null;
  state.mic.matchedSet = new Set();
  state.mic.pending = [];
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
  const matched = state.mic.matchedSet;
  ayahWordSpans(ayah.numberInSurah).forEach((span, position) => {
    // Spans carry their absolute word index (a mushaf ayah can be
    // split across lines/pages, so position in the DOM is not the
    // word index); fall back to DOM position when it is absent.
    const parsed = Number(span.dataset.wordIndex);
    const i = Number.isInteger(parsed) && span.dataset.wordIndex != null ? parsed : position;
    // With alignment, matched words are a SET: a skipped word inside
    // the covered range is not matched (it gets the missed styling
    // instead). Before any analysis exists (e.g. right after a word
    // tap set the start position), fall back to the covered prefix.
    const isMatched = matched && matched.size ? matched.has(i) : i < state.mic.wordPos;
    span.classList.toggle('word-matched', isMatched);
  });
}

// ---- Mic matching: sequence alignment, not greedy consumption ----
// The old matcher consumed spoken words greedily against a sliding
// window, which broke at different recitation PACES: a slow reciter's
// pauses and stumbles, or a fast reciter's whole-ayah-in-one-breath,
// produced phantom "wrong" words. Matching is now a token-level
// sequence alignment (Needleman–Wunsch edit distance, all costs 1)
// between the ayah's expected words and the ENTIRE committed spoken
// buffer, recomputed on every final result:
// - matched: expected indices aligned to an equal spoken word.
// - missed: expected indices aligned to a gap (the reciter skipped
//   them) — but only ever RECORDED once the reciter has demonstrably
//   moved past them (see recordMicMistakes' frontier rule), so words
//   simply not reached yet are never called mistakes.
// - wrongs: substitution pairs { heard, expectedIndex }.
// - Extra spoken words align to gaps on the spoken side (insertions)
//   and are never mistakes: repeats, stumbles and self-corrections all
//   land there, because "insert X, then match the right word" is
//   cheaper than "substitute X for the right word, then insert it".
// Comparison is alif-insensitive (looseWord): Uthmani spelling marks
// many long "a" sounds with a dagger alif that normalization strips
// (text reads العلمين) while speech recognition returns the spoken
// form with a full alif (العالمين) — without this, such words could
// never match and follow-along would stall on them.
// Two pace guards run before the alignment: adjacent spoken tokens
// that concatenate into exactly one expected word are merged
// (recognition splitting a long word into two finals), and a final
// token that is a strict prefix of the next unmatched expected word is
// treated as a word still being spoken and dropped for this pass.

function looseWord(word) {
  return String(word || '').replace(/ا/g, '');
}

function wordsMatch(expectedWord, spokenWord) {
  return expectedWord === spokenWord || looseWord(expectedWord) === looseWord(spokenWord);
}

function isStrictPrefixOf(part, whole) {
  if (!part || !whole || part.length >= whole.length) return false;
  return whole.startsWith(part) || looseWord(whole).startsWith(looseWord(part));
}

function mergeSplitTokens(expected, spoken) {
  const merged = [];
  for (let i = 0; i < spoken.length; i++) {
    if (i + 1 < spoken.length) {
      const joined = spoken[i] + spoken[i + 1];
      if (expected.some((word) => wordsMatch(word, joined))) {
        merged.push(joined);
        i += 1;
        continue;
      }
    }
    merged.push(spoken[i]);
  }
  return merged;
}

function alignAyahWords(expected, spoken) {
  const n = expected.length;
  const m = spoken.length;
  // dp[i][j] = edit distance between expected[:i] and spoken[:j].
  const dp = [];
  for (let i = 0; i <= n; i++) {
    dp.push(new Array(m + 1).fill(0));
    dp[i][0] = i;
  }
  for (let j = 0; j <= m; j++) dp[0][j] = j;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const subCost = wordsMatch(expected[i - 1], spoken[j - 1]) ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j - 1] + subCost, // match / substitution
        dp[i - 1][j] + 1, // expected word skipped (deletion)
        dp[i][j - 1] + 1 // extra spoken word (insertion)
      );
    }
  }
  // Traceback, preferring diagonal, then deletion, then insertion on
  // ties — this makes "insert + match" win over "substitute + insert"
  // for self-corrections, and "substitute" win over "insert + delete"
  // for a genuine wrong word followed by the correct next word.
  const matched = new Set();
  const missed = [];
  const wrongs = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0) {
      const subCost = wordsMatch(expected[i - 1], spoken[j - 1]) ? 0 : 1;
      if (dp[i][j] === dp[i - 1][j - 1] + subCost) {
        if (subCost === 0) matched.add(i - 1);
        else wrongs.push({ heard: spoken[j - 1], expectedIndex: i - 1 });
        i -= 1;
        j -= 1;
        continue;
      }
    }
    if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      missed.push(i - 1);
      i -= 1;
      continue;
    }
    // Insertion: an extra spoken word — never a mistake.
    j -= 1;
  }
  missed.reverse();
  wrongs.reverse();
  let lastMatched = -1;
  matched.forEach((index) => { if (index > lastMatched) lastMatched = index; });
  return {
    pointer: lastMatched + 1,
    matched,
    missed,
    wrongs,
    lastMatched
  };
}

// A reciter who stumbles often says the same word twice in a row.
// Left in the buffer, the repeat gets aligned as a substitution for a
// later word — the exact false "wrong letter" the owner reported. So
// consecutive duplicate spoken tokens are collapsed before aligning,
// unless the ayah itself repeats that word consecutively (then the
// repeat may be genuine recitation and is left for the alignment).
function collapseSpokenRepeats(expected, spoken) {
  const genuinelyRepeated = new Set();
  for (let i = 1; i < expected.length; i += 1) {
    if (expected[i] === expected[i - 1]) genuinelyRepeated.add(expected[i]);
  }
  if (!genuinelyRepeated.size && spoken.length < 2) return spoken;
  return spoken.filter((token, index) => (
    index === 0 || token !== spoken[index - 1] || genuinelyRepeated.has(token)
  ));
}

function analyzeTranscript(expected, spokenRaw) {
  const spoken = collapseSpokenRepeats(expected, mergeSplitTokens(expected, spokenRaw));
  let analysis = alignAyahWords(expected, spoken);
  if (spoken.length) {
    // A trailing token that is a strict prefix of the next unmatched
    // expected word is a word still being spoken (recognition split
    // it): drop it for this pass and realign, so it is not judged yet.
    const last = spoken[spoken.length - 1];
    const nextUnmatched = expected.findIndex((word, index) => !analysis.matched.has(index));
    if (nextUnmatched >= 0
      && !wordsMatch(expected[nextUnmatched], last)
      && isStrictPrefixOf(last, expected[nextUnmatched])) {
      analysis = alignAyahWords(expected, spoken.slice(0, -1));
    }
  }
  return analysis;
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
  const list = Array.from(spans);
  state.mic.mistakes.forEach((mistake) => {
    if (mistake.ayahIndex !== ayahIndex) return;
    // Address words by their absolute index (mushaf spans of an ayah
    // can start mid-ayah on a page); positional lookup is the fallback
    // for a plain ordered span list.
    const span = list.find((candidate) => Number(candidate.dataset.wordIndex) === mistake.expectedIndex)
      || list[mistake.expectedIndex];
    if (span) span.classList.add(mistake.type === 'missed' ? 'word-missed' : 'word-wrong');
  });
}

function applyMistakeStyling(ayahIndex) {
  const ayah = state.ayahs[ayahIndex];
  if (!ayah) return;
  applyMistakeClasses(ayahWordSpans(ayah.numberInSurah), ayahIndex);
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

// Record the mistakes from the latest alignment of the current ayah.
// FRONTIER RULE: an alignment entry (missed word or substitution) is
// only recorded once the reciter has demonstrably moved PAST it — i.e.
// its expected index is before the last matched index — because until
// then a slow reciter may simply not have reached it, or may still
// correct it. Entries at/past the frontier are held; when the ayah
// completes, processMicTranscript calls this with flush = true to
// record everything the final alignment found. The analysis indices
// are relative to the ayah slice being followed (see
// state.mic.startOffset), so they are translated back to absolute word
// indices here. A mistake already recorded for this ayah (same kind,
// same word, same heard word) is never recorded twice — that keeps the
// session count consistent when the reciter jumps away from an ayah
// and later returns to it, and when later finals re-align the buffer.
function recordMicMistakes(ayah, analysis, offset = 0, flush = false) {
  state.mic.committed = analysis;
  state.mic.lastAnalysis = analysis;
  const ayahIndex = state.mic.ayahIndex;
  const alreadyRecorded = (type, expectedIndex, heard) => state.mic.mistakes.some(
    (mistake) => mistake.ayahIndex === ayahIndex
      && mistake.type === type
      && mistake.expectedIndex === expectedIndex
      && mistake.heard === heard
  );
  let added = false;
  const record = (type, absolute, heard) => {
    if (alreadyRecorded(type, absolute, heard)) return;
    state.mic.mistakes.push({
      ayahIndex,
      ayahNumber: ayah.numberInSurah,
      type,
      expectedIndex: absolute,
      expected: ayah.micPairs[absolute] ? ayah.micPairs[absolute].raw : '',
      heard
    });
    added = true;
  };
  const furthestMatched = offset + analysis.lastMatched;
  const candidates = [];
  analysis.missed.forEach((index) => candidates.push({ type: 'missed', absolute: offset + index, heard: '' }));
  analysis.wrongs.forEach((wrong) => candidates.push({ type: 'wrong', absolute: offset + wrong.expectedIndex, heard: wrong.heard }));

  if (flush) {
    // The ayah is complete: everything the alignment found counts. Of
    // the mistakes held as pending from earlier passes: a pending
    // WRONG still counts (a wrong word that was said cannot be un-said
    // by a later correction), but a pending MISSED whose word the
    // reciter did eventually say is discarded — it was not missed.
    candidates.forEach((candidate) => record(candidate.type, candidate.absolute, candidate.heard));
    state.mic.pending
      .filter((entry) => entry.ayahIndex === ayahIndex)
      .forEach((entry) => {
        if (entry.type === 'missed' && analysis.matched.has(entry.expectedIndex - offset)) return;
        record(entry.type, entry.expectedIndex, entry.heard);
      });
    state.mic.pending = state.mic.pending.filter((entry) => entry.ayahIndex !== ayahIndex);
  } else {
    candidates.forEach((candidate) => {
      if (candidate.absolute < furthestMatched) {
        // The reciter has already moved past this word: it counts now.
        record(candidate.type, candidate.absolute, candidate.heard);
      } else if (analysis.matched.size > 0
        && !alreadyRecorded(candidate.type, candidate.absolute, candidate.heard)
        && !state.mic.pending.some((entry) => entry.ayahIndex === ayahIndex
          && entry.type === candidate.type
          && entry.expectedIndex === candidate.absolute
          && entry.heard === candidate.heard)) {
        // Not yet passed: hold as pending rather than recording — the
        // next words may still reframe it (self-correction, split
        // tokens), and a lone deviation at the frontier is exactly the
        // false positive the alignment rework exists to avoid.
        state.mic.pending.push({
          ayahIndex, type: candidate.type, expectedIndex: candidate.absolute, heard: candidate.heard
        });
      }
    });
    // A pending mistake the reciter has since moved past (a later word
    // matched) is real: commit it even if the newest alignment now
    // reads the stray token as an insertion.
    state.mic.pending = state.mic.pending.filter((entry) => {
      if (entry.ayahIndex !== ayahIndex) return true;
      // A pending MISSED whose word has now been matched was not
      // missed after all — the reciter just reached it late.
      if (entry.type === 'missed' && analysis.matched.has(entry.expectedIndex - offset)) return false;
      if (furthestMatched > entry.expectedIndex) {
        record(entry.type, entry.expectedIndex, entry.heard);
        return false;
      }
      return true;
    });
  }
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
  // from final results only, via sequence alignment (see above).
  const committed = analyzeTranscript(expected, state.mic.finalWords);
  recordMicMistakes(ayah, committed, offset, false);
  const preview = analyzeTranscript(expected, state.mic.finalWords.concat(state.mic.interimWords));

  // Highlight: the union of the words the committed transcript and the
  // live preview have matched; the pointer is the furthest position
  // either has covered.
  const matchedAbs = new Set();
  committed.matched.forEach((index) => matchedAbs.add(offset + index));
  preview.matched.forEach((index) => matchedAbs.add(offset + index));
  state.mic.matchedSet = matchedAbs;
  state.mic.wordPos = offset + Math.max(committed.pointer, preview.pointer);
  highlightMicWords();

  // Hifz combo: words the reciter has matched are revealed; missed
  // words stay hidden until tapped.
  if (state.hifz.on) {
    const spans = ayahWordSpans(ayah.numberInSurah);
    committed.matched.forEach((index) => {
      const absolute = offset + index;
      if (!isHifzWordRevealed(state.mic.ayahIndex, absolute)) {
        markHifzWordRevealed(state.mic.ayahIndex, absolute);
        const span = spans.find((candidate) => Number(candidate.dataset.wordIndex) === absolute)
          || spans[absolute];
        if (span) paintHifzSpan(span, state.mic.ayahIndex, absolute);
      }
    });
  }

  // Completion is computed from the committed alignment's coverage:
  // at least 70% of the ayah's words matched, or its last two words.
  const needed = Math.max(1, Math.ceil(expected.length * 0.7));
  const lastTwoMatched = expected.length >= 2
    && committed.matched.has(expected.length - 1)
    && committed.matched.has(expected.length - 2);
  if (committed.matched.size >= needed || lastTwoMatched) {
    // Flush any frontier-held mistakes from the final alignment before
    // advancing, so a wrong final word still counts.
    recordMicMistakes(ayah, committed, offset, true);
    completeMicAyah();
  }
}

function completeMicAyah() {
  const ayah = currentMicAyah();
  if (!ayah || !state.currentSurah) return;
  const card = document.getElementById(`ayah-${ayah.numberInSurah}`);
  if (card) card.classList.add('mic-complete');
  document.querySelectorAll(`.ayah-run[data-ayah="${ayah.numberInSurah}"]`)
    .forEach((run) => run.classList.add('mic-complete'));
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
  state.mic.lastAnalysis = null;
  state.mic.matchedSet = new Set();
  state.mic.pending = [];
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
  state.mic.lastAnalysis = null;
  state.mic.matchedSet = new Set();
  state.mic.pending = [];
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
  state.mic.lastAnalysis = null;
  state.mic.matchedSet = new Set();
  state.mic.pending = [];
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
    // Re-render: restores plain Arabic text, unless Hifz or Word-by-word
    // is on — those keep word spans (without mic styling).
    renderAyahs();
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

function computeNextPrayer(now = new Date()) {
  if (!state.prayer.todayTimes) return null;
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

function formatCountdownWords(ms) {
  if (ms < 60000) return 'less than a minute';
  const totalMinutes = Math.ceil(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours > 0) return `${hours}h ${minutes}m`;
  if (minutes > 0) return `${minutes}m`;
  return 'less than a minute';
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
  elements.prayerNextLabel.textContent = `Next: ${next.name}${next.tomorrow ? ' (tomorrow)' : ''} in ${formatCountdownWords(next.at - new Date())} · ${formatTime12h(next.at.getHours(), next.at.getMinutes())}`;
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
    text: 'The Edit recitation panel holds the listening settings. Pick from 13 reciters — Alafasy, Sheikh Yasser Al-Dosari, Husary, Minshawi, Abdul Basit and more. Your choice is remembered for next time.'
  },
  {
    view: 'reader',
    target: () => elements.playAllButton,
    title: 'Play all, at your pace',
    text: 'Play the whole surah with ayah-by-ayah highlighting, and use the Speed control in the Edit recitation panel to slow down to 0.5x or speed up to 4x.'
  },
  {
    view: 'reader',
    target: () => elements.repeatSelect,
    title: 'Repeat for memorization',
    text: 'In the Edit recitation panel, set any ayah to repeat up to 100 times — or choose a From–To range of ayahs and repeat the whole passage with Play range. Perfect for memorizing little by little.'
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
    // Recitation controls live in the Edit recitation panel — open it
    // so steps pointing at them land on a visible target.
    if (el && elements.recitationPanel.contains(el)) openRecitationPanel();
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
  closeRecitationPanel();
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
  resendSeconds: 0,
  syncedUserId: null,
  recoveryPending: false
};

function authRedirectUrl() {
  // Built from origin + pathname (never the current query/hash), so the
  // confirmation link returns to whichever domain actually served this
  // page — production, a preview deploy, or a local server alike.
  return `${window.location.origin}${window.location.pathname}`;
}

function cleanAuthUrl() {
  try {
    const url = new URL(window.location.href);
    let changed = false;
    ['code', 'type', 'error', 'error_code', 'error_description'].forEach((param) => {
      if (url.searchParams.has(param)) {
        url.searchParams.delete(param);
        changed = true;
      }
    });
    if (url.hash && /access_token|refresh_token|error|type=recovery/.test(url.hash)) {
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
    const description = search.get('error_description') || hash.get('error_description') || '';
    const code = search.get('error_code') || hash.get('error_code') || '';
    const error = search.get('error') || hash.get('error') || '';
    if (!description && !code && !error) return null;
    return { description, code, error };
  } catch (error) {
    return null;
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
  elements.resetView.hidden = true;
  elements.resetConfirm.hidden = true;
  elements.recoveryView.hidden = true;
  elements.forgotPasswordLink.hidden = mode !== 'signin';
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
  elements.resetView.hidden = true;
  elements.resetConfirm.hidden = true;
  elements.recoveryView.hidden = true;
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
    elements.resetView.hidden = true;
    elements.resetConfirm.hidden = true;
    elements.recoveryView.hidden = true;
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

/* ---------------- Forgot password / recovery ----------------
   Full loop: "Forgot password?" in the Sign-in tab → Reset view →
   supabase.auth.resetPasswordForEmail (the email is sent BY Supabase)
   → an anti-enumeration confirmation panel → the recovery link
   returns with type=recovery (and supabase-js fires PASSWORD_RECOVERY)
   → "Set a new password" view → supabase.auth.updateUser. The support
   address in the modal is a contact for help only — it never sends
   these emails (that would need custom SMTP, which is out of scope). */

function setResetMessage(message, options = {}) {
  elements.resetMessage.textContent = message || '';
  elements.resetMessage.classList.toggle('error', Boolean(options.error));
  elements.resetMessage.hidden = !message;
}

function showResetView(email = '') {
  authState.mode = 'reset';
  elements.accountTitle.textContent = 'Reset password';
  elements.accountSetup.hidden = true;
  elements.authTabs.hidden = true;
  elements.authForm.hidden = true;
  elements.verifyAlert.hidden = true;
  elements.accountDetails.hidden = true;
  elements.resetConfirm.hidden = true;
  elements.recoveryView.hidden = true;
  elements.resetView.hidden = false;
  if (email) elements.resetEmail.value = email;
  setResetMessage('');
}

function showResetConfirmation() {
  elements.resetView.hidden = true;
  elements.resetConfirm.hidden = false;
}

async function handleResetSubmit(event) {
  event.preventDefault();
  if (!authState.client) return;
  const email = elements.resetEmail.value.trim();
  if (!email) {
    setResetMessage('Please enter your email address.', { error: true });
    return;
  }
  elements.resetSubmit.disabled = true;
  try {
    await authState.client.auth.resetPasswordForEmail(email, {
      redirectTo: authRedirectUrl()
    });
  } catch (error) {
    // Deliberately ignored: the confirmation panel below is shown
    // either way, so the response never reveals whether an account
    // exists for the email (anti-enumeration).
  } finally {
    elements.resetSubmit.disabled = false;
  }
  authState.pendingEmail = email;
  storageSet(AUTH_EMAIL_KEY, email);
  showResetConfirmation();
}

function isRecoveryCallback() {
  try {
    const search = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    return search.get('type') === 'recovery' || hash.get('type') === 'recovery';
  } catch (error) {
    return false;
  }
}

function setRecoveryMessage(message, options = {}) {
  elements.recoveryMessage.textContent = message || '';
  elements.recoveryMessage.classList.toggle('error', Boolean(options.error));
  elements.recoveryMessage.hidden = !message;
}

function updateRecoveryPasswordHint() {
  const password = elements.recoveryPassword.value;
  if (!password) {
    elements.recoveryPasswordHint.textContent = 'Use at least 8 characters with a mix of letters, numbers, and symbols.';
    return;
  }
  elements.recoveryPasswordHint.replaceChildren();
  const label = document.createTextNode('Password strength: ');
  const value = document.createElement('strong');
  value.textContent = passwordStrengthLabel(password);
  const tip = document.createTextNode(' — a longer password with numbers and symbols is stronger.');
  elements.recoveryPasswordHint.append(label, value, tip);
}

function showRecoveryView() {
  authState.recoveryPending = true;
  elements.accountOverlay.hidden = false;
  elements.accountTitle.textContent = 'Set a new password';
  elements.accountSetup.hidden = true;
  elements.authTabs.hidden = true;
  elements.authForm.hidden = true;
  elements.verifyAlert.hidden = true;
  elements.accountDetails.hidden = true;
  elements.resetView.hidden = true;
  elements.resetConfirm.hidden = true;
  elements.recoveryView.hidden = false;
  elements.recoveryForm.hidden = false;
  elements.recoverySuccess.hidden = true;
  setRecoveryMessage('');
  updateRecoveryPasswordHint();
}

async function handleRecoverySubmit(event) {
  event.preventDefault();
  if (!authState.client) return;
  const password = elements.recoveryPassword.value;
  const confirmation = elements.recoveryPasswordConfirm.value;
  if (!password || password.length < 8) {
    setRecoveryMessage('Please use at least 8 characters for your new password.', { error: true });
    return;
  }
  if (password !== confirmation) {
    setRecoveryMessage('The two passwords do not match.', { error: true });
    return;
  }
  elements.recoverySubmit.disabled = true;
  setRecoveryMessage('');
  try {
    const { data, error } = await authState.client.auth.updateUser({ password });
    if (error) throw error;
    if (data && data.user) authState.user = data.user;
    authState.recoveryPending = false;
    // Signed in normally with the new password: refresh the header
    // state without a reload, clear the recovery params from the URL,
    // and pull this account's bookmarks in.
    renderAuthUi();
    cleanAuthUrl();
    if (authState.user) syncBookmarksOnSignIn();
    elements.recoveryForm.hidden = true;
    elements.recoverySuccess.hidden = false;
  } catch (error) {
    setRecoveryMessage(friendlyAuthError(error), { error: true });
  } finally {
    elements.recoverySubmit.disabled = false;
  }
}

function friendlyAuthError(error) {
  // Surface Supabase's EXACT error message — a generic "something went
  // wrong" hides the actual problem (wrong password, expired link,
  // unconfirmed email…) from the person who needs to act on it.
  if (error && error.message) return error.message;
  if (error && error.code) return String(error.code);
  if (typeof error === 'string' && error) return error;
  return 'Unknown authentication error.';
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
  // Remember the email (for the resend flow, including when a
  // confirmation link brings the user back with an error in the URL).
  authState.pendingEmail = email;
  storageSet(AUTH_EMAIL_KEY, email);
  try {
    if (authState.mode === 'signup') {
      const { data, error } = await authState.client.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: authRedirectUrl() }
      });
      if (error) throw error;
      if (data && data.session) {
        // Confirmation off or already confirmed: signed in straight
        // away — refresh the header state without a page reload.
        authState.user = data.user || (data.session && data.session.user) || null;
        renderAuthUi();
        closeAccountModal();
      } else {
        // Email confirmation is on: no session until the link is clicked.
        showVerifyAlert(email);
      }
    } else {
      const { data, error } = await authState.client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      authState.user = (data && data.user) || authState.user;
      renderAuthUi();
      closeAccountModal();
      // Pull this account's bookmarks in (merge + upload local ones).
      syncBookmarksOnSignIn();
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
  authState.syncedUserId = null;
  renderAuthUi();
  renderBookmarksList();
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
      // Capture the recovery flag BEFORE cleanAuthUrl strips it.
      const recovery = isRecoveryCallback();
      authState.user = data && data.session ? data.session.user : null;
      renderAuthUi();
      cleanAuthUrl();
      if (authState.user) syncBookmarksOnSignIn();
      // Recovery landing (hash-based session): the link returned with
      // type=recovery and a session — go straight to setting a new
      // password. (The PKCE ?code= exchange lands via the
      // PASSWORD_RECOVERY event below.)
      if (recovery && authState.user) showRecoveryView();
    })
    .catch(() => cleanAuthUrl());

  authState.client.auth.onAuthStateChange((_event, session) => {
    const wasSignedOut = !authState.user;
    authState.user = session ? session.user : null;
    renderAuthUi();
    if (session) {
      cleanAuthUrl();
      if (wasSignedOut) syncBookmarksOnSignIn();
    }
    if (_event === 'PASSWORD_RECOVERY') showRecoveryView();
  });

  const authError = readAuthErrorFromUrl();
  if (authError) {
    openAccountModal('signin');
    // Show the provider's exact wording, never a paraphrase.
    setAuthMessage(authError.description || authError.code || authError.error, { error: true });
    // A failed or expired confirmation link lands here (otp_expired,
    // access_denied, …): instead of failing silently, show the
    // verification alert so a FRESH confirmation email can be sent
    // with its Resend button.
    const email = authState.pendingEmail
      || storageGet(AUTH_EMAIL_KEY)
      || (elements.authEmail ? elements.authEmail.value.trim() : '');
    if (email) showVerifyAlert(email);
    // An expired or invalid RECOVERY link lands here too: alongside
    // the confirmation resend above, offer a fresh recovery link —
    // show the Reset view (prefilled) so a new link can be sent.
    elements.resetView.hidden = false;
    if (email && !elements.resetEmail.value) elements.resetEmail.value = email;
    cleanAuthUrl();
  }
}

/* ---------------- Search the translation (Quran.com API) ----------------
   Verified live: GET /v4/search?q={query}&size=20&page=1 returns
   { search: { total_results, results: [{ verse_key, text,
   translations: [{ text, name }] }] } }, where the translation text
   wraps matches in <em> tags. Snippets are rebuilt as DOM nodes (the
   <em> segments become <strong>) — remote HTML is never injected. */

function setSearchStatus(message) {
  elements.quranSearchStatus.textContent = message || '';
}

function buildSnippetNodes(container, text) {
  const parts = String(text || '').split(/<\/?em>/i);
  parts.forEach((part, index) => {
    if (!part) return;
    if (index % 2 === 1) {
      const strong = document.createElement('strong');
      strong.textContent = part;
      container.append(strong);
    } else {
      container.append(document.createTextNode(part));
    }
  });
}

function renderSearchResults(results, query, total) {
  elements.quranSearchResults.replaceChildren();
  if (!results.length) {
    setSearchStatus(`No matches for “${query}” in the English translation.`);
    return;
  }
  const totalCount = Number.isFinite(total) ? total : results.length;
  setSearchStatus(`${totalCount} match${totalCount === 1 ? '' : 'es'} for “${query}”${totalCount > results.length ? ` — showing the first ${results.length}` : ''}.`);
  results.forEach((result) => {
    const [surahNumber, ayahNumber] = String(result.verse_key || '').split(':').map(Number);
    if (!Number.isInteger(surahNumber) || !Number.isInteger(ayahNumber)) return;
    const surah = state.surahs.find((item) => item.number === surahNumber);
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'search-result';

    const head = document.createElement('span');
    head.className = 'search-result-head';
    head.textContent = `${surah ? surah.englishName : `Surah ${surahNumber}`} · ${surahNumber}:${ayahNumber}`;

    const snippet = document.createElement('span');
    snippet.className = 'search-result-snippet';
    const translation = (result.translations || [])[0];
    buildSnippetNodes(snippet, translation ? translation.text : '');

    item.append(head, snippet);
    // openSurah positions page mode on the ayah's page and scrolls to it.
    item.addEventListener('click', () => openSurah(surahNumber, ayahNumber));
    elements.quranSearchResults.append(item);
  });
}

async function handleQuranSearch(event) {
  event.preventDefault();
  const query = elements.quranSearchInput.value.trim();
  if (!query) {
    setSearchStatus('Type a word or topic to search the English translation.');
    return;
  }
  setSearchStatus('Searching…');
  elements.quranSearchResults.replaceChildren();
  try {
    const response = await fetch(`${QURAN_API_BASE}/search?q=${encodeURIComponent(query)}&size=20&page=1`);
    if (!response.ok) throw new Error(`Request failed with ${response.status}`);
    const payload = await response.json();
    const search = (payload && payload.search) || {};
    renderSearchResults(search.results || [], query, search.total_results);
  } catch (error) {
    setSearchStatus('Search could not be completed — check your connection and try again.');
  }
}

/* ---------------- Ayah of the Day + share image ----------------
   The pick is deterministic: an FNV-1a hash of the local date string
   (YYYY-MM-DD) modulo the total ayah count (6236), walked across the
   surah ayah-counts — so it changes daily, is the same all day, and
   needs no server. The ayah itself is fetched once from AlQuran
   Cloud's global ayah endpoint. */

function dailyDateString(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function hashDateString(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function dailyAyahRef(dateString) {
  const total = state.surahs.reduce((sum, surah) => sum + surah.numberOfAyahs, 0);
  if (!total) return null;
  let index = hashDateString(dateString) % total;
  let global = 0;
  for (const surah of state.surahs) {
    if (index < surah.numberOfAyahs) {
      return { surah: surah.number, ayah: index + 1, global: global + index + 1 };
    }
    index -= surah.numberOfAyahs;
    global += surah.numberOfAyahs;
  }
  return null;
}

async function loadDailyAyah() {
  if (!state.surahs.length || state.dailyAyah) return;
  const ref = dailyAyahRef(dailyDateString());
  if (!ref) return;
  try {
    const editions = await fetchJson(`${API_BASE}/ayah/${ref.global}/editions/quran-uthmani,en.sahih`);
    if (!Array.isArray(editions) || editions.length < 2) return;
    state.dailyAyah = {
      surah: ref.surah,
      ayah: ref.ayah,
      arabic: editions[0].text || '',
      translation: editions[1].text || ''
    };
    renderDailyAyah();
  } catch (error) {
    // The card simply stays hidden if the ayah cannot be fetched.
  }
}

function renderDailyAyah() {
  const daily = state.dailyAyah;
  if (!daily) return;
  const surah = state.surahs.find((item) => item.number === daily.surah);
  elements.dailyAyahArabic.textContent = daily.arabic;
  elements.dailyAyahTranslation.textContent = daily.translation;
  elements.dailyAyahRef.textContent = `Surah ${daily.surah}${surah ? ` · ${surah.englishName}` : ''} — Ayah ${daily.ayah}`;
  elements.dailyAyahCard.hidden = false;
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(test).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  return lines;
}

async function shareDailyAyahImage() {
  const daily = state.dailyAyah;
  if (!daily) return;
  const surah = state.surahs.find((item) => item.number === daily.surah);
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Emerald-and-gold card in the site's colors; the only image is the
  // site's own logo, drawn when it loads (skipped silently otherwise).
  ctx.fillStyle = '#0a1a14';
  ctx.fillRect(0, 0, 1080, 1080);
  const glow = ctx.createRadialGradient(540, 260, 60, 540, 540, 920);
  glow.addColorStop(0, 'rgba(34,116,78,0.55)');
  glow.addColorStop(1, 'rgba(6,17,13,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1080, 1080);
  ctx.strokeStyle = '#d6b75e';
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, 1008, 1008);
  ctx.strokeStyle = 'rgba(214,183,94,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, 976, 976);

  try {
    const logo = new Image();
    await new Promise((resolve, reject) => {
      logo.onload = resolve;
      logo.onerror = reject;
      logo.src = 'logo.webp';
    });
    ctx.drawImage(logo, 470, 84, 140, 140);
  } catch (error) {
    // No logo on the card — the design works without it.
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f0d488';
  ctx.font = '600 34px Manrope, sans-serif';
  ctx.fillText('AYAH OF THE DAY', 540, 292);

  ctx.fillStyle = '#fffdf4';
  ctx.font = '62px "Amiri Quran", serif';
  const arabicLines = wrapCanvasText(ctx, daily.arabic, 860).slice(0, 5);
  let y = 420;
  arabicLines.forEach((line) => {
    ctx.fillText(line, 540, y);
    y += 104;
  });

  ctx.fillStyle = '#dfe7d8';
  ctx.font = '33px Manrope, sans-serif';
  const translationLines = wrapCanvasText(ctx, daily.translation, 840).slice(0, 5);
  y += 26;
  translationLines.forEach((line) => {
    ctx.fillText(line, 540, y);
    y += 50;
  });

  ctx.fillStyle = '#f0d488';
  ctx.font = '700 36px Manrope, sans-serif';
  ctx.fillText(`Surah ${daily.surah}${surah ? ` · ${surah.englishName}` : ''} — Ayah ${daily.ayah}`, 540, 950);
  ctx.fillStyle = '#aebba9';
  ctx.font = '600 28px Manrope, sans-serif';
  ctx.fillText('Al-Quran Al Ghani', 540, 996);

  const blob = await new Promise((resolve) => {
    if (typeof canvas.toBlob === 'function') canvas.toBlob(resolve, 'image/png');
    else resolve(null);
  });
  if (!blob) return;

  const fileName = 'ayah-of-the-day.png';
  if (typeof navigator !== 'undefined' && navigator.share && typeof navigator.canShare === 'function') {
    try {
      const file = new File([blob], fileName, { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Ayah of the Day — Al-Quran Al Ghani' });
        return;
      }
    } catch (error) {
      // Share dismissed or unsupported: fall through to the download.
    }
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/* ---------------- PWA: service worker + offline audio ----------------
   The service worker (sw.js) is a pure enhancement: registration
   failures are swallowed and the site works exactly as before without
   it. "Download audio" stores the open surah's per-ayah MP3s (for the
   current reciter, on the plain player's sources) in a dedicated
   Cache Storage bucket; the service worker serves those URLs
   cache-first, so Play-all works offline for downloaded surahs. */

const AUDIO_CACHE_NAME = 'alquran-audio-v1';

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  try {
    const registration = navigator.serviceWorker.register('sw.js');
    if (registration && typeof registration.catch === 'function') {
      registration.catch(() => {});
    }
  } catch (error) {
    // Service workers are optional; never break the site over one.
  }
}

function surahAudioUrls() {
  return state.ayahs.map((ayah) => ayah.audio).filter(Boolean);
}

async function isSurahAudioDownloaded() {
  if (!('caches' in window)) return false;
  const urls = surahAudioUrls();
  if (!urls.length) return false;
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME);
    return Boolean(await cache.match(urls[0]));
  } catch (error) {
    return false;
  }
}

async function updateDownloadUi() {
  const button = elements.downloadAudioButton;
  if (!button) return;
  if (!state.currentSurah || !state.ayahs.length) {
    button.disabled = true;
    return;
  }
  button.disabled = state.audioDownloads.busy;
  const downloaded = await isSurahAudioDownloaded();
  button.textContent = downloaded ? '🗑 Remove downloaded audio' : '⬇ Download audio';
  button.dataset.downloaded = String(downloaded);
  if (!state.audioDownloads.busy) {
    elements.downloadStatus.textContent = downloaded ? 'Audio saved for offline listening.' : '';
  }
}

async function handleDownloadAudio() {
  if (!state.currentSurah || state.audioDownloads.busy) return;
  if (!('caches' in window)) {
    elements.downloadStatus.textContent = 'Offline downloads are not supported in this browser.';
    return;
  }
  const urls = surahAudioUrls();
  if (!urls.length) return;
  const downloaded = await isSurahAudioDownloaded();
  state.audioDownloads.busy = true;
  updateDownloadUi();
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME);
    if (downloaded) {
      for (const url of urls) {
        // eslint-disable-next-line no-await-in-loop
        await cache.delete(url);
      }
      elements.downloadStatus.textContent = 'Downloaded audio removed.';
    } else {
      let done = 0;
      for (const url of urls) {
        // no-cors fetch + put: the AlQuran Cloud CDN sends no CORS
        // headers, so a plain cache.add() would refuse its files; an
        // opaque response still plays fine in the plain <audio> player.
        // eslint-disable-next-line no-await-in-loop
        const response = await fetch(url, { mode: 'no-cors' });
        // eslint-disable-next-line no-await-in-loop
        await cache.put(url, response);
        done += 1;
        elements.downloadStatus.textContent = `Downloading audio… ${done}/${urls.length}`;
      }
      elements.downloadStatus.textContent = 'Audio saved — this surah now plays offline.';
    }
  } catch (error) {
    elements.downloadStatus.textContent = 'Download did not finish — check your connection and try again.';
  } finally {
    state.audioDownloads.busy = false;
    updateDownloadUi();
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
    // The Indo-Pak typesetting is computed from the font size.
    if (state.mushaf === 'indopak' && state.currentSurah && state.ayahs.length) renderAyahs();
  });
  elements.fontIncrease.addEventListener('click', () => {
    state.fontScale = Math.round((state.fontScale + 0.1) * 10) / 10;
    applyFontScale();
    if (state.mushaf === 'indopak' && state.currentSurah && state.ayahs.length) renderAyahs();
  });
  elements.translationToggle.addEventListener('change', () => setTranslationVisible(elements.translationToggle.checked));
  elements.playAllButton.addEventListener('click', togglePlayAll);
  if (elements.pauseResumeButton) {
    elements.pauseResumeButton.addEventListener('click', togglePauseResume);
  }
  elements.editRecitationButton.addEventListener('click', toggleRecitationPanel);
  elements.recitationClose.addEventListener('click', closeRecitationPanel);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && recitationPanelState.open) closeRecitationPanel();
  });
  elements.playRangeButton.addEventListener('click', toggleRangePlayback);
  elements.stopAudioButton.addEventListener('click', stopAudio);
  elements.reciterSelect.addEventListener('change', handleReciterChange);
  elements.repeatSelect.addEventListener('change', handleRepeatChange);
  elements.rangeFrom.addEventListener('change', () => handleRangeChange('from'));
  elements.rangeTo.addEventListener('change', () => handleRangeChange('to'));
  elements.speedSelect.addEventListener('change', handleSpeedChange);
  if (elements.loopToggle) elements.loopToggle.addEventListener('change', handleLoopChange);
  if (elements.sleepSelect) elements.sleepSelect.addEventListener('change', handleSleepChange);
  if (elements.juzSelect) elements.juzSelect.addEventListener('change', handleJuzChange);
  if (elements.pageJumpForm) elements.pageJumpForm.addEventListener('submit', handlePageJump);
  if (elements.themeToggle) elements.themeToggle.addEventListener('click', handleThemeToggle);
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
  elements.translationSelect.addEventListener('change', handleTranslationChange);
  elements.hifzToggle.addEventListener('click', () => setHifzOn(!state.hifz.on));
  elements.hifzLevel.addEventListener('change', handleHifzLevelChange);
  elements.hifzRevealAll.addEventListener('click', revealAllHifz);
  elements.hifzHideAll.addEventListener('click', hideAllHifz);
  elements.wbwToggle.addEventListener('change', () => setWbwOn(elements.wbwToggle.checked));
  elements.downloadAudioButton.addEventListener('click', handleDownloadAudio);
  elements.quranSearchForm.addEventListener('submit', handleQuranSearch);
  elements.dailyAyahOpen.addEventListener('click', () => {
    if (state.dailyAyah) openSurah(state.dailyAyah.surah, state.dailyAyah.ayah);
  });
  elements.dailyAyahShare.addEventListener('click', shareDailyAyahImage);
  if (elements.randomAyahButton) elements.randomAyahButton.addEventListener('click', openRandomAyah);
  if (elements.exportBookmarksButton) elements.exportBookmarksButton.addEventListener('click', downloadBookmarks);
  if (elements.goToAyahForm) elements.goToAyahForm.addEventListener('submit', handleGoToAyah);
  if (elements.goToAyahInput) {
    elements.goToAyahInput.addEventListener('input', handleJumpInput);
    elements.goToAyahInput.addEventListener('focus', renderJumpSuggestions);
    elements.goToAyahInput.addEventListener('keydown', handleJumpKeydown);
    elements.goToAyahInput.addEventListener('blur', () => {
      window.setTimeout(hideJumpSuggestions, 150);
    });
  }
  document.addEventListener('keydown', handleReaderKeys);
  window.addEventListener('hashchange', openDeepLinkIfAny);
  document.addEventListener('click', (event) => {
    if (elements.wordTip && !elements.wordTip.hidden
      && event.target instanceof Element
      && !event.target.closest('#wordTip')
      && !event.target.closest('.word')) {
      hideWbwPopup();
    }
  });
  // Word hover tip: delegated over the whole ayah list (card list
  // and mushaf pages alike). Moving onto a word floats its tip;
  // leaving the word hides it.
  elements.ayahList.addEventListener('mouseover', (event) => {
    if (!wordTipEnabled()) return;
    const span = event.target instanceof Element ? event.target.closest('.word') : null;
    if (!span || !elements.ayahList.contains(span) || span === wordTipSpan) return;
    const info = wordSpanInfo(span);
    if (info) showWordTip(span, info.ayahIndex, info.wordIndex);
  });
  elements.ayahList.addEventListener('mouseout', (event) => {
    if (!wordTipSpan) return;
    const span = event.target instanceof Element ? event.target.closest('.word') : null;
    if (span && span === wordTipSpan && !span.contains(event.relatedTarget)) hideWordTip();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hideWbwPopup();
  });
  elements.tafsirToggle.addEventListener('change', () => setTafsirOn(elements.tafsirToggle.checked));
  elements.tafsirSelect.addEventListener('change', handleTafsirSourceChange);
  [elements.audioPlayer, elements.echoPlayer].forEach((player) => {
    if (!player) return;
    player.addEventListener('play', updatePlaybackUi);
    player.addEventListener('pause', updatePlaybackUi);
    player.addEventListener('ended', () => {
      if (player === activePlayer()) handleAudioEnded();
    });
    player.addEventListener('timeupdate', () => maybeEarlyPageTurn(player));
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
  elements.forgotPasswordLink.addEventListener('click', () => {
    showResetView(elements.authEmail.value.trim());
  });
  elements.resetForm.addEventListener('submit', handleResetSubmit);
  elements.resetBackButton.addEventListener('click', () => showAuthForm('signin'));
  elements.resetDoneButton.addEventListener('click', () => showAuthForm('signin'));
  elements.recoveryForm.addEventListener('submit', handleRecoverySubmit);
  elements.recoveryPassword.addEventListener('input', updateRecoveryPasswordHint);
  elements.recoveryPasswordToggle.addEventListener('click', () => {
    const showing = elements.recoveryPassword.type === 'text';
    elements.recoveryPassword.type = showing ? 'password' : 'text';
    elements.recoveryPasswordToggle.textContent = showing ? 'Show' : 'Hide';
    elements.recoveryPasswordToggle.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
  });
  elements.recoveryContinueButton.addEventListener('click', closeAccountModal);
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

  elements.translationSelect.replaceChildren();
  TRANSLATIONS.forEach((translation) => {
    const option = document.createElement('option');
    option.value = translation.id;
    option.textContent = translation.label;
    elements.translationSelect.append(option);
  });
  elements.translationSelect.value = state.translationEdition;

  elements.repeatSelect.value = String(state.repeatCount);
  elements.speedSelect.value = String(state.speed);
  if (elements.loopToggle) elements.loopToggle.checked = state.loopSurah;
  if (elements.sleepSelect) elements.sleepSelect.value = state.sleepChoice;
  if (elements.juzSelect) {
    elements.juzSelect.replaceChildren();
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Go to juz…';
    elements.juzSelect.append(placeholder);
    JUZ_STARTS.forEach((start, index) => {
      const option = document.createElement('option');
      option.value = String(index + 1);
      option.textContent = `Juz ${index + 1} · ${start[0]}:${start[1]}`;
      elements.juzSelect.append(option);
    });
    elements.juzSelect.value = '';
  }
  elements.tafsirSelect.value = String(state.tafsirId);
  elements.tafsirToggle.checked = state.tafsirOn;
}

/* ------------------------------------------------------------------ */
/* Al Ghani Muslim AI — floating popup assistant.                     */
/* Source-backed mode (no key): ConnectorBay Quran REST returns       */
/* cited Quran/Hadith/tafsir text; we render it, never invent it.     */
/* Optional conversational mode: /api/muslim-ai (Akhi.ai) when the    */
/* API key env var is set in Vercel. No key ever lives here.          */
/* ------------------------------------------------------------------ */

const MAI_CONNECTOR_BASE = 'https://quran.connectorbay.com/v1/tools';
const MAI_CHAT_KEY = 'alquran_muslim_ai_chat';
const MAI_SUGGESTIONS = [
  'Show 9:118',
  'Tafsir of Ayat al-Kursi',
  'Verses about patience',
  'Hadith about intentions',
  'Verse of the day',
  'Names of Allah'
];
const maiState = {
  open: false,
  busy: false,
  configured: null, // null = unknown, true = Akhi, false = source mode
  history: [], // { role: 'user'|'assistant', text }
  els: {}
};

function maiEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function maiSaveChat() {
  try {
    storageSet(MAI_CHAT_KEY, JSON.stringify(maiState.history.slice(-30)));
  } catch (error) { /* storage is best-effort */ }
}

function maiLoadChat() {
  try {
    const saved = JSON.parse(storageGet(MAI_CHAT_KEY) || '[]');
    if (Array.isArray(saved)) {
      maiState.history = saved.filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string').slice(-30);
    }
  } catch (error) { maiState.history = []; }
}

function maiScrollToEnd() {
  const box = maiState.els.messages;
  if (box) box.scrollTop = box.scrollHeight;
}

function maiAddMessage(role, contentNode, plainText) {
  const wrap = maiEl('div', `mai-msg mai-msg-${role}`);
  if (role === 'assistant') {
    const avatar = maiEl('span', 'mai-avatar', '☪');
    avatar.setAttribute('aria-hidden', 'true');
    wrap.appendChild(avatar);
  }
  const bubble = maiEl('div', 'mai-bubble');
  if (typeof contentNode === 'string') bubble.textContent = contentNode;
  else bubble.appendChild(contentNode);
  wrap.appendChild(bubble);
  maiState.els.messages.appendChild(wrap);
  if (plainText != null) {
    maiState.history.push({ role, text: String(plainText).slice(0, 4000) });
    maiSaveChat();
  }
  maiScrollToEnd();
  return wrap;
}

function maiSetStatus(text) {
  if (maiState.els.status) maiState.els.status.textContent = text;
}

function maiModeStatus() {
  if (maiState.configured === true) maiSetStatus('Akhi Muslim AI · cited sources for verses & hadith');
  else if (maiState.configured === false) maiSetStatus('Source-backed mode · Quran & Hadith with references');
  else maiSetStatus('Checking assistant…');
}

async function maiCheckConfigured() {
  if (maiState.configured !== null) { maiModeStatus(); return; }
  try {
    const res = await maiFetchWithTimeout('/api/muslim-ai', { method: 'GET' }, 6000);
    const data = await res.json().catch(() => ({}));
    maiState.configured = Boolean(data && data.configured);
  } catch (error) {
    maiState.configured = false;
  }
  maiModeStatus();
}

function maiFetchWithTimeout(url, options, ms) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), ms || 15000) : null;
  return fetch(url, Object.assign({}, options, controller ? { signal: controller.signal } : {}))
    .finally(() => { if (timer) clearTimeout(timer); });
}

async function maiConnector(tool, body) {
  const res = await maiFetchWithTimeout(`${MAI_CONNECTOR_BASE}/${tool}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body || {})
  }, 20000);
  const data = await res.json().catch(() => null);
  if (!res.ok || !data || data.ok === false) {
    throw new Error((data && data.error && data.error.message) || `Source request failed (${res.status})`);
  }
  return data;
}

/* ---------- answer card builders (textContent only: no raw HTML) --- */

function maiCapText(parent, text, limit, className) {
  const clean = String(text || '').trim();
  const p = maiEl('p', className || 'mai-text');
  if (clean.length <= limit) {
    p.textContent = clean;
    parent.appendChild(p);
    return;
  }
  p.textContent = `${clean.slice(0, limit).trim()}…`;
  const btn = maiEl('button', 'mai-more', 'Read more');
  btn.type = 'button';
  btn.addEventListener('click', () => {
    const expanded = btn.dataset.expanded === '1';
    p.textContent = expanded ? `${clean.slice(0, limit).trim()}…` : clean;
    btn.textContent = expanded ? 'Read more' : 'Show less';
    btn.dataset.expanded = expanded ? '' : '1';
  });
  parent.appendChild(p);
  parent.appendChild(btn);
}

function maiOpenButton(surah, ayah) {
  const btn = maiEl('button', 'mai-open-btn', `Open ${surah}:${ayah} in reader`);
  btn.type = 'button';
  btn.addEventListener('click', () => {
    if (window.innerWidth < 640) maiToggle(false);
    openSurah(surah, ayah);
  });
  return btn;
}

function maiCard(title) {
  const card = maiEl('div', 'mai-card');
  if (title) card.appendChild(maiEl('div', 'mai-card-title', title));
  return card;
}

function maiVerseCard(data) {
  const frag = document.createDocumentFragment();
  const surah = data.surah || {};
  const editions = data.editions || {};
  const translator = Object.values(editions)[0] || 'Saheeh International';
  (data.verses || []).slice(0, 10).forEach((verse) => {
    const card = maiCard(`${verse.ref} · Surah ${surah.name || ''}${surah.name_arabic ? ` · ${surah.name_arabic}` : ''}`);
    if (verse.arabic) {
      const ar = maiEl('p', 'mai-arabic', verse.arabic);
      ar.dir = 'rtl';
      ar.lang = 'ar';
      card.appendChild(ar);
    }
    const translation = verse['en.sahih'] || verse.translation || verse.text || '';
    if (translation) maiCapText(card, translation, 700);
    card.appendChild(maiEl('div', 'mai-cite', `Quran ${verse.ref} · translation: ${translator}`));
    const parts = String(verse.ref).split(':').map(Number);
    if (parts.length === 2 && parts.every(Number.isFinite)) card.appendChild(maiOpenButton(parts[0], parts[1]));
    frag.appendChild(card);
  });
  return frag;
}

function maiSearchQuranCard(data, heading) {
  const frag = document.createDocumentFragment();
  frag.appendChild(maiEl('p', 'mai-text', heading || `Verses mentioning “${data.query}” (${data.total} found, showing ${(data.verses || []).length}):`));
  (data.verses || []).slice(0, 5).forEach((verse) => {
    const card = maiCard(`${verse.ref} · ${verse.surah || ''}`);
    maiCapText(card, verse.text, 500);
    card.appendChild(maiEl('div', 'mai-cite', `Quran ${verse.ref} · translation: Saheeh International`));
    if (verse.surah_number && verse.verse) card.appendChild(maiOpenButton(verse.surah_number, verse.verse));
    frag.appendChild(card);
  });
  return frag;
}

function maiHadithCard(data, heading) {
  const frag = document.createDocumentFragment();
  const hadiths = (data.hadiths || []).slice(0, 3);
  frag.appendChild(maiEl('p', 'mai-text', heading || `Hadith mentioning “${data.query}” (showing ${hadiths.length}):`));
  hadiths.forEach((hadith) => {
    const card = maiCard(`${hadith.collection} ${hadith.number}`);
    maiCapText(card, hadith.text, 650);
    const grade = Array.isArray(hadith.grades) && hadith.grades.length
      ? hadith.grades.map((g) => `${g.name || g.grader || ''}: ${g.grade || ''}`.trim()).join('; ')
      : (typeof hadith.grades === 'string' ? hadith.grades : '');
    card.appendChild(maiEl('div', 'mai-cite', `${hadith.collection}, Hadith ${hadith.number}${grade ? ` · ${grade}` : ''}`));
    if (hadith.url && /^https:\/\/sunnah\.com\//.test(hadith.url)) {
      const link = maiEl('a', 'mai-open-btn mai-link-btn', 'Read on sunnah.com');
      link.href = hadith.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      card.appendChild(link);
    }
    frag.appendChild(card);
  });
  return frag;
}

function maiScholarNote() {
  return maiEl('p', 'mai-note', 'This is source-backed reference, not a fatwa. For rulings, please consult a qualified scholar.');
}

/* ------------------------- intent routing ------------------------- */

function maiExtractRef(query) {
  const q = query.toLowerCase();
  if (/ayat\s*(al|ul)?[-\s]?kursi|ayatul kursi/.test(q)) return { surah: 2, ayah: 255, end: null };
  let match = query.match(/(\d{1,3})\s*[:.]\s*(\d{1,3})(?:\s*[-–—]\s*(\d{1,3}))?/);
  if (match) return { surah: Number(match[1]), ayah: Number(match[2]), end: match[3] ? Number(match[3]) : null };
  // "Yasin 1-5" / "Taubah 118"
  match = query.match(/^(.+?)\s+(\d{1,3})(?:\s*[-–—]\s*(\d{1,3}))?\s*$/);
  if (match && typeof matchSurahByName === 'function') {
    const surah = matchSurahByName(match[1].replace(/^(show|read|open|verse|ayah|ayat)\s+/i, ''));
    if (surah) return { surah: surah.number, ayah: Number(match[2]), end: match[3] ? Number(match[3]) : null };
  }
  return null;
}

function maiKeywords(query) {
  const stop = new Set(('what does islam say about the a an in of to is are how why when who whom which can i we you he she they it this that for and or with from on at be do does did should would could tell me please explain meaning verse verses ayah ayat quran hadith sunnah prophet muhammad allah god muslim islamic ruling rule fatwa').split(' '));
  return query.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/)
    .filter((word) => word.length > 2 && !stop.has(word)).slice(0, 4).join(' ');
}

async function maiAnswer(query) {
  const q = query.trim();
  const lower = q.toLowerCase();

  if (/^(assalamu|as-salamu|salam|hello|hi|hey)\b/.test(lower) || /^(help|what can you do)/.test(lower)) {
    const frag = document.createDocumentFragment();
    frag.appendChild(maiEl('p', 'mai-text', 'Wa alaikum assalam! I can fetch cited Quran verses, tafsir, word-by-word meanings, hadith, surah information, the 99 Names of Allah, and the verse of the day.'));
    frag.appendChild(maiEl('p', 'mai-text', 'Try: “Show 9:118”, “Tafsir of Ayat al-Kursi”, “Verses about patience”, or “Hadith about intentions”.'));
    frag.appendChild(maiScholarNote());
    return { node: frag, text: 'Assalamu alaikum! Ask me for a verse, tafsir, hadith, or a topic like patience.' };
  }

  if (/names of allah|99 names|asma/.test(lower)) {
    const data = await maiConnector('names_of_allah', {});
    const frag = document.createDocumentFragment();
    frag.appendChild(maiEl('p', 'mai-text', 'The 99 Names of Allah (first 12 — ask for a specific name to learn more):'));
    const grid = maiEl('div', 'mai-names');
    (data.names || []).slice(0, 12).forEach((name) => {
      const item = maiEl('div', 'mai-name');
      const ar = maiEl('span', 'mai-name-ar', name.arabic);
      ar.dir = 'rtl'; ar.lang = 'ar';
      item.appendChild(ar);
      item.appendChild(maiEl('span', 'mai-name-tr', `${name.number}. ${name.transliteration}`));
      item.appendChild(maiEl('span', 'mai-name-mean', name.meaning));
      grid.appendChild(item);
    });
    frag.appendChild(grid);
    return { node: frag, text: 'The 99 Names of Allah.' };
  }

  if (/verse of the day|ayah of the day|daily verse/.test(lower)) {
    const data = await maiConnector('verse_of_the_day', {});
    const frag = document.createDocumentFragment();
    frag.appendChild(maiEl('p', 'mai-text', `Verse of the day (${data.date || 'today'}):`));
    frag.appendChild(maiVerseCard({
      surah: data.surah,
      editions: { 'en.sahih': 'Saheeh International' },
      verses: [{ ref: data.ref, arabic: data.arabic, 'en.sahih': data['en.sahih'] || data.translation || data.text }]
    }));
    return { node: frag, text: `Verse of the day: ${data.ref}` };
  }

  const ref = maiExtractRef(q);
  const refString = ref ? (ref.end && ref.end > ref.ayah ? `${ref.surah}:${ref.ayah}-${ref.end}` : `${ref.surah}:${ref.ayah}`) : null;

  if (/word[-\s]?by[-\s]?word/.test(lower)) {
    if (!ref) return { node: maiEl('p', 'mai-text', 'Which ayah? Try “word by word 9:118”.'), text: 'Which ayah? Try “word by word 9:118”.' };
    const data = await maiConnector('word_by_word', { ref: `${ref.surah}:${ref.ayah}` });
    const frag = document.createDocumentFragment();
    frag.appendChild(maiEl('p', 'mai-text', `Word by word — ${data.ref} (Surah ${data.surah}):`));
    const list = maiEl('div', 'mai-words');
    (data.words || []).slice(0, 60).forEach((word) => {
      const item = maiEl('div', 'mai-word');
      const ar = maiEl('span', 'mai-word-ar', word.arabic);
      ar.dir = 'rtl'; ar.lang = 'ar';
      item.appendChild(ar);
      item.appendChild(maiEl('span', 'mai-word-tr', word.transliteration || ''));
      item.appendChild(maiEl('span', 'mai-word-mean', word.meaning || ''));
      list.appendChild(item);
    });
    frag.appendChild(list);
    frag.appendChild(maiOpenButton(ref.surah, ref.ayah));
    return { node: frag, text: `Word by word ${data.ref}` };
  }

  if (/tafsir|explain|interpretation|meaning of/.test(lower) && ref) {
    const data = await maiConnector('tafsir', { ref: `${ref.surah}:${ref.ayah}`, max_chars: 2500 });
    const frag = document.createDocumentFragment();
    const card = maiCard(`Tafsir of ${data.ref} · Surah ${data.surah}`);
    maiCapText(card, data.text, 900);
    card.appendChild(maiEl('div', 'mai-cite', `Source: ${data.tafsir}${Array.isArray(data.covers_verses) && data.covers_verses.length ? ` · covers ${data.covers_verses.join(', ')}` : ''}`));
    card.appendChild(maiOpenButton(ref.surah, ref.ayah));
    frag.appendChild(card);
    frag.appendChild(maiScholarNote());
    return { node: frag, text: `Tafsir of ${data.ref}: ${String(data.text || '').slice(0, 500)}` };
  }

  if (/surah/.test(lower) && /(about|info|tell me|theme|revealed)/.test(lower)) {
    let surahNumber = null;
    const numMatch = lower.match(/surah\s+(\d{1,3})/);
    if (numMatch) surahNumber = Number(numMatch[1]);
    else if (typeof matchSurahByName === 'function') {
      const namePart = q.replace(/.*surah\s+/i, '').replace(/\b(about|info|theme|revealed|tell me)\b.*$/i, '').trim();
      const surah = matchSurahByName(namePart);
      if (surah) surahNumber = surah.number;
    }
    if (surahNumber) {
      const data = await maiConnector('surah_info', { surah: String(surahNumber) });
      const s = data.surah || {};
      const frag = document.createDocumentFragment();
      const card = maiCard(`Surah ${s.number} · ${s.name} · ${s.name_arabic || ''}`);
      card.appendChild(maiEl('p', 'mai-text', `${s.meaning || ''} · ${s.verses} ayahs · revealed in ${s.revelation === 'makkah' ? 'Makkah' : 'Madinah'} · revelation order ${s.revelation_order}`));
      maiCapText(card, data.short || data.text, 700);
      card.appendChild(maiOpenButton(s.number, 1));
      frag.appendChild(card);
      return { node: frag, text: `About Surah ${s.name}: ${data.short || ''}` };
    }
  }

  if (/hadith|sunnah|prophet.*(said|saying)/.test(lower)) {
    const topic = maiKeywords(q) || 'intentions';
    const data = await maiConnector('search_hadith', { query: topic, limit: 3 });
    const frag = document.createDocumentFragment();
    frag.appendChild(maiHadithCard(data));
    frag.appendChild(maiScholarNote());
    return { node: frag, text: `Hadith about ${topic}` };
  }

  if (/(verses?|ayat|ayahs?)\s+about|quran.*about|search.*quran/.test(lower)) {
    const topic = maiKeywords(q) || q;
    const data = await maiConnector('search_quran', { query: topic, limit: 5 });
    const frag = document.createDocumentFragment();
    frag.appendChild(maiSearchQuranCard(data));
    frag.appendChild(maiScholarNote());
    return { node: frag, text: `Verses about ${topic}` };
  }

  if (ref) {
    const data = await maiConnector('verse', { ref: refString });
    return { node: maiVerseCard(data), text: `Quran ${refString}` };
  }

  // General question: Akhi conversational AI if configured, else
  // source-backed search of Quran + Hadith (no invented synthesis).
  if (maiState.configured === true) {
    try {
      const reply = await maiAskAkhi(q);
      const frag = document.createDocumentFragment();
      maiCapText(frag, reply, 2500);
      frag.appendChild(maiEl('p', 'mai-note', 'Answered by Akhi Muslim AI. For rulings (fatwa), consult a qualified scholar.'));
      return { node: frag, text: reply };
    } catch (error) {
      if (error && error.code === 'unconfigured') maiState.configured = false;
      maiModeStatus();
      // fall through to source mode
    }
  }

  const topic = maiKeywords(q);
  if (!topic) {
    return {
      node: maiEl('p', 'mai-text', 'Try asking for a verse (“9:118”), a topic (“verses about mercy”), a hadith (“hadith about intentions”), or tafsir (“tafsir of 2:255”).'),
      text: 'Try a verse, topic, hadith, or tafsir request.'
    };
  }
  const [quran, hadith] = await Promise.allSettled([
    maiConnector('search_quran', { query: topic, limit: 3 }),
    maiConnector('search_hadith', { query: topic, limit: 3 })
  ]);
  const frag = document.createDocumentFragment();
  frag.appendChild(maiEl('p', 'mai-text', `Here is what the sources say about “${topic}”:`));
  let found = false;
  if (quran.status === 'fulfilled' && (quran.value.verses || []).length) {
    frag.appendChild(maiSearchQuranCard(quran.value, 'From the Quran:'));
    found = true;
  }
  if (hadith.status === 'fulfilled' && (hadith.value.hadiths || []).length) {
    frag.appendChild(maiHadithCard(hadith.value, 'From the Hadith:'));
    found = true;
  }
  if (!found) frag.appendChild(maiEl('p', 'mai-text', 'I could not find matching sources for that. Try a simpler topic word, like “patience”, “mercy”, or “parents”.'));
  frag.appendChild(maiScholarNote());
  return { node: frag, text: `Sources about ${topic}` };
}

async function maiAskAkhi(query) {
  const context = {};
  if (state.currentSurah) {
    context.surah = state.currentSurah.number;
    context.surahName = state.currentSurah.englishName;
  }
  // maiSend already recorded the current question in history.
  const messages = maiState.history.slice(-10)
    .map((m) => ({ role: m.role, content: m.text.slice(0, 2000) }));
  const res = await maiFetchWithTimeout('/api/muslim-ai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, context })
  }, 45000);
  const data = await res.json().catch(() => ({}));
  if (res.status === 503 && data.configured === false) {
    const err = new Error('Akhi not configured');
    err.code = 'unconfigured';
    throw err;
  }
  if (!res.ok || !data.reply) throw new Error(data.error || 'Muslim AI request failed');
  return data.reply;
}

async function maiSend(rawText) {
  const text = String(rawText || '').trim();
  if (!text || maiState.busy) return;
  maiState.busy = true;
  maiState.els.send.disabled = true;
  maiAddMessage('user', text, text);
  const typing = maiAddMessage('assistant', maiEl('span', 'mai-typing', 'Searching the sources…'), null);
  try {
    await maiCheckConfigured();
    const answer = await maiAnswer(text);
    typing.remove();
    maiAddMessage('assistant', answer.node, answer.text);
  } catch (error) {
    typing.remove();
    const frag = document.createDocumentFragment();
    frag.appendChild(maiEl('p', 'mai-text', 'Sorry — I could not reach the source service just now. Please check your connection and try again.'));
    const retry = maiEl('button', 'mai-more', 'Try again');
    retry.type = 'button';
    retry.addEventListener('click', () => maiSend(text));
    frag.appendChild(retry);
    maiAddMessage('assistant', frag, 'Source service unavailable.');
  } finally {
    maiState.busy = false;
    maiState.els.send.disabled = false;
    maiScrollToEnd();
  }
}

function maiToggle(force) {
  maiState.open = typeof force === 'boolean' ? force : !maiState.open;
  maiState.els.panel.hidden = !maiState.open;
  maiState.els.launcher.setAttribute('aria-expanded', String(maiState.open));
  document.body.classList.toggle('mai-open', maiState.open);
  if (maiState.open) {
    maiCheckConfigured();
    maiScrollToEnd();
    setTimeout(() => maiState.els.input.focus(), 60);
  }
}

function initMuslimAi() {
  if (document.getElementById('muslimAiLauncher')) return;
  maiLoadChat();

  const launcher = maiEl('button', 'mai-launcher');
  launcher.id = 'muslimAiLauncher';
  launcher.type = 'button';
  launcher.setAttribute('aria-label', 'Open Muslim AI assistant');
  launcher.setAttribute('aria-expanded', 'false');
  launcher.setAttribute('aria-controls', 'muslimAiPanel');
  const moon = maiEl('span', 'mai-launcher-moon', '☪');
  moon.setAttribute('aria-hidden', 'true');
  launcher.appendChild(moon);
  launcher.appendChild(maiEl('span', 'mai-launcher-label', 'Muslim AI'));
  const spark = maiEl('span', 'mai-launcher-spark', '✦');
  spark.setAttribute('aria-hidden', 'true');
  launcher.appendChild(spark);
  launcher.addEventListener('click', () => maiToggle());

  const panel = maiEl('section', 'mai-panel');
  panel.id = 'muslimAiPanel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Al Ghani Muslim AI assistant');

  const header = maiEl('div', 'mai-header');
  const titleWrap = maiEl('div', 'mai-title-wrap');
  titleWrap.appendChild(maiEl('div', 'mai-title', '☪ Al Ghani Muslim AI'));
  const status = maiEl('div', 'mai-status', 'Source-backed mode · Quran & Hadith with references');
  titleWrap.appendChild(status);
  header.appendChild(titleWrap);
  const clearBtn = maiEl('button', 'mai-icon-btn', '🗑');
  clearBtn.type = 'button';
  clearBtn.title = 'Clear chat';
  clearBtn.setAttribute('aria-label', 'Clear chat');
  clearBtn.addEventListener('click', () => {
    maiState.history = [];
    maiSaveChat();
    maiState.els.messages.textContent = '';
    maiWelcome();
  });
  const closeBtn = maiEl('button', 'mai-icon-btn', '✕');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Close Muslim AI');
  closeBtn.addEventListener('click', () => maiToggle(false));
  header.appendChild(clearBtn);
  header.appendChild(closeBtn);

  const chips = maiEl('div', 'mai-chips');
  MAI_SUGGESTIONS.forEach((suggestion) => {
    const chip = maiEl('button', 'mai-chip', suggestion);
    chip.type = 'button';
    chip.addEventListener('click', () => maiSend(suggestion));
    chips.appendChild(chip);
  });

  const messages = maiEl('div', 'mai-messages');
  messages.setAttribute('aria-live', 'polite');

  const form = maiEl('form', 'mai-form');
  const input = maiEl('input', 'mai-input');
  input.type = 'text';
  input.placeholder = 'Ask about a verse, hadith, or topic…';
  input.setAttribute('aria-label', 'Ask Muslim AI');
  input.maxLength = 500;
  input.autocomplete = 'off';
  const send = maiEl('button', 'mai-send', 'Send');
  send.type = 'submit';
  form.appendChild(input);
  form.appendChild(send);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value;
    input.value = '';
    maiSend(value);
  });

  const footer = maiEl('div', 'mai-footer', 'Sources: ConnectorBay Quran API (Quran, Hadith, tafsir) · Optional AI: Akhi.ai · Reference only, not fatwa');

  panel.appendChild(header);
  panel.appendChild(chips);
  panel.appendChild(messages);
  panel.appendChild(form);
  panel.appendChild(footer);

  document.body.appendChild(launcher);
  document.body.appendChild(panel);
  maiState.els = { launcher, panel, status, messages, input, send, form };

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && maiState.open) maiToggle(false);
  });

  if (maiState.history.length) {
    maiState.history.forEach((m) => {
      const keep = maiState.history;
      maiState.history = keep; // render without re-saving duplicates below
      const wrap = maiEl('div', `mai-msg mai-msg-${m.role}`);
      if (m.role === 'assistant') {
        const avatar = maiEl('span', 'mai-avatar', '☪');
        avatar.setAttribute('aria-hidden', 'true');
        wrap.appendChild(avatar);
      }
      const bubble = maiEl('div', 'mai-bubble');
      bubble.textContent = m.text;
      wrap.appendChild(bubble);
      messages.appendChild(wrap);
    });
  } else {
    maiWelcome();
  }
}

function maiWelcome() {
  const frag = document.createDocumentFragment();
  frag.appendChild(maiEl('p', 'mai-text', 'Assalamu alaikum! I’m your Muslim AI assistant. Ask me for a verse, tafsir, hadith, or a topic — every answer comes with its source.'));
  frag.appendChild(maiEl('p', 'mai-text', 'Try “Show 9:118” or tap a suggestion above.'));
  maiAddMessage('assistant', frag, null);
}


function init() {
  renderHijriDate();
  initMuslimAi();
  initNotice();
  installEventListeners();
  initAuth();
  state.bookmarks = loadLocalBookmarks();
  persistLocalBookmarks();
  renderBookmarksList();
  registerServiceWorker();
  elements.wbwToggle.checked = state.wbw.on;
  updateHifzUi();
  // The tour offers itself once, only after the notice has been dismissed
  // (or on later visits, when the notice was seen long ago).
  document.addEventListener('alquran:notice-dismissed', afterNoticeSequence);
  if (storageGet(NOTICE_KEY) === '1') afterNoticeSequence();
  populateSelects();
  applyTheme();
  if (state.sleepChoice === 'surah') setSleepStatus('🌙 Sleep at end of surah');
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
  // The Indo-Pak line setting measures words in the Nastaliq
  // typeface; once the real webfont arrives, re-set the lines so
  // they use true widths instead of the fallback font's.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (state.mushaf === 'indopak' && state.currentSurah && state.ayahs.length) {
        renderAyahs();
      }
    }).catch(() => {});
  }
}

init();
