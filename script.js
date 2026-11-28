
/* =========================================
   MULTILINGUAL TOOLKIT
   Created by Bidyut
   bidyutscreations
========================================= */

const textInput = document.getElementById("textInput");
const languageSelect = document.getElementById("language");

const charactersEl = document.getElementById("characters");
const wordsEl = document.getElementById("words");
const sentencesEl = document.getElementById("sentences");
const paragraphsEl = document.getElementById("paragraphs");

const editorHeading = document.getElementById("editorHeading");
const typingHint = document.getElementById("typingHint");
const status = document.getElementById("status");

const upperBtn = document.getElementById("uppercase");
const lowerBtn = document.getElementById("lowercase");
const capitalizeBtn = document.getElementById("capitalize");

let currentLanguage = "en";

const languageSettings = {
  en: {
    heading: "English Text Editor",
    hint: "Type directly in English.",
    placeholder: "Start typing in English..."
  },
  as: {
    heading: "অসমীয়া লিখনী সম্পাদক",
    hint: "ইংৰাজী আখৰেৰে লিখক। Space টিপিলে অসমীয়া আখৰলৈ সলনি হ'ব।",
    placeholder: "ইয়াত অসমীয়া লিখিবলৈ আৰম্ভ কৰক..."
  },
  hi: {
    heading: "हिन्दी टेक्स्ट एडिटर",
    hint: "अंग्रेज़ी अक्षरों में लिखें। Space दबाने पर हिन्दी अक्षरों में बदल जाएगा।",
    placeholder: "यहाँ हिन्दी में लिखना शुरू करें..."
  }
};

// Language switching

languageSelect.addEventListener("change", () => {
  currentLanguage = languageSelect.value;

  const settings = languageSettings[currentLanguage];

  editorHeading.textContent = settings.heading;
  typingHint.textContent = settings.hint;
  textInput.placeholder = settings.placeholder;
  textInput.lang = currentLanguage === "as"
    ? "as"
    : currentLanguage;

  // Uppercase and lowercase are only for English.
  const englishMode = currentLanguage === "en";

  [upperBtn, lowerBtn, capitalizeBtn].forEach(button => {
    button.disabled = !englishMode;
    button.style.opacity = englishMode ? "1" : "0.4";
    button.style.cursor = englishMode ? "pointer" : "not-allowed";
  });

  showStatus(
    currentLanguage === "en"
      ? "English typing enabled."
      : currentLanguage === "as"
        ? "অসমীয়া টাইপিং সক্ৰিয় হৈছে।"
        : "हिन्दी टाइपिंग शुरू हो गई है।"
  );
});

// Phonetic typing
// Converts a completed Roman word when Space or
// punctuation is pressed.

textInput.addEventListener("keydown", event => {
  if (currentLanguage === "en") return;

  if (
    event.key !== " " &&
    ![",", ".", "!", "?", ";", ":", "।"].includes(event.key)
  ) {
    return;
  }

  // Do not interfere with keyboard shortcuts.
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  if (
    typeof Sanscript === "undefined" ||
    typeof Sanscript.t !== "function"
  ) {
    showStatus("Typing library could not load. Check your internet connection.");
    return;
  }

  const start = textInput.selectionStart;
  const end = textInput.selectionEnd;

  if (start !== end) return;

  const before = textInput.value.slice(0, start);
  const after = textInput.value.slice(end);

  const match = before.match(/([A-Za-z]+)$/);

  if (!match) return;

  const romanWord = match[1];
  const wordStart = start - romanWord.length;

  let scheme = currentLanguage === "as"
    ? "assamese"
    : "devanagari";

  let convertedWord;

  try {
    convertedWord = Sanscript.t(
      romanWord,
      "itrans",
      scheme,
      currentLanguage === "hi"
        ? { syncope: true }
        : {}
    );
  } catch (error) {
    console.error("Transliteration error:", error);
    return;
  }

  if (!convertedWord) return;

  const punctuation = event.key === " "
    ? " "
    : event.key;

  event.preventDefault();

  const updatedBefore =
    before.slice(0, wordStart) + convertedWord + punctuation;

  textInput.value = updatedBefore + after;

  const newPosition = updatedBefore.length;

  textInput.setSelectionRange(newPosition, newPosition);

  updateCounters();
});

// Live counters

function updateCounters() {
  const text = textInput.value;

  const characterCount = [...text].length;

  const trimmed = text.trim();

  const wordCount = trimmed
    ? trimmed.split(/\s+/u).length
    : 0;

  const sentenceCount = trimmed
    ? (trimmed.match(/[.!?।]+/gu) || []).length || 1
    : 0;

  const paragraphCount = trimmed
    ? trimmed.split(/\n\s*\n/u).filter(p => p.trim()).length
    : 0;

  charactersEl.textContent = characterCount;
  wordsEl.textContent = wordCount;
  sentencesEl.textContent = sentenceCount;
  paragraphsEl.textContent = paragraphCount;
}

textInput.addEventListener("input", updateCounters);

// English text transformations

function replaceText(newText) {
  textInput.value = newText;
  updateCounters();
  textInput.focus();
}

upperBtn.addEventListener("click", () => {
  if (currentLanguage !== "en") return;
  replaceText(textInput.value.toUpperCase());
});

lowerBtn.addEventListener("click", () => {
  if (currentLanguage !== "en") return;
  replaceText(textInput.value.toLowerCase());
});

capitalizeBtn.addEventListener("click", () => {
  if (currentLanguage !== "en") return;

  const result = textInput.value.toLowerCase().replace(
    /(^|[.!?]\s+)([a-z])/g,
    (match, prefix, letter) =>
      prefix + letter.toUpperCase()
  );

  replaceText(result);
});

// Clean extra spaces

document.getElementById("cleanSpaces").addEventListener("click", () => {
  const cleaned = textInput.value
    .split("\n")
    .map(line => line.replace(/[ \t]+/g, " ").trim())
    .join("\n");

  replaceText(cleaned);
  showStatus("Extra spaces cleaned.");
});

// Remove blank lines

document.getElementById("removeBlank").addEventListener("click", () => {
  const cleaned = textInput.value
    .split("\n")
    .filter(line => line.trim() !== "")
    .join("\n");

  replaceText(cleaned);
  showStatus("Blank lines removed.");
});

// Clear text

document.getElementById("clearText").addEventListener("click", () => {
  if (!textInput.value) return;

  if (confirm("Are you sure you want to clear all text?")) {
    replaceText("");
    showStatus("Text cleared.");
  }
});

// Copy text

document.getElementById("copyText").addEventListener("click", async () => {
  const text = textInput.value;

  if (!text.trim()) {
    showStatus("There is no text to copy.");
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    showStatus("Text copied successfully!");
  } catch (error) {
    textInput.focus();
    textInput.select();

    try {
      document.execCommand("copy");
      showStatus("Text copied successfully!");
    } catch (copyError) {
      showStatus("Unable to copy. Please select and copy manually.");
    }

    textInput.setSelectionRange(0, 0);
  }
});

// Download text

document.getElementById("downloadText").addEventListener("click", () => {
  const text = textInput.value;

  if (!text.trim()) {
    showStatus("There is no text to download.");
    return;
  }

  const blob = new Blob(
    [text],
    { type: "text/plain;charset=utf-8" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "multilingual-text.txt";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);

  showStatus("Text downloaded successfully!");
});

// Status messages

function showStatus(message) {
  status.textContent = message;
}

// Initial setup

updateCounters();

[upperBtn, lowerBtn, capitalizeBtn].forEach(button => {
  button.disabled = true;
  button.style.opacity = "0.4";
  button.style.cursor = "not-allowed";
});
