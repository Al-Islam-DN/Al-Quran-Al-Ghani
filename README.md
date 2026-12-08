# Al-Quran Website

A dependency-free Quran reading, listening, and memorization website built with plain HTML, CSS, and JavaScript.

## Run it

Open `index.html` in a browser, or serve this folder with any static file server, for example:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

An internet connection is required because Quran text, translation, recitation audio, tafsir, and web fonts load from public services.

## Features

- Browse and search all 114 surahs
- Read Uthmani Arabic with the Sahih International English translation
- **12 reciters** (AlQuran Cloud per-ayah audio): Mishary Rashid Alafasy, Mahmoud Khalil Al-Husary, Mohamed Siddiq El-Minshawi, Abdul Basit, Ali Al-Hudhaify, Maher Al Muaiqly, Saood ash-Shuraym, Ahmed ibn Ali al-Ajamy, Hani ar-Rifai, Abdullah Basfar, Muhammad Jibreel, Ibrahim Akhdar. The choice is remembered; if a reciter fails to load, playback falls back to Alafasy with a note
- Play individual ayahs or a whole surah sequentially, with highlight + auto-scroll
- **Memorization repeat**: repeat each ayah 1x, 3x, 5x, 10x, 25x, 50x, or 100x (per-ayah play and Play-all), remembered between visits
- **Playback speed**: 0.5x–2.5x, remembered between visits
- **Mic mode** (Chrome): recite along and the site follows you word-by-word, highlighting matched words and advancing ayah by ayah. Voice is processed by the browser only — nothing is recorded or sent anywhere
- **Tafsir** per ayah from the Quran.com API, defaulting to Ma'arif al-Qur'an by Mufti Muhammad Shafi (English), plus Ibn Kathir in English, Urdu, and Arabic. Responses are cached per surah
- **Script toggle**: Uthmani (Amiri Quran font) or Indo-Pak style (Noto Nastaliq Urdu font)
- Adjustable Arabic text size, translation show/hide, last-read bookmark + Continue Reading
- Fixed "Made By Al-Islam MD" badge (bottom-right); hovering it re-shows the one-time visitor notice
- Responsive dark emerald-and-gold design

## Notes & limitations

- Yasser ad-Dossari is not offered as a reciter: his AlQuran Cloud edition (`ar.yasseraldossari`) is surah-by-surah only and returns no per-ayah audio, so it cannot power per-ayah playback or repeat.
- AlQuran Cloud has no Indo-Pak *text* edition, so Indo-Pak mode applies the Nastaliq typeface to the same Uthmani text rather than switching the underlying script text.
- Ma'arif al-Qur'an tafsir is grouped commentary — some ayahs share one tafsir entry, so not every ayah shows its own block.
- Mic mode needs Chrome (Web Speech API) and microphone permission.

## Data sources

- AlQuran Cloud API (free, no key): surah index, `quran-uthmani` text, `en.sahih` translation, per-ayah audio editions
- Quran.com API v4 (free, no key): tafsir resources and per-chapter tafsir content

No build step or API key is required.
