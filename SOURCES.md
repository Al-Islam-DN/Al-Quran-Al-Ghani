# Al-Ghani — verified sources for the Dec 8 expansion

Research notes, Dec 8, 2026 (checked live). The site currently uses the
AlQuran Cloud API (`quran-uthmani`, `en.sahih`, `ar.alafasy`). That source
does NOT cover three of the new features — the working sources are below.

## 1. Multiple reciters — Yasser Al-Dosari is NOT in AlQuran Cloud

> **CORRECTION (later on Dec 8, verified live):** this section's headline
> claim is wrong. A Dosari edition DOES exist in AlQuran Cloud —
> `ar.yasseraldossari`, type `surahbysurah` — it simply does not appear in
> the format/audio edition listing that was searched. See the addendum at
> the end of this file. The site now uses that edition for whole-surah
> Dosari playback; the everyayah source below remains a valid per-ayah
> alternative if per-ayah Dosari is ever wanted.

Checked live Dec 8: `https://api.alquran.cloud/v1/edition/format/audio`
lists Alafasy, Husary, Minshawi, Abdul Basit, Hudhaify, Maher Al Muaiqly,
Shuraym, Sudais and others. A find for "Dosari" returns nothing — no
Yasser Al-Dosari edition exists there.

Working source — everyayah.com (verse-by-verse MP3s, 6,350 ayahs):
- Folder: `Yasser_Ad-Dussary_128kbps` (note the spelling "Dussary")
- URL pattern: `https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/SSSAAA.mp3`
  e.g. Al-Fatihah 1: `.../001001.mp3` (verified in search results)
- Same set mirrored, with per-file MD5/SHA-256 manifests, at
  `https://huggingface.co/datasets/maqra-project/yasser-ad-dossari-128kbps`
- Attribution: everyayah.com asks that products using its audio link back
  to https://everyayah.com/ — add that credit on the site.

The other reciters Dawud named (Alafasy, Husary, Minshawi, Abdul Basit,
Hudhaify, Maher Al Muaiqly, Shuraym) ARE in AlQuran Cloud as
`ar.alafasy`, `ar.husary`, `ar.minshawi`, `ar.abdulbasitmurattal`,
`ar.hudhaify`, `ar.mahermuaiqly`, `ar.saoodshuraym`, so they can stay on
the current source; only Yasser Al-Dosari needs the everyayah URL pattern.

## 2. Tafsir by Mufti Muhammad Shafi — NOT in AlQuran Cloud

Checked live Dec 8: `https://api.alquran.cloud/v1/edition/type/tafsir`
returns only Arabic tafsirs (Muyassar, Jalalayn, Qurtubi, Miqbas, Waseet,
Baghawi). No Ma'ariful Quran.

Working source — Quran.com API v4:
- Tafsir list: `https://api.quran.com/api/v4/resources/tafsirs`
- Entry: id **168**, "Ma'arif al-Qur'an", author **Mufti Muhammad Shafi**,
  language English, slug `en-tafsir-maarif-ul-quran`
- Verified live for 1:1:
  `https://api.quran.com/api/v4/tafsirs/168/by_ayah/1:1` returns the full
  English Ma'arif al-Qur'an text for that ayah.
- Same endpoint pattern works per ayah: `/tafsirs/168/by_ayah/{surah}:{ayah}`

## 3. Indo-Pak font — NOT a text edition in AlQuran Cloud

Checked live Dec 8: `https://api.alquran.cloud/v1/edition/format/text`
has no `indopak` edition (find returns nothing). Indo-Pak is a
script + font pair, not a separate AlQuran Cloud text.

Working source — Quran Foundation API v4 (same API as the tafsir):
- Field `text_indopak_nastaleeq` (mushaf IDs 3, 6, 7), with the matching
  font `indopak-nastaleeq-waqf-lazim-v4.2.1` — per
  https://api-docs.quran.com/docs/tutorials/fonts/font-rendering/
- The older `text_indopak` field is deprecated; use
  `text_indopak_nastaleeq`. With any other font, waqf signs and
  verse-end markers will not render correctly.
- Alternatives if that font is hard to load: Tarteel's QUL Indopak
  scripts (https://qul.tarteel.ai/resources/quran-script), or
  QuranWBW's "AlQuran IndoPak" font — the latter asks for written
  permission before distribution, so prefer the Quran Foundation font.

## 4. Translations in many languages — AlQuran Cloud DOES cover this

Checked live Dec 8 in the text-editions list: translations exist for
English, Urdu (`ur.jalandhry`, `ur.jawadi`, `ur.kanzuliman`, `ur.qadri`,
`ur.junagarhi`, `ur.maududi`, `ur.ahmedali`), French, German, Turkish,
Russian, Persian, Hindi, Bengali, Indonesian, and more. No new source
needed — keep the current API and add a translation picker.

## Notes for the build

- Ayat repeat up to 100x and speed up to 2.5x are player logic, no new
  source needed.
- Mic mode (listen and follow along) uses Chrome's Web Speech API and
  needs microphone permission; voice stays in the browser.

## Addendum (Dec 8, later) — Dosari edition + CDN CORS, verified live

- `GET https://api.alquran.cloud/v1/surah/1/ar.yasseraldossari` returns
  200. The edition is type `surahbysurah`: the response's top-level
  `data.audio` is
  `https://cdn.islamic.network/quran/audio-surah/128/ar.yasseraldossari/1.mp3`
  and its ayahs carry NO per-ayah `audio` field. A HEAD request on that
  URL returns 200 OK, `Content-Type: audio/mpeg`, ~1.3 MB — the file
  plays. The site therefore offers Dosari as a whole-surah reciter.
- CORS check on the audio CDN: `cdn.islamic.network` returns NO
  `Access-Control-Allow-Origin` header (GET with an Origin header), and
  an OPTIONS preflight returns 403 Forbidden. Consequence for the Echo
  (Web Audio reverb) feature: the browser cannot route this CDN's audio
  through Web Audio, so Echo falls back to plain playback with a note.
  The site keeps Echo on a separate audio element with
  `crossOrigin="anonymous"` so normal playback is never affected.

## Addendum 2 (Dec 8, later still) — Dosari per-ayah via EveryAyah + mushaf page data

- **Dosari is per-ayah now.** The EveryAyah pattern from section 1 was
  verified with ranged GETs (not just search results): `001001`,
  `002255`, `002286`, `036001`, and `114006` under
  `https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/` all return
  HTTP 206 with `Content-Type: audio/mpeg`, and a bogus file (`999999`)
  returns 404. The site synthesizes Dosari's per-ayah URLs from that
  folder, so he is a full per-ayah reciter. The AlQuran Cloud
  whole-surah edition is no longer used for him.
- **Madani page numbers:** `GET /v1/surah/36/quran-uthmani` confirms
  every ayah carries a `page` field (surah 36 spans pages 440–445 of
  604). The Uthmani 15-line page mode groups the open surah's ayahs by
  this field.
- **Indo-Pak pagination: NOT available.** Quran.com's
  `/api/v4/quran/verses/indopak` returns `text_indopak` per verse but no
  page field, and `/api/v4/verses/by_page/{n}` only exposes Madani
  `page_number`s. With no verified Indo-Pak page data, Indo-Pak ships
  as the Nastaliq font view (continuous), labeled as such in the
  picker.

## Addendum 4 (Dec 9) — TRUE 15-line mushaf data (per-word line numbers)

Verified live against the Quran.com API v4 before building:

- **Uthmani (Madani) line data: REAL.**
  `GET https://api.quran.com/api/v4/verses/by_page/1?words=true&word_fields=transliteration,translation,line_number,page_number&per_page=50`
  returns every word with `line_number` and `page_number` (page 1:
  ayah 1:1's words are all `line_number: 2, page_number: 1` — line 1
  is the surah header zone). `GET /v4/verses/by_page/300?...` spans
  lines 1–15. `GET /v4/verses/by_chapter/36?words=true&word_fields=text_uthmani,transliteration,translation,line_number,page_number`
  gives the same per word (36:1 on page 440, line 6), and each verse
  carries `juz_number`. So the Madani 604-page / 15-line layout is
  exactly reproducible: the Uthmani 15-line mode groups the open
  surah's words by (page, line) from `by_chapter` (which also feeds
  word-by-word) and renders exactly 15 line rows per page.
- **Indo-Pak line data: NOT available — checked exhaustively.**
  `GET /v4/verses/by_page/1?mushaf=3&words=true&word_fields=text_indopak,transliteration,translation,line_number,page_number`
  returns real Indo-Pak word text (`text_indopak`), but with the
  SAME Madani pagination. Cross-checks: `by_chapter/36` with
  `mushaf` = 2, 3, 4, 5, 6 and 7 all return 36:1 at page 440, line 6
  (identical to the default mushaf), and `by_chapter/114?mushaf=3`
  ends at page 604 — the `mushaf` parameter changes only the word
  TEXT, never the pagination. No endpoint exposes the Indo-Pak
  mushaf's own page/line breaks. (`text_indopak` also works via
  `word_fields` on `by_chapter` without any `mushaf` parameter.)
- **Consequence:** Uthmani — 15-line renders the real printed pages.
  Indo-Pak — 15-line is OUR OWN TYPESETTING: the API's Indo-Pak word
  text is measured in the browser (canvas measureText in the
  Nastaliq typeface) and packed greedily into lines of the page
  width, 15 lines per page — a genuine 15-lines-per-page view whose
  breaks are computed by this app, and the picker copy says so.

## Addendum 3 (Dec 9) — Echo CORS, translations, word data, search, mic alignment

- **EveryAyah sends CORS headers; the AlQuran Cloud CDN does not.**
  Ranged GETs with `Origin: https://al-quran-al-ghani.vercel.app`
  against `https://everyayah.com/data/{folder}/SSSAAA.mp3` (samples
  001001, 002255, 036001, 114006) returned HTTP 206, `audio/mpeg`, and
  `Access-Control-Allow-Origin: *` for 12 of the 13 reciters. Folder
  map used for Echo routing (and Dosari playback): Alafasy
  `Alafasy_128kbps`, Husary `Husary_128kbps`, Minshawi
  `Minshawy_Murattal_128kbps`, Abdul Basit
  `Abdul_Basit_Murattal_192kbps`, Hudhaify `Hudhaify_128kbps`, Maher
  Al Muaiqly `MaherAlMuaiqly128kbps`, Saood ash-Shuraym
  `Saood_ash-Shuraym_128kbps`, Ahmed ibn Ali al-Ajamy
  `ahmed_ibn_ali_al_ajamy_128kbps`, Hani ar-Rifai
  `Hani_Rifai_192kbps`, Abdullah Basfar `Abdullah_Basfar_192kbps`,
  Muhammad Jibreel `Muhammad_Jibreel_128kbps`, Yasser Al-Dosari
  `Yasser_Ad-Dussary_128kbps`. **Exception:** Ibrahim Akhdar's folders
  (`Ibrahim_Akhdar_64kbps` / `_32kbps`) contain only zip archives and
  PageMp3s — the per-ayah pattern 404s — so he has no Echo source and
  keeps the fallback note. Echo therefore plays the same reciter's
  EveryAyah file through the Web Audio graph; non-Echo playback is
  unchanged. (Header-level verification only; a real in-browser audio
  routing check needs the live site.)
- **Translation editions** (from
  `https://api.alquran.cloud/v1/edition/format/text`, fetched live;
  text spot-verified for surah 1 and 36 on the Urdu and Persian
  editions): `en.sahih` (default), `en.asad`, `en.pickthall`,
  `ur.jalandhry` (RTL), `bn.bengali`, `fr.hamidullah`, `tr.diyanet`,
  `id.indonesian`, `fa.fooladvand` (RTL), `hi.farooq`, `ru.kuliev`.
- **Word-by-word** — Quran.com API v4, verified live:
  `GET /api/v4/verses/by_chapter/{n}?words=true&word_fields=text_uthmani,translation,transliteration&per_page=50`
  returns `verses[].words[]` with `char_type_name` ('word' vs the 'end'
  ayah marker), `text_uthmani`, `translation.text`,
  `transliteration.text`. The site aligns API words to its own word
  spans by order and only when the counts match; otherwise the ayah
  shows a "not available" note.
- **Translation search** — Quran.com API v4, verified live:
  `GET /api/v4/search?q={query}&size=20&page=1` returns
  `search.results[]` with `verse_key`, Arabic `text`, and
  `translations[]` whose text wraps matches in `<em>` tags. Snippets
  are rebuilt as DOM text nodes (the `<em>` segments become
  `<strong>`) — remote HTML is never injected.
- **Mic matching** is now a token-level sequence alignment
  (Needleman–Wunsch edit distance over alif-insensitively normalized
  words) between the ayah and the accumulated final-result buffer:
  matched = diagonal matches, missed = deletions the reciter has
  moved past, wrong = substitutions. Three guards keep pace from
  creating false mistakes: consecutive duplicate spoken tokens are
  collapsed (stumbles) unless the ayah itself repeats the word;
  split tokens are merged when their concatenation is the expected
  word, and a trailing strict-prefix token counts as in-progress;
  frontier deviations are held as "pending" and only committed when
  the reciter moves past them or the ayah completes (a pending missed
  word that is later said is discarded; a pending wrong word is not).
- **Bookmarks sync** uses a `bookmarks` table in the site's Supabase
  project — the SQL (table + RLS own-rows policies) is in
  `supabase-bookmarks.sql` in the project root and must be run once in
  the Supabase dashboard; the app treats every sync failure as
  "local only" until then.
- **Offline**: `sw.js` keeps three versioned caches — shell
  (`alquran-shell-*`, cache-first), API (`alquran-api-*`,
  stale-while-revalidate for AlQuran Cloud), and audio
  (`alquran-audio-v1`, filled only by the explicit Download audio
  button; audio hosts are cache-first reads, never auto-stored).

## Addendum 5 (Dec 10) — Indo-Pak Hafizi page boundaries; mushaf=6 re-checked

- **Quran.com `mushaf=6` is NOT Indo-Pak pagination — re-verified
  live.** `verses/by_chapter/{1,2,9,114}` and `verses/by_page/{1,2,3,
  21,22,206,282,586,604}` with `mushaf` = 1..7 (and `mushaf_id=6`)
  all return identical Madani line/page numbers (114 ends on page
  604; `by_page/605` and `by_page/610` 404). The `mushaf` parameter
  changes only word text. (9:118-122 sits on Madani page 206 and on
  equranschool page 207 — a coincidence of the two 15-line layouts,
  not an offset that holds: Al-Baqarah starts Madani p.2 / Hafizi
  p.2 / equranschool p.3, and An-Nas ends Madani p.604 / Hafizi
  p.610 / equranschool p.611.)
- **Hafizi boundaries embedded instead.** The 15-line Hafizi print
  has 610 text pages (Al-Fatiha p.1, An-Nas ends p.610), each page
  ending at an ayah; printed copies and equranschool number them
  +1 (title page), giving 611. The first ayah of every Hafizi page
  was taken from AmalKit's published 15-line Quran para index
  (amalkit.com/15-line-quran/para-1..30, rebuilt from the Imdadia
  Hafezi print) and machine-validated: all 610 pages present,
  perfectly contiguous, 9:118-122 = Hafizi p.206 = equranschool
  p.207. Embedded as `HAFIZI_PAGE_STARTS` in app.js; each exact
  page's words are balanced across its 15 lines in the browser
  (line breaks within a page are set by the app; page starts/ends
  are the print's). QUL's "Indopak 15 lines layout (Qudratullah)"
  JSON would give exact line breaks too, but its download requires
  a QUL account sign-in.


## Addendum 6 — Muslim AI popup sources (2026-12-10)

- **ConnectorBay Quran REST** (`https://quran.connectorbay.com/v1/tools/<tool>`,
  keyless, CORS `Access-Control-Allow-Origin: *`): tools used are `verse`,
  `search_quran`, `search_hadith`, `tafsir` (max_chars minimum 1000),
  `word_by_word`, `surah_info` (surah as string), `names_of_allah`, and
  `verse_of_the_day`. Responses carry cited source text (Quran text and
  Saheeh International translation via alquran.cloud / Islamic Network,
  hadith with sunnah.com links, Ibn Kathir Abridged tafsir) and state they
  are reference, not fatwa. The popup renders this text with references and
  does not synthesize rulings.
- **Akhi.ai Muslim AI API** (optional): OpenAI-compatible base URL
  `https://app.akhi.ai/api/v1`, model `akhi-chat`, adab-first / halal-only /
  scholar-deferring. Requires an account API key, kept only in the Vercel
  `AKHI_API_KEY` environment variable and called from `api/muslim-ai.js`.
  Free beta allowance at time of writing: 500 requests + 10 realtime
  minutes, then usage-based pricing.
