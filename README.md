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
- **13 reciters**, all with per-ayah audio: Mishary Rashid Alafasy, Mahmoud Khalil Al-Husary, Mohamed Siddiq El-Minshawi, Abdul Basit, Ali Al-Hudhaify, Maher Al Muaiqly, Saood ash-Shuraym, Ahmed ibn Ali al-Ajamy, Hani ar-Rifai, Abdullah Basfar, Muhammad Jibreel, Ibrahim Akhdar, and **Sheikh Yasser Al-Dosari**. Dosari's AlQuran Cloud edition is whole-surah only, Now it has the option to be displayed in our repeat section so his per-ayah files come from EveryAyah (`Yasser_Ad-Dussary_128kbps`, verified live) — he works like every other reciter: per-ayah play, highlight, repeat, range repeat, speed, and Echo routing. The choice is remembered; if a reciter fails to load, playback falls back to Alafasy with a note
- Play individual ayahs or a whole surah sequentially, with highlight + auto-scroll
- **Memorization repeat**: repeat each ayah 1x, 3x, 5x, 10x, 25x, 50x, or 100x (per-ayah play and Play-all), remembered between visits
- **Ayah range repeat**: set "From ayah" and "To ayah" in the reader and press **Play range** to loop that passage — the whole From–To block repeats the chosen repeat count of times (the status line shows range, round, and ayah, e.g. "range 2–3 · round 2/3 · ayah 2"). When From = To it is exactly the per-ayah repeat. Play-all still plays the whole surah from the top, and the single-ayah play buttons ignore the range. The range is remembered per surah
- **Playback speed**: 0.5x–2.5x, remembered between visits
- **Mic mode** (Chrome): recite along and the site follows you word-by-word, highlighting matched words and advancing ayah by ayah. Matching tolerates skipped or stumbled words, a live "Heard:" line shows what the browser is hearing, and recognition auto-restarts if the browser ends a session. Voice is processed by the browser only — nothing is recorded or sent anywhere
- **Mic mistake feedback**: words you skip are marked in rose ("missed") and words you say wrong in amber, right in the ayah, and a Mistakes panel under the mic status lists them per ayah (e.g. `Ayah 2 — missed: لِلَّهِ · heard "الكريم" for "ٱلرَّحِيمِ"`) with a session total ("Mistakes this session: N") that resets each time Mic mode starts. Mistakes are counted from final recognition results only, never from interim guesses, and stay visible on completed ayahs until Mic mode is turned off
- **Mic start anywhere**: each ayah has a 🎤 button that starts Mic mode at that ayah; while Mic mode is on, clicking any ayah moves the follow position there ("Following from ayah N"), and clicking a word starts following from that word. The session mistake count keeps running across jumps, and a mistake already recorded for an ayah is never counted twice
- **Echo — Masjid al-Haram sound**: an Echo toggle with a wet-mix slider in the reader routes playback through a Web Audio convolver reverb (generated impulse response + a short feedback delay) for a spacious masjid feel; toggle and level are remembered. See the limitation note below about the audio CDN and CORS
- **Prayer Times** (home page): times from the free Aladhan API — Hijri + Gregorian dates, the six daily times in 12-hour format, the next prayer highlighted with a live countdown, a calculation-method selector (ISNA, MWL, Egypt, Makkah/Umm al-Qura, Karachi), a city + country form, a "Use my location" button, and the Qibla direction in degrees when coordinates are known. Defaults to New York, United States (ISNA); method and location are remembered
- **Tafsir** per ayah from the Quran.com API, defaulting to Ma'arif al-Qur'an by Mufti Muhammad Shafi (English), plus Ibn Kathir in English, Urdu, and Arabic. Responses are cached per surah
- **Mushaf picker**: on a first visit (right after the Al-Islam MD notice, before the tour offer) a "Choose your Mushaf" card asks how you want to read, and the same choice lives in the reader's Mushaf menu: **Regular** (the continuous ayah list), **Uthmani — 15-line pages** (page-by-page reading grouped by the real Madani page numbers the AlQuran Cloud ayah data carries — Prev/Next page controls with a "Page X of 604" label; audio, Mic mode, tafsir, and bookmarks all flip the page automatically when they move to an ayah on another page), or **Indo-Pak** (the Nastaliq font view, continuous). The choice is remembered (`alquran_mushaf`) and replaces the old Script toggle; a stored script preference from before maps across (Indo-Pak → Indo-Pak, Uthmani → Regular)
- Adjustable Arabic text size, translation show/hide, last-read bookmark + Continue Reading
- Fixed "Made By Al-Islam MD" badge (bottom-right); hovering it re-shows the one-time visitor notice
- **Guided tour**: a "Take a tour" button on the home page walks through search, Continue Reading, the reciter picker, Play all + speed, repeat, Mic mode, Tafsir, and the badge. First-time visitors are offered the tour once, after the Al-Islam MD notice and the mushaf picker (in that order, never stacked)
- **Optional accounts** (Supabase Auth): email + password sign-in with email confirmation, a verification alert with resend, and an account panel. Subscriptions are not built yet — the account menu carries a disabled "Premium — coming soon" placeholder. Nothing on the site is locked behind an account
- Responsive dark emerald-and-gold design

## Notes & limitations

- Echo limitation: the audio CDN (cdn.islamic.network) does not send CORS headers, so the browser cannot route its files through Web Audio. When that happens, playback automatically falls back to normal sound with a short "Echo unavailable for this audio" note. The echo graph is fully wired and will work with any future CORS-enabled audio source.
- Prayer times after Isha: the "next prayer" shown is tomorrow's Fajr, using today's Fajr time as an approximation, and it is labeled "(tomorrow)".
- AlQuran Cloud has no Indo-Pak *text* edition, so Indo-Pak mode applies the Nastaliq typeface to the same Uthmani text rather than switching the underlying script text.
- Indo-Pak has no page-by-page layout: the Quran.com API's Indo-Pak text endpoint carries no Indo-Pak page numbers (its by-page endpoint only exposes Madani page numbers), so there is no verified Indo-Pak pagination to page by — checked live. The Uthmani page mode uses the Madani `page` field (1–604) that AlQuran Cloud returns on every ayah.
- Ma'arif al-Qur'an tafsir is grouped commentary — some ayahs share one tafsir entry, so not every ayah shows its own block.
- Mic mode needs Chrome (Web Speech API) and microphone permission.

## Data sources

- AlQuran Cloud API (free, no key): surah index, `quran-uthmani` text (including each ayah's Madani `page` number), `en.sahih` translation, and per-ayah audio editions
- EveryAyah (free): per-ayah MP3s for Sheikh Yasser Al-Dosari (`Yasser_Ad-Dussary_128kbps`), whose AlQuran Cloud edition is whole-surah only
- Quran.com API v4 (free, no key): tafsir resources and per-chapter tafsir content
- Aladhan API (free, no key): prayer times by coordinates or city, with Hijri dates
- Supabase (optional, accounts only): loaded from CDN; see below

No build step is required.

## Releases & caching

`vercel.json` sets `Cache-Control: public, max-age=0, must-revalidate` for `/`, `*.html`, `*.js`, and `*.css`, so browsers revalidate on every visit and updates show immediately; images (`*.webp`) stay cacheable for a day. As a second guard, `index.html` references `styles.css` and `app.js` with a version query (e.g. `app.js?v=2026.12.08.4`) — **bump that token on every release** so a cached index page can never pair with stale assets.

## Accounts setup

Sign-ins run on Supabase Auth and are **live**: the two marked constants at the very top of `app.js` hold this site's Supabase project URL and public anon key, and the project has the Email provider enabled with "Confirm email" turned on — so creating an account sends a confirmation email, and the site shows its verification alert (with resend) until the link is clicked.

To point the site at a different Supabase project instead:

1. Create a project at [supabase.com](https://supabase.com) and enable the Email provider with "Confirm email" turned on.
2. Add this site's URL to the project's Auth redirect URLs.
3. Replace the `SUPABASE_URL` and `SUPABASE_ANON_KEY` constants at the top of `app.js` with the new project's URL and public anon key.

If either constant is emptied, the account panel simply explains that accounts are being set up, and the rest of the site works as normal.
## If Any Mistakes Are Found Please Contact me with My Business details in my web, By Hovering Over the Made By Al-Islam MD Badge On the bottom right.

# JAK For Checking Al-Islam MD's Quran Website!

