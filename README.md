# Al-Quran Al Ghani

Read, listen, and reflect on the Noble Quran.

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
- **13 reciters**: 12 with per-ayah audio (Mishary Rashid Alafasy, Mahmoud Khalil Al-Husary, Mohamed Siddiq El-Minshawi, Abdul Basit, Ali Al-Hudhaify, Maher Al Muaiqly, Saood ash-Shuraym, Ahmed ibn Ali al-Ajamy, Hani ar-Rifai, Abdullah Basfar, Muhammad Jibreel, Ibrahim Akhdar) plus **Sheikh Yasser Al-Dosari**, whose AlQuran Cloud edition is one whole-surah file per surah — with him selected, Play all plays the full surah file (repeat and speed still apply), per-ayah play buttons are disabled, and there is no per-ayah highlight. The choice is remembered; if a reciter fails to load, playback falls back to Alafasy with a note
- Play individual ayahs or a whole surah sequentially, with highlight + auto-scroll
- **Memorization repeat**: repeat each ayah 1x, 3x, 5x, 10x, 25x, 50x, or 100x (per-ayah play and Play-all), remembered between visits
- **Playback speed**: 0.5x–2.5x, remembered between visits
- **Mic mode** (Chrome): recite along and the site follows you word-by-word, highlighting matched words and advancing ayah by ayah. Matching tolerates skipped or stumbled words, a live "Heard:" line shows what the browser is hearing, and recognition auto-restarts if the browser ends a session. Voice is processed by the browser only — nothing is recorded or sent anywhere
- **Echo — Masjid al-Haram sound**: an Echo toggle with a wet-mix slider in the reader routes playback through a Web Audio convolver reverb (generated impulse response + a short feedback delay) for a spacious masjid feel; toggle and level are remembered. See the limitation note below about the audio CDN and CORS
- **Prayer Times** (home page): times from the free Aladhan API — Hijri + Gregorian dates, the six daily times in 12-hour format, the next prayer highlighted with a live countdown, a calculation-method selector (ISNA, MWL, Egypt, Makkah/Umm al-Qura, Karachi), a city + country form, a "Use my location" button, and the Qibla direction in degrees when coordinates are known. Defaults to New York, United States (ISNA); method and location are remembered
- **Tafsir** per ayah from the Quran.com API, defaulting to Ma'arif al-Qur'an by Mufti Muhammad Shafi (English), plus Ibn Kathir in English, Urdu, and Arabic. Responses are cached per surah
- **Script toggle**: Uthmani (Amiri Quran font) or Indo-Pak style (Noto Nastaliq Urdu font)
- Adjustable Arabic text size, translation show/hide, last-read bookmark + Continue Reading
- Fixed "Made By Al-Islam MD" badge (bottom-right); hovering it re-shows the one-time visitor notice
- **Guided tour**: a "Take a tour" button on the home page walks through search, Continue Reading, the reciter picker, Play all + speed, repeat, Mic mode, Tafsir, and the badge. First-time visitors are offered the tour once, right after the Al-Islam MD notice is dismissed
- **Optional accounts** (Supabase Auth): email + password sign-in with email confirmation, a verification alert with resend, and an account panel. Subscriptions are not built yet — the account menu carries a disabled "Premium — coming soon" placeholder. Nothing on the site is locked behind an account
- Responsive dark emerald-and-gold design

## Notes & limitations

- Yasser Al-Dosari's AlQuran Cloud edition (`ar.yasseraldossari`) is surah-by-surah only and returns no per-ayah audio, so with him selected there is no per-ayah playback, per-ayah highlight, or per-ayah repeat — Play all plays the whole-surah file and repeat applies to the whole surah.
- Echo limitation: the audio CDN (cdn.islamic.network) does not send CORS headers, so the browser cannot route its files through Web Audio. When that happens, playback automatically falls back to normal sound with a short "Echo unavailable for this audio" note. The echo graph is fully wired and will work with any future CORS-enabled audio source.
- Prayer times after Isha: the "next prayer" shown is tomorrow's Fajr, using today's Fajr time as an approximation, and it is labeled "(tomorrow)".
- AlQuran Cloud has no Indo-Pak *text* edition, so Indo-Pak mode applies the Nastaliq typeface to the same Uthmani text rather than switching the underlying script text.
- Ma'arif al-Qur'an tafsir is grouped commentary — some ayahs share one tafsir entry, so not every ayah shows its own block.
- Mic mode needs Chrome (Web Speech API) and microphone permission.

## Data sources

- AlQuran Cloud API (free, no key): surah index, `quran-uthmani` text, `en.sahih` translation, per-ayah audio editions, and the `ar.yasseraldossari` whole-surah audio edition
- Quran.com API v4 (free, no key): tafsir resources and per-chapter tafsir content
- Aladhan API (free, no key): prayer times by coordinates or city, with Hijri dates
- Supabase (optional, accounts only): loaded from CDN; see below

No build step is required.

## Accounts setup

Sign-ins run on Supabase Auth and are **live**: the two marked constants at the very top of `app.js` hold this site's Supabase project URL and public anon key, and the project has the Email provider enabled with "Confirm email" turned on — so creating an account sends a confirmation email, and the site shows its verification alert (with resend) until the link is clicked.

To point the site at a different Supabase project instead:

1. Create a project at [supabase.com](https://supabase.com) and enable the Email provider with "Confirm email" turned on.
2. Add this site's URL to the project's Auth redirect URLs.
3. Replace the `SUPABASE_URL` and `SUPABASE_ANON_KEY` constants at the top of `app.js` with the new project's URL and public anon key.

If either constant is emptied, the account panel simply explains that accounts are being set up, and the rest of the site works as normal.
