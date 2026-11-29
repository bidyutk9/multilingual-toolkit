# Multilingual Toolkit

Created by Bidyut Kalita — bidyutscreations.

A browser-based typing assistant for Assamese, Hindi and English.

## Features
- Roman-to-Assamese and Roman-to-Hindi phonetic typing using Sanscript.
- Live dictionary dropdown suggestions for Assamese and Hindi.
- English autocomplete suggestions.
- Arrow-key navigation, Enter selection and mouse selection.
- Text counters, copy, download and editing tools.

## Files
- `data/assamese-words.json`: Assamese vocabulary sourced from XOBDO.org.
- `data/hindi-words.json`: Roman/Hindi transliteration pairs generated from the included TSV corpus.
- `data/english-words.json`: English vocabulary sourced from XOBDO.org.

## Run
Serve this folder using a local web server (for example `python -m http.server 8000`) or publish it with GitHub Pages. Do not open `index.html` directly as a `file://` URL because browser fetch requests require HTTP.

## Attribution
Assamese and English vocabulary data: XOBDO.org. Please retain the source attribution and follow the permission and usage terms received from XOBDO.org.


## Dropdown autocomplete fixes (V3)

- Assamese word suggestions now use Bengali-script Sanscript transliteration as a fallback because the library may not provide an `assamese` scheme.
- Hand-checked Assamese Roman aliases (including `morom` → `মৰম`, `axom` → `অসম`) are prioritized.
- English autocomplete uses case-insensitive prefix matching and prioritizes exact matches.
- Suggestion dropdown visibility is explicitly managed for more reliable rendering.
- Hindi transliteration dictionary is retained.

### Deploy
Replace the repository files with the contents of this folder, keeping the `data/` directory at the repository root. After deployment, hard-refresh the page (Ctrl+Shift+R) to avoid cached JavaScript.
