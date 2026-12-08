'use strict';

const API_BASE = 'https://api.alquran.cloud/v1';
const QURAN_API_BASE = 'https://api.quran.com/api/v4';
const BISMILLAH = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
const NOTICE_KEY = 'alislammd_notice_seen';
const LAST_READ_KEY = 'alquran_last_read';
const FONT_SCALE_KEY = 'alquran_arabic_font_scale';
const TRANSLATION_KEY = 'alquran_translation_visible';
const RECITER_KEY = 'alquran_reciter';
const REPEAT_KEY = 'alquran_repeat';
const SPEED_KEY = 'alquran_speed';
const SCRIPT_KEY = 'alquran_script';
const TAFSIR_ON_KEY = 'alquran_tafsir_visible';
const TAFSIR_ID_KEY = 'alquran_tafsir_id';

// Reciters verified live against https://api.alquran.cloud/v1/edition/format/audio
// AND spot-checked on surahs 1 and 36: every edition below returns a non-empty
// per-ayah audio URL for every ayah. (Yasser ad-Dossari's edition
// "ar.yasseraldossari" exists in the API but is surah-by-surah only — its
// surah responses contain no per-ayah audio — so it cannot power per-ayah
// playback or repeat and is not offered.)
const RECITERS = [
  { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy' },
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
  speedSelect: document.getElementById('speedSelect'),
  scriptSelect: document.getElementById('scriptSelect'),
  micToggle: document.getElementById('micToggle'),
  micStatus: document.getElementById('micStatus'),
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

function readTafsirSetting() {
  const value = Number(storageGet(TAFSIR_ID_KEY));
  return TAFSIRS.some((tafsir) => tafsir.id === value) ? value : TAFSIRS[0].id;
}

const state = {
  surahs: [],
  currentSurah: null,
  ayahs: [],
  surahCache: new Map(),
  tafsirCache: new Map(),
  playingIndex: -1,
  playbackMode: null,
  queue: [],
  queuePos: -1,
  repeatIteration: 0,
  fontScale: readNumberSetting(FONT_SCALE_KEY, 1),
  translationVisible: readBooleanSetting(TRANSLATION_KEY, true),
  reciter: readReciterSetting(),
  repeatCount: readRepeatSetting(),
  speed: readSpeedSetting(),
  script: readScriptSetting(),
  tafsirOn: readBooleanSetting(TAFSIR_ON_KEY, false),
  tafsirId: readTafsirSetting(),
  audioNote: '',
  pendingAyah: null,
  ayahObserver: null,
  mic: {
    on: false,
    recognition: null,
    ayahIndex: 0,
    wordPos: 0,
    finalBuffer: '',
    restartTimer: null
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
  elements.readerView.hidden = true;
  elements.homeView.hidden = false;
  updateContinueCard();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showReader() {
  elements.homeView.hidden = true;
  elements.readerView.hidden = false;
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

  return (arabicEdition.ayahs || []).map((ayah) => ({
    numberInSurah: ayah.numberInSurah,
    arabic: ayah.text,
    translation: translations.get(ayah.numberInSurah) || '',
    audio: audioUrls.get(ayah.numberInSurah) || ''
  })).sort((a, b) => a.numberInSurah - b.numberInSurah);
}

async function fetchSurahAyahs(surahNumber) {
  const cacheKey = `${surahNumber}|${state.reciter}`;
  const cached = state.surahCache.get(cacheKey);
  if (cached) return cached;

  let ayahs;
  try {
    const editions = await fetchJson(`${API_BASE}/surah/${surahNumber}/editions/${buildEditions(state.reciter)}`);
    ayahs = mergeEditions(editions);
  } catch (error) {
    if (state.reciter === FALLBACK_RECITER) throw error;
    // Chosen reciter failed: fall back to Alafasy audio for this surah.
    const editions = await fetchJson(`${API_BASE}/surah/${surahNumber}/editions/${buildEditions(FALLBACK_RECITER)}`);
    ayahs = mergeEditions(editions);
    state.audioNote = `${reciterName(state.reciter)} audio could not be loaded — playing ${reciterName(FALLBACK_RECITER)} instead.`;
  }
  state.surahCache.set(cacheKey, ayahs);
  return ayahs;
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
    const ayahs = await fetchSurahAyahs(surahNumber);

    if (!state.currentSurah || state.currentSurah.number !== surahNumber) return;
    state.ayahs = ayahs;
    elements.readerStatus.hidden = true;
    renderAyahs();

    const ayahToSave = targetAyah && ayahs.some((ayah) => ayah.numberInSurah === targetAyah)
      ? targetAyah
      : 1;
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

  state.ayahs.forEach((ayah, index) => {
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
    playButton.setAttribute('aria-label', `Play ayah ${ayah.numberInSurah}`);
    playButton.disabled = !ayah.audio;
    playButton.addEventListener('click', () => toggleAyahPlayback(index));

    const bookmarkButton = document.createElement('button');
    bookmarkButton.type = 'button';
    bookmarkButton.className = 'ayah-action ayah-bookmark-button';
    bookmarkButton.dataset.ayah = String(ayah.numberInSurah);
    bookmarkButton.textContent = '☆';
    bookmarkButton.setAttribute('aria-label', `Bookmark ayah ${ayah.numberInSurah}`);
    bookmarkButton.setAttribute('aria-pressed', 'false');
    bookmarkButton.addEventListener('click', () => toggleBookmark(ayah.numberInSurah));

    actions.append(playButton, bookmarkButton);
    top.append(badge, actions);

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
  updatePlaybackUi();
  observeAyahs();
  if (state.mic.on) markMicActiveCard(false);
  if (state.tafsirOn) loadTafsir();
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
  const target = document.getElementById(`ayah-${ayahNumber}`);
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
  elements.scriptSelect.value = state.script;
}

function updateReciterUi() {
  elements.reciterSelect.value = state.reciter;
  elements.reciterNow.textContent = `Reciter: ${reciterName(state.reciter)}`;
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
  const isPlaying = !elements.audioPlayer.paused && !elements.audioPlayer.ended && state.playingIndex >= 0;
  const hasTrack = state.playingIndex >= 0 && state.queuePos >= 0;

  elements.playAllButton.textContent = state.playbackMode === 'all' && hasTrack
    ? (isPlaying ? '❚❚ Pause all' : '▶ Resume all')
    : '▶ Play all';
  elements.stopAudioButton.disabled = !hasTrack;

  document.querySelectorAll('.ayah-play-button').forEach((button) => {
    const index = Number(button.dataset.index);
    const active = index === state.playingIndex && hasTrack;
    button.textContent = active && isPlaying ? '❚❚' : '▶';
    button.setAttribute('aria-label', `${active && isPlaying ? 'Pause' : 'Play'} ayah ${index + 1}`);
  });

  if (state.currentSurah && state.playingIndex >= 0 && hasTrack) {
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
// just the one ayah repeated state.repeatCount times.
function buildQueue(mode, startIndex) {
  const queue = [];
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
  const index = state.queue[pos];
  const ayah = state.ayahs[index];
  if (!ayah || !ayah.audio || !state.currentSurah) return;

  const previousIndex = state.playingIndex;
  state.queuePos = pos;
  state.playingIndex = index;

  let iteration = 1;
  for (let p = pos - 1; p >= 0 && state.queue[p] === index; p--) iteration++;
  state.repeatIteration = iteration;

  const sameTrack = elements.audioPlayer.dataset.ayah === String(ayah.numberInSurah)
    && Boolean(elements.audioPlayer.getAttribute('src'));
  if (!sameTrack) {
    elements.audioPlayer.src = ayah.audio;
    elements.audioPlayer.dataset.ayah = String(ayah.numberInSurah);
  } else {
    // Repeating the same ayah: rewind instead of reloading the file.
    try { elements.audioPlayer.currentTime = 0; } catch (error) { /* not seekable yet */ }
  }
  elements.audioPlayer.playbackRate = state.speed;

  saveLastRead(state.currentSurah.number, ayah.numberInSurah);
  if (index !== previousIndex) scrollToAyah(ayah.numberInSurah, 'smooth');
  updatePlaybackUi();

  const playPromise = elements.audioPlayer.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      elements.audioStatus.textContent = 'Audio could not be played. Please try again.';
      updatePlaybackUi();
    });
  }
}

function startQueuedPlayback(mode, startIndex) {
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
  if (elements.audioPlayer.paused) {
    elements.audioPlayer.playbackRate = state.speed;
    const playPromise = elements.audioPlayer.play();
    if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => updatePlaybackUi());
  } else {
    elements.audioPlayer.pause();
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

function stopAudio() {
  elements.audioPlayer.pause();
  elements.audioPlayer.removeAttribute('src');
  elements.audioPlayer.dataset.ayah = '';
  if (typeof elements.audioPlayer.load === 'function') elements.audioPlayer.load();
  state.playingIndex = -1;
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
  state.playbackMode = null;
  state.queue = [];
  state.queuePos = -1;
  state.repeatIteration = 0;
  elements.audioPlayer.dataset.ayah = '';
  updatePlaybackUi();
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
    const mode = state.playbackMode;
    const currentIndex = state.playingIndex;
    const iteration = state.repeatIteration;
    state.queue = buildQueue(mode, currentIndex);
    state.queuePos = Math.min(Math.max(iteration - 1, 0), Math.max(state.queue.length - 1, 0));
  }
  updatePlaybackUi();
}

function handleSpeedChange() {
  const value = Number(elements.speedSelect.value);
  if (!SPEED_OPTIONS.includes(value)) return;
  state.speed = value;
  storageSet(SPEED_KEY, String(value));
  elements.audioPlayer.playbackRate = value;
}

function handleScriptChange() {
  const value = elements.scriptSelect.value === 'indopak' ? 'indopak' : 'uthmani';
  state.script = value;
  storageSet(SCRIPT_KEY, value);
  applyScript();
  // The API text edition is Uthmani for both modes (no Indo-Pak text edition
  // exists), so only the typeface changes — no refetch needed.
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
  state.mic.finalBuffer = '';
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

function processMicTranscript(transcript) {
  if (!state.mic.on) return;
  const ayah = currentMicAyah();
  if (!ayah || !ayah.micPairs || !ayah.micPairs.length) return;

  const expected = ayah.micPairs.map((pair) => pair.norm);
  const tokens = normalizeArabic(transcript).split(' ').filter(Boolean);

  // Greedy in-order match: count how much of the ayah's word prefix the
  // recitation covers (extra/misheard words are skipped over).
  let matched = 0;
  let j = 0;
  while (matched < expected.length && j < tokens.length) {
    if (tokens[j] === expected[matched]) {
      matched++;
      j++;
    } else {
      j++;
    }
  }

  if (matched > state.mic.wordPos) {
    state.mic.wordPos = matched;
    highlightMicWords();
  }

  const needed = Math.max(1, Math.ceil(expected.length * 0.8));
  if (state.mic.wordPos >= needed) {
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

function startRecognition() {
  const Ctor = speechRecognitionCtor();
  if (!Ctor || !state.mic.on) return;
  try {
    const recognition = new Ctor();
    recognition.lang = 'ar-SA';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let interim = '';
      const results = event.results || [];
      const from = typeof event.resultIndex === 'number' ? event.resultIndex : 0;
      for (let i = from; i < results.length; i++) {
        const result = results[i];
        const alternative = result && result[0];
        const transcript = alternative && alternative.transcript ? alternative.transcript : '';
        if (!transcript) continue;
        if (result.isFinal) {
          state.mic.finalBuffer = `${state.mic.finalBuffer} ${transcript}`.trim();
        } else {
          interim += `${transcript} `;
        }
      }
      processMicTranscript(`${state.mic.finalBuffer} ${interim}`);
    };

    recognition.onerror = (event) => {
      const error = event && event.error;
      if (error === 'not-allowed' || error === 'service-not-allowed') {
        setMicStatus('Mic blocked — allow microphone access in your browser, then turn Mic mode on again.');
        stopMic({ keepStatus: true });
      } else if (error === 'audio-capture') {
        setMicStatus('No microphone was found. Mic mode needs a working microphone.');
        stopMic({ keepStatus: true });
      }
      // Other errors (no-speech, network…) are handled by the onend restart.
    };

    recognition.onend = () => {
      if (!state.mic.on) return;
      if (state.mic.restartTimer) clearTimeout(state.mic.restartTimer);
      state.mic.restartTimer = setTimeout(() => {
        if (state.mic.on) startRecognition();
      }, 300);
    };

    state.mic.recognition = recognition;
    recognition.start();
  } catch (error) {
    setMicStatus('Mic mode could not start in this browser.');
    stopMic({ keepStatus: true });
  }
}

function startMic() {
  if (!state.currentSurah || !state.ayahs.length) return;
  const Ctor = speechRecognitionCtor();
  if (!Ctor) {
    setMicStatus('Mic mode needs Chrome — speech recognition is not available in this browser.');
    elements.micToggle.setAttribute('aria-pressed', 'false');
    return;
  }

  stopAudio();
  state.mic.on = true;
  elements.micToggle.setAttribute('aria-pressed', 'true');
  elements.micToggle.textContent = '🎤 Mic mode: On';

  const saved = getLastRead();
  const startAyahNumber = saved && saved.surah === state.currentSurah.number ? saved.ayah : 1;
  const startIndex = Math.max(0, state.ayahs.findIndex((ayah) => ayah.numberInSurah === startAyahNumber));
  state.mic.ayahIndex = startIndex;

  renderAyahs(); // re-renders Arabic as word spans for highlighting
  setMicAyah(startIndex);
  startRecognition();
}

function stopMic(options = {}) {
  const wasOn = state.mic.on;
  state.mic.on = false;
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
  if (!options.keepStatus) setMicStatus('');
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
  elements.stopAudioButton.addEventListener('click', stopAudio);
  elements.reciterSelect.addEventListener('change', handleReciterChange);
  elements.repeatSelect.addEventListener('change', handleRepeatChange);
  elements.speedSelect.addEventListener('change', handleSpeedChange);
  elements.scriptSelect.addEventListener('change', handleScriptChange);
  elements.micToggle.addEventListener('click', handleMicToggle);
  elements.tafsirToggle.addEventListener('change', () => setTafsirOn(elements.tafsirToggle.checked));
  elements.tafsirSelect.addEventListener('change', handleTafsirSourceChange);
  elements.audioPlayer.addEventListener('play', updatePlaybackUi);
  elements.audioPlayer.addEventListener('pause', updatePlaybackUi);
  elements.audioPlayer.addEventListener('ended', handleAudioEnded);
  elements.audioPlayer.addEventListener('loadedmetadata', () => {
    elements.audioPlayer.playbackRate = state.speed;
  });
  elements.audioPlayer.addEventListener('error', () => {
    if (state.playingIndex >= 0) {
      elements.audioStatus.textContent = 'This ayah audio could not be loaded.';
    }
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
    option.textContent = reciter.name;
    elements.reciterSelect.append(option);
  });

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
  populateSelects();
  applyFontScale();
  setTranslationVisible(state.translationVisible);
  applyScript();
  updateReciterUi();
  elements.audioPlayer.playbackRate = state.speed;
  updatePlaybackUi();
  loadSurahs();
}

init();
