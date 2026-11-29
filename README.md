# Multilingual Toolkit

A browser-based writing assistant for English, Assamese and Hindi.

## Current typing behaviour

- **English:** type normally using the English keyboard.
- **Assamese:** type Roman letters; choose a dropdown suggestion or press Space to transliterate the current word.
- **Hindi:** type Roman letters; choose a dropdown suggestion or press Space to transliterate the current word.
- Arrow Up/Down moves through suggestions, Enter selects, and Escape closes the dropdown.

## Dictionary files

- `data/assamese-words.json`: native Assamese word list exported from the XOBDO SQLite database. The browser creates a searchable Roman lookup index with Sanscript when the page loads.
- `data/hindi-words.json`: Roman-to-Devanagari entries generated from the included `hi.translit.sampled.train.tsv` dataset.
- Assamese vocabulary source: **XOBDO.org**, used with permission. Please retain this attribution when redistributing the Assamese word collection.
- Hindi transliteration source file: `hi.translit.sampled.train.tsv`; retain its original source/terms when redistributing.

## Run locally

Because the app loads JSON files with `fetch()`, open it through a local web server rather than directly with `file://`.

For example, from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

Upload the contents of this project folder to the root of your GitHub repository, keeping the `data` folder and its JSON files in place. Then enable GitHub Pages from the repository's Settings.

## Important technical note

The Assamese source list contains native-script words, not official Roman spellings. Roman search keys are generated in the browser through Sanscript's ITRANS transliteration. Common user spellings may differ from ITRANS (for example, `x` versus `s` conventions), so this version is a functional integration step, not a guarantee that every informal Roman spelling will match. A curated Assamese Romanization dictionary can improve this later.

The Hindi word list is built from the included transliteration TSV. It contains multiple Roman spellings for some native words where the source provides them.

## Project credit

Created by Bidyut Kalita · bidyutscreations
