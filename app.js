'use strict';

const API_BASE = 'https://api.alquran.cloud/v1';
const EDITIONS = 'quran-uthmani,en.sahih,ar.alafasy';
const BISMILLAH = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
const NOTICE_KEY = 'alislammd_notice_seen';
const LAST_READ_KEY = 'alquran_last_read';
const FONT_SCALE_KEY = 'alquran_arabic_font_scale';
const TRANSLATION_KEY = 'alquran_translation_visible';

const elements = {
  homeView: document.getElementById('homeView'),
  readerView: document.getElementById('readerView'),
  brandButton: document.getElementById('brandButton'),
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

const state = {
  surahs: [],
  currentSurah: null,
  ayahs: [],
  surahCache: new Map(),
  playingIndex: -1,
  playbackMode: null,
  fontScale: readNumberSetting(FONT_SCALE_KEY, 1),
  translationVisible: readBooleanSetting(TRANSLATION_KEY, true),
  pendingAyah: null,
  ayahObserver: null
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

async function openSurah(surahNumber, targetAyah = null) {
  const surah = state.surahs.find((item) => item.number === surahNumber);
  if (!surah) return;

  stopAudio();
  disconnectAyahObserver();
  showReader();
  state.currentSurah = surah;
  state.ayahs = [];
  state.pendingAyah = targetAyah;
  renderReaderHeader(surah);
  elements.ayahList.replaceChildren();
  elements.bismillah.hidden = true;
  setStatus(elements.readerStatus, `Loading Surah ${surah.englishName}…`);
  updateSurahNavigation();
  window.scrollTo({ top: 0, behavior: 'auto' });

  try {
    let ayahs = state.surahCache.get(surahNumber);
    if (!ayahs) {
      const editions = await fetchJson(`${API_BASE}/surah/${surahNumber}/editions/${EDITIONS}`);
      ayahs = mergeEditions(editions);
      state.surahCache.set(surahNumber, ayahs);
    }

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

    const arabic = document.createElement('p');
    arabic.className = 'arabic-text';
    arabic.lang = 'ar';
    arabic.dir = 'rtl';
    arabic.textContent = surah.number !== 1 && surah.number !== 9 && ayah.numberInSurah === 1
      ? stripBismillah(ayah.arabic)
      : ayah.arabic;

    article.append(top, arabic);

    if (ayah.translation) {
      const translation = document.createElement('p');
      translation.className = 'translation-text';
      translation.textContent = ayah.translation;
      article.append(translation);
    }

    elements.ayahList.append(article);
  });

  applyFontScale();
  markBookmarkedAyah();
  updatePlaybackUi();
  observeAyahs();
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

function setPlayingCard() {
  document.querySelectorAll('.ayah-card').forEach((card, index) => {
    card.classList.toggle('playing', index === state.playingIndex);
  });
}

function updatePlaybackUi() {
  const isPlaying = !elements.audioPlayer.paused && !elements.audioPlayer.ended && state.playingIndex >= 0;
  const hasTrack = state.playingIndex >= 0;

  elements.playAllButton.textContent = state.playbackMode === 'all'
    ? (isPlaying ? '❚❚ Pause all' : (hasTrack ? '▶ Resume all' : '▶ Play all'))
    : '▶ Play all';
  elements.stopAudioButton.disabled = !hasTrack;

  document.querySelectorAll('.ayah-play-button').forEach((button) => {
    const index = Number(button.dataset.index);
    const active = index === state.playingIndex;
    button.textContent = active && isPlaying ? '❚❚' : '▶';
    button.setAttribute('aria-label', `${active && isPlaying ? 'Pause' : 'Play'} ayah ${index + 1}`);
  });

  if (state.currentSurah && state.playingIndex >= 0) {
    const ayahNumber = state.ayahs[state.playingIndex]?.numberInSurah;
    elements.audioStatus.textContent = ayahNumber
      ? `${isPlaying ? 'Playing' : 'Paused'} ayah ${ayahNumber} of ${state.currentSurah.numberOfAyahs}`
      : '';
  } else {
    elements.audioStatus.textContent = '';
  }

  setPlayingCard();
}

function startPlayback(index, mode) {
  const ayah = state.ayahs[index];
  if (!ayah || !ayah.audio || !state.currentSurah) return;

  const changingTrack = state.playingIndex !== index || elements.audioPlayer.dataset.ayah !== String(ayah.numberInSurah);
  state.playingIndex = index;
  state.playbackMode = mode;
  if (changingTrack) {
    elements.audioPlayer.src = ayah.audio;
    elements.audioPlayer.dataset.ayah = String(ayah.numberInSurah);
  }

  saveLastRead(state.currentSurah.number, ayah.numberInSurah);
  scrollToAyah(ayah.numberInSurah, 'smooth');
  updatePlaybackUi();

  const playPromise = elements.audioPlayer.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      elements.audioStatus.textContent = 'Audio could not be played. Please try again.';
      updatePlaybackUi();
    });
  }
}

function toggleAyahPlayback(index) {
  if (state.playingIndex === index && state.playbackMode === 'single') {
    if (elements.audioPlayer.paused) {
      const playPromise = elements.audioPlayer.play();
      if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => updatePlaybackUi());
    } else {
      elements.audioPlayer.pause();
    }
    updatePlaybackUi();
    return;
  }
  startPlayback(index, 'single');
}

function togglePlayAll() {
  if (!state.ayahs.length) return;
  if (state.playbackMode === 'all' && state.playingIndex >= 0) {
    if (elements.audioPlayer.paused) {
      const playPromise = elements.audioPlayer.play();
      if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => updatePlaybackUi());
    } else {
      elements.audioPlayer.pause();
    }
    updatePlaybackUi();
    return;
  }
  startPlayback(0, 'all');
}

function stopAudio() {
  elements.audioPlayer.pause();
  elements.audioPlayer.removeAttribute('src');
  elements.audioPlayer.dataset.ayah = '';
  if (typeof elements.audioPlayer.load === 'function') elements.audioPlayer.load();
  state.playingIndex = -1;
  state.playbackMode = null;
  updatePlaybackUi();
}

function handleAudioEnded() {
  if (state.playbackMode === 'all' && state.playingIndex < state.ayahs.length - 1) {
    startPlayback(state.playingIndex + 1, 'all');
    return;
  }
  state.playingIndex = -1;
  state.playbackMode = null;
  elements.audioPlayer.dataset.ayah = '';
  updatePlaybackUi();
}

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
  elements.audioPlayer.addEventListener('play', updatePlaybackUi);
  elements.audioPlayer.addEventListener('pause', updatePlaybackUi);
  elements.audioPlayer.addEventListener('ended', handleAudioEnded);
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

function init() {
  initNotice();
  installEventListeners();
  applyFontScale();
  setTranslationVisible(state.translationVisible);
  updatePlaybackUi();
  loadSurahs();
}

init();
