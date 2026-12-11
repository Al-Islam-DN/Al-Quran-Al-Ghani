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
- Read Uthmani Arabic with a **translation picker**: 11 verified editions — English (Sahih International, the default; Muhammad Asad; Pickthall), Urdu (Fatah Muhammad Jalandhari), Bengali, French (Hamidullah), Turkish (Diyanet), Indonesian, Persian (Fooladvand), Hindi (Faruq Khan), and Russian (Kuliev). Urdu and Persian render right-to-left in a suitable typeface; the choice is remembered (`alquran_translation_edition`) and the translation show/hide toggle works with every edition
- **13 reciters**, all with per-ayah audio: Mishary Rashid Alafasy, Mahmoud Khalil Al-Husary, Mohamed Siddiq El-Minshawi, Abdul Basit, Ali Al-Hudhaify, Maher Al Muaiqly, Saood ash-Shuraym, Ahmed ibn Ali al-Ajamy, Hani ar-Rifai, Abdullah Basfar, Muhammad Jibreel, Ibrahim Akhdar, and **Sheikh Yasser Al-Dosari**. Dosari's AlQuran Cloud edition is whole-surah only, Now it has the option to be displayed in our repeat section so his per-ayah files come from EveryAyah (`Yasser_Ad-Dussary_128kbps`, verified live) — he works like every other reciter: per-ayah play, highlight, repeat, range repeat, speed, and Echo routing. The choice is remembered; if a reciter fails to load, playback falls back to Alafasy with a note
- Play individual ayahs or a whole surah sequentially, with highlight + auto-scroll
- **Memorization repeat**: repeat each ayah 1x, 3x, 5x, 10x, 25x, 50x, or 100x (per-ayah play and Play-all), remembered between visits
- **Ayah range repeat**: set "From ayah" and "To ayah" in the reader and press **Play range** to loop that passage — the whole From–To block repeats the chosen repeat count of times (the status line shows range, round, and ayah, e.g. "range 2–3 · round 2/3 · ayah 2"). When From = To it is exactly the per-ayah repeat. Play-all still plays the whole surah from the top, and the single-ayah play buttons ignore the range. The range is remembered per surah
- **Playback speed**: 0.5x–4x, remembered between visits
- **Edit recitation panel**: the reader's top bar stays slim (Play all, Stop, status) — the recitation settings (reciter, repeat, From–To range + Play range, speed, and Echo) live behind an **Edit recitation** button at the top right of the bar. Clicking it slides in a settings sheet (right side on desktop, top sheet on mobile) and the Quran column visibly narrows to make room; playback is never interrupted, and the playing ayah is scrolled back into view after the layout settles. The panel closes with its Close button, the same Edit recitation button, or Esc, and its open state is session-only. The guided tour opens the panel automatically for the steps that point at these controls. The reading column itself is also a little narrower than the page (1060px max) with slightly tighter ayah cards and a one-notch-smaller default Arabic size (2.21rem at 100%, still adjustable with A−/A+)
- **Mic mode** (Chrome): recite along and the site follows you word-by-word, highlighting matched words and advancing ayah by ayah. Matching is a token-level **sequence alignment** (edit-distance) between the ayah and everything you have said so far, so slow recitation, fast recitation, stumbles, and repeated words are followed correctly instead of being flagged as wrong letters; a word the recognizer splits in two is treated as still-in-progress, not wrong. A live "Heard:" line shows what the browser is hearing, and recognition auto-restarts if the browser ends a session. Voice is processed by the browser only — nothing is recorded or sent anywhere
- **Mic mistake feedback**: words you skip are marked in rose ("missed") and words you say wrong in amber, right in the ayah, and a Mistakes panel under the mic status lists them per ayah (e.g. `Ayah 2 — missed: لِلَّهِ · heard "الكريم" for "ٱلرَّحِيمِ"`) with a session total ("Mistakes this session: N") that resets each time Mic mode starts. Mistakes are counted from final recognition results only, never from interim guesses, and stay visible on completed ayahs until Mic mode is turned off
- **Mic start anywhere**: each ayah has a 🎤 button that starts Mic mode at that ayah; while Mic mode is on, clicking any ayah moves the follow position there ("Following from ayah N"), and clicking a word starts following from that word. The session mistake count keeps running across jumps, and a mistake already recorded for an ayah is never counted twice
- **Echo — Masjid al-Haram sound**: an Echo toggle with a 0–300% strength slider (starts at 1%) in the reader routes playback through a Web Audio convolver reverb (generated impulse response + a short feedback delay) for a spacious masjid feel; toggle and level are remembered. Because that processing needs CORS-enabled audio, Echo playback uses the same reciter's per-ayah files from **EveryAyah** (which sends `Access-Control-Allow-Origin: *`) for 12 of the 13 reciters; with Echo off, playback uses the usual AlQuran Cloud files. Ibrahim Akhdar has no per-ayah EveryAyah files, so for him Echo keeps the honest fallback note and plays without echo
- **Prayer Times** (home page): times from the free Aladhan API — Hijri + Gregorian dates, the six daily times in 12-hour format, the next prayer highlighted with a live countdown, a calculation-method selector (ISNA, MWL, Egypt, Makkah/Umm al-Qura, Karachi), a city + country form, a "Use my location" button, and the Qibla direction in degrees when coordinates are known. Defaults to New York, United States (ISNA); method and location are remembered
- **Tafsir** per ayah from the Quran.com API, defaulting to Ma'arif al-Qur'an by Mufti Muhammad Shafi (English), plus Ibn Kathir in English, Urdu, and Arabic. Responses are cached per surah
- **Mushaf picker**: on a first visit (right after the Al-Islam MD notice, before the tour offer) a "Choose your Mushaf" card asks how you want to read, and the same choice lives in the reader's Mushaf menu: **Regular** (the continuous ayah list), **Uthmani — 15-line** (the printed Madani mushaf itself: every page renders its real 15 lines, grouped from the Quran.com API's per-word line numbers — Prev/Next page controls with a "Page X of 604" label and the page's juz), or **Indo-Pak — 15-line** (the Hafizi print layout — 611 pages with equranschool numbering, the same page starts and ends as equranschool, e.g. 9:118–122 on page 207; the page boundaries are the print's own and each page's words are set into its 15 lines). In both 15-line modes the words flow line by line like a printed page with inline ayah-end ornaments, a per-ayah tools strip (play / start Mic here / bookmark) sits under each page, translations and tafsir appear below the page, and audio, Mic mode, and bookmarks all flip the page automatically when they move to an ayah on another page. The choice is remembered (`alquran_mushaf`) and replaces the old Script toggle; a stored script preference from before maps across (Indo-Pak → Indo-Pak, Uthmani → Regular)
- Adjustable Arabic text size, translation show/hide, last-read bookmark + Continue Reading
- Fixed "Made By Al-Islam MD" badge (bottom-right); hovering it re-shows the one-time visitor notice
- **Guided tour**: a "Take a tour" button on the home page walks through search, Continue Reading, the reciter picker, Play all + speed, repeat, Mic mode, Tafsir, and the badge. First-time visitors are offered the tour once, after the Al-Islam MD notice and the mushaf picker (in that order, never stacked)
- **Hifz mode** (memorization): a reader toggle that hides the Arabic progressively — First-letter hints, Full blur, or Hidden — at the word level, so tapping a word reveals just that word. Reveal all / Hide all buttons and a per-ayah reveal button are included; the chosen level is remembered, the reveals are per-session. With Mic mode on at the same time, words are revealed automatically as you recite them correctly, and missed words stay hidden until tapped
- **Word-by-word**: a reader toggle that shows each Arabic word's English gloss beneath it (Quran.com API word data, cached per surah). Hovering a word — or tapping it — lifts the word slightly and floats a small label directly above it with its gloss and transliteration, Quran.com style (in the 15-line mushaf modes this hover label is on by default, and no glosses are printed under the words so the pages stay clean). If an ayah's word segmentation differs from the text, that ayah shows a short "not available" note instead of misaligned glosses. The toggle is remembered
- **Bookmarks with notes, synced**: the star keeps its last-read meaning and also saves the ayah to a Bookmarks list on the home page, where each bookmark can carry a note and be tapped to jump back. Signed out, bookmarks live in the browser only; signed in, they sync to Supabase (local ones upload on first sign-in, and the two sets merge). Sync needs the `bookmarks` table from `supabase-bookmarks.sql` in the project root — run that SQL once in the Supabase dashboard; until then, sync quietly no-ops and local bookmarks keep working
- **Search the Quran**: a home-page search box over the English translation (Quran.com search API), with highlighted snippets; tapping a result opens the reader at that ayah (and flips the mushaf page in page mode)
- **Ayah of the Day**: a home-page card with one ayah per day — the same all day, chosen by a hash of the local date over the full ayah index — plus a Share button that draws it (Arabic, translation, reference, site branding in emerald/gold) onto a 1080×1080 canvas and shares or downloads it as a PNG
- **Installable + offline (PWA)**: a web app manifest with 192/512 icons (converted from the site logo) makes the site installable; a service worker caches the app shell cache-first and AlQuran Cloud responses stale-while-revalidate, so previously read surahs open offline. A per-surah **Download audio** button caches that surah's per-ayah MP3s (current reciter) for offline Play-all, with a remove option. If the service worker ever fails, the site works exactly as before
- **Optional accounts** (Supabase Auth): email + password sign-in with email confirmation, a verification alert with resend, and an account panel. Sign-in errors are shown exactly as Supabase reports them, confirmation links return to whichever domain served the page, and an expired/invalid link lands on a panel offering a fresh email instead of failing silently. Subscriptions are not built yet — the account menu carries a disabled "Premium — coming soon" placeholder. Nothing on the site is locked behind an account
- **Forgot password**: the Sign-in tab has a "Forgot password?" link that opens a Reset view; submitting it calls Supabase's password-reset email (sent by Supabase Auth) and always shows the same confirmation — "If an account exists for that email, a recovery link is on its way" — with quick-open buttons for Gmail, Outlook, and Apple Mail. The recovery link returns to the site and opens a "Set a new password" view (new password + confirmation, with the strength hint); submitting updates the password, signs you in, and clears the recovery parameters from the URL. An expired recovery link shows the error and offers to send a fresh link. Questions are directed to support-al-islam-md@agentmail.to (also in the account panel footer) — that address is a contact for help only; the reset email itself is sent by Supabase, and sending it *from* the support address would need custom SMTP, which is out of scope
- **Copy / share an ayah**: every ayah (card list and the 15-line tools strip alike) has a ⧉ copy button — Arabic + translation + reference (e.g. "— Surah Al-Baqarah 2:255") to the clipboard, with "Copied ✓" feedback and a legacy fallback — and a ↗ share button using the system share sheet where available, otherwise copying a deep link (`#2:255`) that opens the reader scrolled to that ayah with a brief highlight
- **Go to ayah + keyboard shortcuts**: a small "Ayah #" box in the reader toolbar jumps to any ayah (Enter works, invalid numbers shake with a hint, mushaf modes flip to the right page); in the reader, **Space** plays/pauses, **←** goes to the next ayah and **→** to the previous (RTL flow) — ignored while typing or while a panel/modal is open
- **Hijri date** in the header (Umm al-Qura calendar via `Intl`, hidden gracefully where unsupported), a **🎲 Random ayah** button on the home page (uniform over all ayahs, weighted by surah length), a **surah info line** in the reader header (Makki/Madani · ayah count · name meaning, from the already-fetched surah index), and **Export bookmarks** — downloads your saved ayahs (reference, Arabic when that surah is loaded, note, deep link) as a `.txt` file, signed in or out. The prayer card's next-prayer line reads "Next: Maghrib in 2h 14m" with the live countdown (after Isha it counts to tomorrow's Fajr)
- Responsive dark emerald-and-gold design

## Notes & limitations

- Echo routing: the main audio CDN (cdn.islamic.network) does not send CORS headers, so its files cannot go through Web Audio. Echo therefore plays the same reciter's files from EveryAyah (CORS-enabled, verified live) for the 12 reciters who have per-ayah files there. Ibrahim Akhdar is the exception — EveryAyah hosts only zips for him — so with Akhdar selected, Echo shows "Echo isn't available for Ibrahim Akhdar yet — playing without echo" and plays normally.
- Prayer times after Isha: the "next prayer" shown is tomorrow's Fajr, using today's Fajr time as an approximation, and it is labeled "(tomorrow)".
- AlQuran Cloud has no Indo-Pak *text* edition, so Indo-Pak mode applies the Nastaliq typeface to the same Uthmani text rather than switching the underlying script text.
- Indo-Pak has no page-by-page layout: the Quran.com API's Indo-Pak text endpoint carries no Indo-Pak page numbers (its by-page endpoint only exposes Madani page numbers), so there is no verified Indo-Pak pagination to page by — checked live. The Uthmani page mode uses the Madani `page` field (1–604) that AlQuran Cloud returns on every ayah.
- Ma'arif al-Qur'an tafsir is grouped commentary — some ayahs share one tafsir entry, so not every ayah shows its own block.
- Mic mode needs Chrome (Web Speech API) and microphone permission.

## Data sources

- AlQuran Cloud API (free, no key): surah index, `quran-uthmani` text (including each ayah's Madani `page` number), the 11 translation editions, and per-ayah audio editions
- EveryAyah (free): per-ayah MP3s for Sheikh Yasser Al-Dosari (`Yasser_Ad-Dussary_128kbps`), whose AlQuran Cloud edition is whole-surah only, and the CORS-enabled per-ayah files Echo playback routes through for 12 reciters
- Quran.com API v4 (free, no key): tafsir resources and per-chapter tafsir content, word-by-word data (word translation + transliteration), and translation search
- Aladhan API (free, no key): prayer times by coordinates or city, with Hijri dates
- Supabase (optional, accounts only): loaded from CDN; see below

No build step is required.

## Releases & caching

`vercel.json` sets `Cache-Control: public, max-age=0, must-revalidate` for `/`, `*.html`, `*.js`, and `*.css`, so browsers revalidate on every visit and updates show immediately; images (`*.webp`) stay cacheable for a day. As a second guard, `index.html` references `styles.css` and `app.js` with a version query (e.g. `app.js?v=2026.12.08.4`) — **bump that token on every release** so a cached index page can never pair with stale assets.

## Accounts setup

Sign-ins run on Supabase Auth and are **live**: the two marked constants at the very top of `app.js` hold this site's Supabase project URL and public anon key, and the project has the Email provider enabled with "Confirm email" turned on — so creating an account sends a confirmation email, and the site shows its verification alert (with resend) until the link is clicked.

**Password reset** works the same way: "Forgot password?" in the sign-in panel sends Supabase's own recovery email (`resetPasswordForEmail`, returning to this site), the site shows an anti-enumeration confirmation ("If an account exists for that email, a recovery link is on its way") with Gmail/Outlook/Apple Mail quick-open buttons, and the returning link (detected via `type=recovery` / the `PASSWORD_RECOVERY` event) opens a "Set a new password" panel that calls `updateUser`. The reset email is sent **by Supabase** (from Supabase Auth) — the support address shown in the panel, support-al-islam-md@agentmail.to, is only a contact for help; sending reset mail *from* that address would require configuring custom SMTP in Supabase, which has not been done. The project's Auth redirect URLs must include this site's URL or the recovery link will not land back here.

To point the site at a different Supabase project instead:

1. Create a project at [supabase.com](https://supabase.com) and enable the Email provider with "Confirm email" turned on.
2. Add this site's URL to the project's Auth redirect URLs.
3. Replace the `SUPABASE_URL` and `SUPABASE_ANON_KEY` constants at the top of `app.js` with the new project's URL and public anon key.

If either constant is emptied, the account panel simply explains that accounts are being set up, and the rest of the site works as normal.
## Muslim AI popup

A floating **Muslim AI** assistant (bottom-left) answers with cited sources:
Quran verses, tafsir, word-by-word meanings, hadith, surah information, the
99 Names of Allah, and the verse of the day. It works immediately with no
key in **source-backed mode** via the ConnectorBay Quran REST API
(`https://quran.connectorbay.com/v1/tools/<tool>`), rendering the returned
Quran/Hadith/tafsir text with references — reference only, never fatwa.

Optionally, general conversational questions can be answered by **Akhi.ai**
(adab-first Muslim AI, model `akhi-chat`) through the Vercel serverless
function `api/muslim-ai.js`. To enable it:

1. Create an Akhi.ai account and generate an API key (free beta currently
   includes an allowance — 500 requests + 10 realtime minutes — then it
   becomes usage-based/paid, so watch usage).
2. In Vercel project settings → Environment Variables, add
   `AKHI_API_KEY` with that key. **Never** put the key in this repo or in
   client code, and never paste it into chat.
3. Redeploy. The popup status line switches to "Akhi Muslim AI"; exact
   verse/tafsir/search questions still use cited source cards.

Without the env var the function returns `503 {configured:false}` and the
popup stays in source-backed mode automatically.

## If Any Mistakes Are Found Please Contact me with My Business details in my web, By Hovering Over the Made By Al-Islam MD Badge On the bottom right.

# JAK For Checking Al-Islam MD's Quran Website!

