# Al-Quran Website

A dependency-free Quran reading and listening website built with plain HTML, CSS, and JavaScript.

## Run it

Open `index.html` in a browser, or serve this folder with any static file server, for example:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

An internet connection is required because Quran text, translation, recitation audio, and the Arabic web font load from public services.

## Features

- Browse and search all 114 surahs
- Read Uthmani Arabic with the Sahih International English translation
- Play individual ayahs or an entire surah sequentially with Mishary Alafasy recitation
- Highlight and auto-scroll to the ayah currently playing
- Adjust Arabic text size and hide or show the translation
- Save a last-read ayah bookmark in the browser and continue reading from the home page
- Responsive dark emerald-and-gold design

## Data source

The site uses the free AlQuran Cloud API:

- Surah index: `https://api.alquran.cloud/v1/surah`
- Surah editions: `quran-uthmani`, `en.sahih`, and `ar.alafasy`

No build step or API key is required.
