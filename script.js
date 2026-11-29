
/* =========================================
   MULTILINGUAL TOOLKIT
   Created by Bidyut
   bidyutscreations
   Copyright © 2026 bidyutscreations
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* -------------------------------------
       1. GET HTML ELEMENTS
    ------------------------------------- */

    const textInput = document.getElementById("textInput");
    const languageSelect = document.getElementById("language");

    const characters = document.getElementById("characters");
    const words = document.getElementById("words");
    const sentences = document.getElementById("sentences");
    const paragraphs = document.getElementById("paragraphs");

    const editorHeading = document.getElementById("editorHeading");
    const typingHint = document.getElementById("typingHint");
    const status = document.getElementById("status");

    if (!textInput || !languageSelect) {
        console.error("Multilingual Toolkit: Required HTML elements not found.");
        return;
    }

    /* -------------------------------------
       2. STARTER WORD DATABASES
       These work even if JSON files fail.
    ------------------------------------- */

    const starterAssamese = [
        { roman: "mur", word: "মোৰ" },
        { roman: "mur", word: "মুৰ" },
        { roman: "mur", word: "মূৰ" },
        { roman: "moi", word: "মই" },
        { roman: "tumi", word: "তুমি" },
        { roman: "apuni", word: "আপুনি" },
        { roman: "ami", word: "আমি" },
        { roman: "amar", word: "আমাৰ" },
        { roman: "bhal", word: "ভাল" },
        { roman: "bhalpao", word: "ভালপাওঁ" },
        { roman: "axom", word: "অসম" },
        { roman: "axomiya", word: "অসমীয়া" },
        { roman: "namaskar", word: "নমস্কাৰ" },
        { roman: "dhonyobad", word: "ধন্যবাদ" },
        { roman: "pani", word: "পানী" },
        { roman: "ghor", word: "ঘৰ" },
        { roman: "manuh", word: "মানুহ" },
        { roman: "morom", word: "মৰম" },
        { roman: "xopun", word: "সপোন" },
        { roman: "jibon", word: "জীৱন" },
        { roman: "prithibi", word: "পৃথিৱী" },
        { roman: "bondhu", word: "বন্ধু" },
        { roman: "kitap", word: "কিতাপ" },
        { roman: "xomoy", word: "সময়" },
        { roman: "dhunia", word: "ধুনীয়া" }
    ];

    const starterHindi = [
        { roman: "mera", word: "मेरा" },
        { roman: "mera", word: "मेरी" },
        { roman: "mera", word: "मेरे" },
        { roman: "main", word: "मैं" },
        { roman: "mujhe", word: "मुझे" },
        { roman: "tum", word: "तुम" },
        { roman: "tumhara", word: "तुम्हारा" },
        { roman: "aap", word: "आप" },
        { roman: "ham", word: "हम" },
        { roman: "hum", word: "हम" },
        { roman: "achha", word: "अच्छा" },
        { roman: "accha", word: "अच्छा" },
        { roman: "pani", word: "पानी" },
        { roman: "ghar", word: "घर" },
        { roman: "dost", word: "दोस्त" },
        { roman: "pyar", word: "प्यार" },
        { roman: "zindagi", word: "ज़िंदगी" },
        { roman: "khushi", word: "खुशी" },
        { roman: "sapna", word: "सपना" },
        { roman: "samay", word: "समय" },
        { roman: "dhanyavad", word: "धन्यवाद" },
        { roman: "namaste", word: "नमस्ते" },
        { roman: "kitab", word: "किताब" },
        { roman: "sundar", word: "सुंदर" },
        { roman: "parivar", word: "परिवार" }
    ];

    let assameseWords = [...starterAssamese];
    let hindiWords = [...starterHindi];

    /* -------------------------------------
       3. LOAD JSON WORD DATABASES
    ------------------------------------- */

    function romanizeNativeWord(word, language) {
        if (typeof Sanscript === "undefined" || typeof Sanscript.t !== "function") {
            return "";
        }

        try {
            const sourceScheme = language === "as" ? "assamese" : "devanagari";
            return Sanscript.t(word, sourceScheme, "itrans")
                .toLowerCase()
                .replace(/[^a-z]/g, "");
        } catch (error) {
            console.warn("Could not romanize dictionary word:", word, error);
            return "";
        }
    }

    function cleanDatabase(data, language) {
        if (!Array.isArray(data)) return [];

        const cleaned = [];

        for (const item of data) {
            // Assamese source file is a plain array of native-script strings.
            if (typeof item === "string") {
                const word = item.trim();
                if (!word) continue;
                if (language === "as" && !/[\u0980-\u09FF]/.test(word)) continue;
                const roman = romanizeNativeWord(word, language);
                if (roman) cleaned.push({ roman, word });
                continue;
            }

            // Hindi source file contains roman/native-script objects.
            if (item && typeof item.roman === "string" &&
                typeof item.word === "string") {
                const roman = item.roman.trim().toLowerCase();
                const word = item.word.trim();
                if (roman && word) {
                    cleaned.push({
                        roman,
                        word,
                        frequency: Number(item.frequency) || 0
                    });
                }
            }
        }

        // Remove duplicate roman/native pairs and sort for fast prefix lookup.
        const unique = new Map();
        for (const item of cleaned) {
            const key = item.roman + "\u0000" + item.word;
            const previous = unique.get(key);
            if (!previous || (item.frequency || 0) > (previous.frequency || 0)) {
                unique.set(key, item);
            }
        }

        return Array.from(unique.values()).sort((a, b) =>
            a.roman.localeCompare(b.roman) ||
            (b.frequency || 0) - (a.frequency || 0) ||
            a.word.localeCompare(b.word)
        );
    }

    async function loadWordDatabases() {
        try {
            const [assameseResponse, hindiResponse] = await Promise.all([
                fetch("./data/assamese-words.json"),
                fetch("./data/hindi-words.json")
            ]);

            if (!assameseResponse.ok) {
                throw new Error("Assamese database could not be loaded.");
            }
            if (!hindiResponse.ok) {
                throw new Error("Hindi database could not be loaded.");
            }

            const [assameseData, hindiData] = await Promise.all([
                assameseResponse.json(),
                hindiResponse.json()
            ]);

            const loadedAssamese = cleanDatabase(assameseData, "as");
            const loadedHindi = cleanDatabase(hindiData, "hi");

            if (loadedAssamese.length) assameseWords = loadedAssamese;
            if (loadedHindi.length) hindiWords = loadedHindi;

            console.info("Assamese searchable entries:", assameseWords.length);
            console.info("Hindi searchable entries:", hindiWords.length);

            showStatus(
                "Dictionaries loaded: " +
                assameseWords.length.toLocaleString() +
                " Assamese entries · " +
                hindiWords.length.toLocaleString() +
                " Hindi entries"
            );
        } catch (error) {
            console.error("Dictionary loading error:", error);
            showStatus("Dictionary loading failed. Please refresh the page.");
        }
    }

    /* -------------------------------------
       4. CREATE SUGGESTION DROPDOWN
    ------------------------------------- */

    let suggestionBox = document.getElementById("suggestions");

    if (!suggestionBox) {
        suggestionBox = document.createElement("div");
        suggestionBox.id = "suggestions";
        suggestionBox.className = "suggestions";
        suggestionBox.setAttribute("role", "listbox");
        suggestionBox.setAttribute("aria-label", "Word suggestions");
        suggestionBox.hidden = true;

        textInput.insertAdjacentElement("afterend", suggestionBox);
    }

    const suggestionStyles = document.createElement("style");

    suggestionStyles.textContent = `
        .suggestions {
            position: relative;
            width: 100%;
            max-height: 190px;
            overflow-y: auto;
            margin-top: 6px;
            border: 1px solid #dedcf0;
            border-radius: 10px;
            background: #ffffff;
            box-shadow: 0 8px 22px rgba(45, 42, 100, 0.10);
            z-index: 100;
        }

        .suggestions[hidden] {
            display: none;
        }

        .suggestion-item {
            display: block;
            width: 100%;
            padding: 11px 15px;
            border: 0;
            border-bottom: 1px solid #eeeeF5;
            background: #ffffff;
            color: #25243a;
            text-align: left;
            font-family: inherit;
            font-size: 17px;
            cursor: pointer;
        }

        .suggestion-item:last-child {
            border-bottom: 0;
        }

        .suggestion-item:hover,
        .suggestion-item.active {
            background: #efedff;
            color: #5546d8;
        }

        .suggestion-roman {
            float: right;
            color: #88869b;
            font-size: 12px;
        }
    `;

    document.head.appendChild(suggestionStyles);

    let currentSuggestions = [];
    let selectedSuggestion = -1;

    /* -------------------------------------
       5. LANGUAGE HELPERS
    ------------------------------------- */

    function getLanguage() {
        return languageSelect.value;
    }

    function getCurrentDatabase() {
        const language = getLanguage();

        if (language === "as") return assameseWords;
        if (language === "hi") return hindiWords;

        return [];
    }

    function getTransliterationScheme() {
        if (getLanguage() === "as") return "assamese";
        if (getLanguage() === "hi") return "devanagari";

        return null;
    }

    /* -------------------------------------
       6. FIND ROMAN WORD BEFORE CURSOR
    ------------------------------------- */

    function getCurrentRomanWord() {
        const cursor = textInput.selectionStart;
        const beforeCursor = textInput.value.slice(0, cursor);

        const match = beforeCursor.match(/[a-zA-Z]+$/);

        if (!match) return null;

        return {
            word: match[0],
            start: cursor - match[0].length,
            end: cursor
        };
    }

    /* -------------------------------------
       7. HIDE SUGGESTIONS
    ------------------------------------- */

    function hideSuggestions() {
        suggestionBox.hidden = true;
        suggestionBox.innerHTML = "";

        currentSuggestions = [];
        selectedSuggestion = -1;
    }

    /* -------------------------------------
       8. DISPLAY LIVE SUGGESTIONS
    ------------------------------------- */

    function showSuggestions() {
        const language = getLanguage();

        if (language === "en") {
            hideSuggestions();
            return;
        }

        const currentWord = getCurrentRomanWord();

        if (!currentWord || currentWord.word.length < 1) {
            hideSuggestions();
            return;
        }

        const searchWord = currentWord.word.toLowerCase();
        const database = getCurrentDatabase();

        // Binary-search the sorted dictionary instead of scanning every entry.
        let low = 0;
        let high = database.length;

        while (low < high) {
            const mid = (low + high) >>> 1;
            if (database[mid].roman < searchWord) low = mid + 1;
            else high = mid;
        }

        const uniqueMatches = [];
        const seen = new Set();

        for (let i = low; i < database.length && uniqueMatches.length < 8; i++) {
            const item = database[i];
            if (!item.roman.startsWith(searchWord)) break;
            if (!seen.has(item.word)) {
                seen.add(item.word);
                uniqueMatches.push(item);
            }
        }

        currentSuggestions = uniqueMatches;
        selectedSuggestion = -1;

        suggestionBox.innerHTML = "";

        if (!currentSuggestions.length) {
            hideSuggestions();
            return;
        }

        currentSuggestions.forEach((item, index) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "suggestion-item";
            button.setAttribute("role", "option");
            button.setAttribute("aria-selected", "false");

            const wordText = document.createElement("span");
            wordText.textContent = item.word;

            const romanText = document.createElement("span");
            romanText.className = "suggestion-roman";
            romanText.textContent = item.roman;

            button.appendChild(wordText);
            button.appendChild(romanText);

            button.addEventListener("mousedown", event => {
                event.preventDefault();
                chooseSuggestion(index, "");
            });

            suggestionBox.appendChild(button);
        });

        suggestionBox.hidden = false;
    }

    /* -------------------------------------
       9. SELECT A SUGGESTION
    ------------------------------------- */

    function chooseSuggestion(index, separator = "") {
        if (
            index < 0 ||
            index >= currentSuggestions.length
        ) {
            return;
        }

        const selectedWord = currentSuggestions[index].word;
        const currentWord = getCurrentRomanWord();

        if (!currentWord) return;

        const before = textInput.value.slice(0, currentWord.start);
        const after = textInput.value.slice(currentWord.end);

        const replacement = selectedWord + separator;

        textInput.value = before + replacement + after;

        const newCursor = before.length + replacement.length;

        textInput.focus();
        textInput.setSelectionRange(newCursor, newCursor);

        hideSuggestions();
        updateCounters();
    }

    /* -------------------------------------
       10. KEYBOARD NAVIGATION
    ------------------------------------- */

    function moveSuggestionSelection(direction) {
        if (!currentSuggestions.length) return;

        const buttons = suggestionBox.querySelectorAll(
            ".suggestion-item"
        );

        if (!buttons.length) return;

        selectedSuggestion += direction;

        if (selectedSuggestion < 0) {
            selectedSuggestion = currentSuggestions.length - 1;
        }

        if (selectedSuggestion >= currentSuggestions.length) {
            selectedSuggestion = 0;
        }

        buttons.forEach((button, index) => {
            const active = index === selectedSuggestion;

            button.classList.toggle("active", active);
            button.setAttribute("aria-selected", String(active));
        });

        buttons[selectedSuggestion].scrollIntoView({
            block: "nearest"
        });
    }

    /* -------------------------------------
       11. SANSCRIPT CONVERSION
    ------------------------------------- */

    function convertRomanWord(romanWord) {
        const scheme = getTransliterationScheme();

        if (!scheme) return romanWord;

        if (
            typeof Sanscript === "undefined" ||
            typeof Sanscript.t !== "function"
        ) {
            console.warn("Sanscript library is unavailable.");
            return romanWord;
        }

        try {
            let converted = Sanscript.t(
                romanWord,
                "itrans",
                scheme
            );

            // Specific Assamese correction for final ৰ.
            if (getLanguage() === "as") {
                converted = converted.replace(/ৰ্$/, "ৰ");
            }

            return converted;

        } catch (error) {
            console.error("Transliteration error:", error);
            return romanWord;
        }
    }

    /* -------------------------------------
       12. TYPE SPACE / PUNCTUATION
    ------------------------------------- */

    textInput.addEventListener("keydown", event => {

        if (event.key === "ArrowDown" && !suggestionBox.hidden) {
            event.preventDefault();
            moveSuggestionSelection(1);
            return;
        }

        if (event.key === "ArrowUp" && !suggestionBox.hidden) {
            event.preventDefault();
            moveSuggestionSelection(-1);
            return;
        }

        if (event.key === "Escape") {
            hideSuggestions();
            return;
        }

        if (event.key === "Enter" && !suggestionBox.hidden) {
            if (currentSuggestions.length) {
                event.preventDefault();

                const index = selectedSuggestion >= 0
                    ? selectedSuggestion
                    : 0;

                chooseSuggestion(index, "");
            }

            return;
        }

        if (
            event.key === " " ||
            [".", ",", "?", "!", ";", ":"].includes(event.key)
        ) {
            if (getLanguage() === "en") return;

            const currentWord = getCurrentRomanWord();

            if (!currentWord) return;

            event.preventDefault();

            // Use the highlighted suggestion if one is selected.
            if (
                !suggestionBox.hidden &&
                currentSuggestions.length &&
                selectedSuggestion >= 0
            ) {
                chooseSuggestion(
                    selectedSuggestion,
                    event.key
                );
                return;
            }

            // Otherwise use normal transliteration.
            const converted = convertRomanWord(currentWord.word);

            const before = textInput.value.slice(
                0,
                currentWord.start
            );

            const after = textInput.value.slice(
                currentWord.end
            );

            const replacement = converted + event.key;

            textInput.value = before + replacement + after;

            const cursor = before.length + replacement.length;

            textInput.setSelectionRange(cursor, cursor);

            hideSuggestions();
            updateCounters();
        }
    });

    /* -------------------------------------
       13. LIVE INPUT EVENTS
    ------------------------------------- */

    textInput.addEventListener("input", () => {
        updateCounters();
        showSuggestions();
    });

    textInput.addEventListener("click", showSuggestions);

    textInput.addEventListener("blur", () => {
        // Delay allows suggestion clicks to register.
        setTimeout(() => {
            if (!suggestionBox.matches(":hover")) {
                hideSuggestions();
            }
        }, 150);
    });

    /* -------------------------------------
       14. TEXT COUNTERS
    ------------------------------------- */

    function updateCounters() {
        const text = textInput.value;

        const characterCount = text.length;

        const wordCount = text.trim()
            ? text.trim().split(/\s+/).length
            : 0;

        const sentenceCount = text.trim()
            ? (text.match(/[.!?।]+/g) || []).length
            : 0;

        const paragraphCount = text.trim()
            ? text.trim().split(/\n+/).filter(Boolean).length
            : 0;

        if (characters) characters.textContent = characterCount;
        if (words) words.textContent = wordCount;
        if (sentences) sentences.textContent = sentenceCount;
        if (paragraphs) paragraphs.textContent = paragraphCount;
    }

    /* -------------------------------------
       15. STATUS MESSAGE
    ------------------------------------- */

    function showStatus(message) {
        if (!status) return;

        status.textContent = message;

        setTimeout(() => {
            if (status.textContent === message) {
                status.textContent = "";
            }
        }, 2500);
    }

    /* -------------------------------------
       16. LANGUAGE SWITCHING
    ------------------------------------- */

    function updateLanguage() {
        hideSuggestions();

        const language = getLanguage();

        if (editorHeading) {
            if (language === "as") {
                editorHeading.textContent = "অসমীয়া লিখক";
            } else if (language === "hi") {
                editorHeading.textContent = "हिन्दी में लिखें";
            } else {
                editorHeading.textContent = "Start Writing";
            }
        }

        if (typingHint) {
            if (language === "as") {
                typingHint.textContent =
                    "Type Assamese using English letters.";
            } else if (language === "hi") {
                typingHint.textContent =
                    "Type Hindi using English letters.";
            } else {
                typingHint.textContent =
                    "Write your text here.";
            }
        }

        showStatus(
            language === "as"
                ? "Assamese mode selected"
                : language === "hi"
                ? "Hindi mode selected"
                : "English mode selected"
        );
    }

    languageSelect.addEventListener("change", updateLanguage);

    /* -------------------------------------
       17. UPPERCASE
    ------------------------------------- */

    const uppercaseButton = document.getElementById("uppercase");

    if (uppercaseButton) {
        uppercaseButton.addEventListener("click", () => {
            textInput.value = textInput.value.toUpperCase();
            updateCounters();
            showStatus("Converted to uppercase");
        });
    }

    /* -------------------------------------
       18. LOWERCASE
    ------------------------------------- */

    const lowercaseButton = document.getElementById("lowercase");

    if (lowercaseButton) {
        lowercaseButton.addEventListener("click", () => {
            textInput.value = textInput.value.toLowerCase();
            updateCounters();
            showStatus("Converted to lowercase");
        });
    }

    /* -------------------------------------
       19. CAPITALIZE
    ------------------------------------- */

    const capitalizeButton = document.getElementById("capitalize");

    if (capitalizeButton) {
        capitalizeButton.addEventListener("click", () => {
            textInput.value = textInput.value
                .toLowerCase()
                .replace(/\b\w/g, letter => letter.toUpperCase());

            updateCounters();
            showStatus("Text capitalized");
        });
    }

    /* -------------------------------------
       20. CLEAN EXTRA SPACES
    ------------------------------------- */

    const cleanSpacesButton = document.getElementById("cleanSpaces");

    if (cleanSpacesButton) {
        cleanSpacesButton.addEventListener("click", () => {
            textInput.value = textInput.value
                .replace(/[ \t]+/g, " ")
                .replace(/ *\n */g, "\n")
                .trim();

            updateCounters();
            hideSuggestions();
            showStatus("Extra spaces removed");
        });
    }

    /* -------------------------------------
       21. REMOVE BLANK LINES
    ------------------------------------- */

    const removeBlankButton = document.getElementById("removeBlank");

    if (removeBlankButton) {
        removeBlankButton.addEventListener("click", () => {
            textInput.value = textInput.value
                .split("\n")
                .filter(line => line.trim() !== "")
                .join("\n");

            updateCounters();
            hideSuggestions();
            showStatus("Blank lines removed");
        });
    }

    /* -------------------------------------
       22. CLEAR TEXT
    ------------------------------------- */

    const clearButton = document.getElementById("clearText");

    if (clearButton) {
        clearButton.addEventListener("click", () => {
            textInput.value = "";

            updateCounters();
            hideSuggestions();

            textInput.focus();

            showStatus("Text cleared");
        });
    }

    /* -------------------------------------
       23. COPY TEXT
    ------------------------------------- */

    const copyButton = document.getElementById("copyText");

    if (copyButton) {
        copyButton.addEventListener("click", async () => {
            if (!textInput.value) {
                showStatus("There is no text to copy");
                return;
            }

            try {
                await navigator.clipboard.writeText(textInput.value);
                showStatus("Text copied successfully");
            } catch (error) {
                textInput.select();
                document.execCommand("copy");
                showStatus("Text copied");
            }
        });
    }

    /* -------------------------------------
       24. DOWNLOAD TEXT
    ------------------------------------- */

    const downloadButton = document.getElementById("downloadText");

    if (downloadButton) {
        downloadButton.addEventListener("click", () => {
            if (!textInput.value) {
                showStatus("There is no text to download");
                return;
            }

            const blob = new Blob(
                [textInput.value],
                { type: "text/plain;charset=utf-8" }
            );

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;
            link.download = "multilingual-toolkit-text.txt";

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            URL.revokeObjectURL(url);

            showStatus("Text downloaded");
        });
    }

    /* -------------------------------------
       25. INITIALIZE WEBSITE
    ------------------------------------- */

    updateCounters();
    updateLanguage();
    loadWordDatabases();

    console.log("Multilingual Toolkit initialized.");
});
