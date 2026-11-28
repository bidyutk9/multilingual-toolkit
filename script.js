
/* =========================================
   ASSAMESE LANGUAGE TOOLKIT
   Created by Bidyut | bidyutscreations
========================================= */

const textInput = document.getElementById("textInput");
const languageSelect = document.getElementById("language");
const status = document.getElementById("status");

const charactersCount = document.getElementById("characters");
const wordsCount = document.getElementById("words");
const sentencesCount = document.getElementById("sentences");
const paragraphsCount = document.getElementById("paragraphs");

/* Interface translations */

const translations = {
  en: {
    eyebrow: "YOUR MULTILINGUAL TEXT WORKSPACE",
    heading: "Write. Edit. Perfect.",
    subtitle: "A simple and powerful toolkit for Assamese, Hindi and English text.",
    editorTitle: "Text Editor",
    live: "● Live Counter",
    placeholder: "Type or paste your Assamese, Hindi or English text here...",
    characters: "Characters",
    words: "Words",
    sentences: "Sentences",
    paragraphs: "Paragraphs",
    toolsTitle: "Text Tools",
    uppercase: "UPPERCASE",
    lowercase: "lowercase",
    capitalize: "Capitalize",
    cleanSpaces: "Clean Extra Spaces",
    removeBlank: "Remove Blank Lines",
    clear: "Clear Text",
    copy: "Copy Text",
    download: "Download Text",
    aboutTitle: "A Toolkit for Every Writer",
    aboutText: "Write in your preferred language, clean your text and quickly check your word and character count. Your text stays in your browser.",
    disclaimer: "Your text is processed locally in your browser.",
    copied: "Text copied successfully!",
    copyError: "Unable to copy. Please select and copy manually.",
    downloaded: "Text downloaded successfully!",
    cleared: "Text cleared.",
    cleaned: "Extra spaces removed.",
    blankRemoved: "Blank lines removed."
  },

  hi: {
    eyebrow: "आपका बहुभाषी टेक्स्ट वर्कस्पेस",
    heading: "लिखें। संपादित करें। बेहतर बनाएं।",
    subtitle: "असमिया, हिंदी और अंग्रेज़ी के लिए एक सरल और उपयोगी टूलकिट।",
    editorTitle: "टेक्स्ट एडिटर",
    live: "● लाइव काउंटर",
    placeholder: "अपना असमिया, हिंदी या अंग्रेज़ी टेक्स्ट यहाँ लिखें या पेस्ट करें...",
    characters: "अक्षर",
    words: "शब्द",
    sentences: "वाक्य",
    paragraphs: "पैराग्राफ",
    toolsTitle: "टेक्स्ट टूल्स",
    uppercase: "बड़े अक्षर",
    lowercase: "छोटे अक्षर",
    capitalize: "पहला अक्षर बड़ा",
    cleanSpaces: "अतिरिक्त स्पेस हटाएं",
    removeBlank: "खाली लाइन हटाएं",
    clear: "टेक्स्ट साफ करें",
    copy: "कॉपी करें",
    download: "डाउनलोड करें",
    aboutTitle: "हर लेखक के लिए एक टूलकिट",
    aboutText: "अपनी पसंदीदा भाषा में लिखें, टेक्स्ट साफ करें और शब्दों तथा अक्षरों की संख्या तुरंत जानें। आपका टेक्स्ट आपके ब्राउज़र में ही रहता है।",
    disclaimer: "आपका टेक्स्ट आपके ब्राउज़र में ही प्रोसेस होता है।",
    copied: "टेक्स्ट सफलतापूर्वक कॉपी हो गया!",
    copyError: "कॉपी नहीं हो सका। कृपया मैन्युअली कॉपी करें।",
    downloaded: "टेक्स्ट सफलतापूर्वक डाउनलोड हो गया!",
    cleared: "टेक्स्ट साफ कर दिया गया।",
    cleaned: "अतिरिक्त स्पेस हटा दिए गए।",
    blankRemoved: "खाली लाइनें हटा दी गईं।"
  },

  as: {
    eyebrow: "আপোনাৰ বহুভাষিক লিখনিৰ কৰ্মক্ষেত্ৰ",
    heading: "লিখক। সম্পাদনা কৰক। উন্নত কৰক।",
    subtitle: "অসমীয়া, হিন্দী আৰু ইংৰাজী লিখনিৰ বাবে এটা সহজ আৰু শক্তিশালী টুলকিট।",
    editorTitle: "লিখনি সম্পাদনা",
    live: "● লাইভ গণনা",
    placeholder: "ইয়াত আপোনাৰ অসমীয়া, হিন্দী বা ইংৰাজী লিখনি লিখক অথবা পেষ্ট কৰক...",
    characters: "আখৰ",
    words: "শব্দ",
    sentences: "বাক্য",
    paragraphs: "অনুচ্ছেদ",
    toolsTitle: "লিখনিৰ সঁজুলি",
    uppercase: "বড় আখৰ",
    lowercase: "সৰু আখৰ",
    capitalize: "প্ৰথম আখৰ ডাঙৰ",
    cleanSpaces: "অতিৰিক্ত স্পেচ আঁতৰাওক",
    removeBlank: "খালী শাৰী আঁতৰাওক",
    clear: "লিখনি মচি পেলাওক",
    copy: "কপি কৰক",
    download: "ডাউনলোড কৰক",
    aboutTitle: "প্ৰতিজন লিখকৰ বাবে এটা টুলকিট",
    aboutText: "নিজৰ পছন্দৰ ভাষাত লিখক, লিখনি পৰিষ্কাৰ কৰক আৰু শব্দ তথা আখৰৰ সংখ্যা সহজে জানক। আপোনাৰ লিখনি আপোনাৰ ব্ৰাউজাৰতে থাকে।",
    disclaimer: "আপোনাৰ লিখনি আপোনাৰ ব্ৰাউজাৰতে প্ৰক্ৰিয়াকৰণ কৰা হয়।",
    copied: "লিখনি সফলতাৰে কপি কৰা হ'ল!",
    copyError: "কপি কৰিব পৰা নগ'ল। অনুগ্ৰহ কৰি নিজে কপি কৰক।",
    downloaded: "লিখনি সফলতাৰে ডাউনলোড কৰা হ'ল!",
    cleared: "লিখনি মচি পেলোৱা হ'ল।",
    cleaned: "অতিৰিক্ত স্পেচ আঁতৰোৱা হ'ল।",
    blankRemoved: "খালী শাৰী আঁতৰোৱা হ'ল।"
  }
};

/* Update interface language */

function changeLanguage(language) {
  const selected = translations[language] || translations.en;

  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");

    if (selected[key]) {
      element.textContent = selected[key];
    }
  });

  textInput.placeholder = selected.placeholder;
  status.textContent = "";

  localStorage.setItem("assameseToolkitLanguage", language);
}

languageSelect.addEventListener("change", () => {
  changeLanguage(languageSelect.value);
});

/* Live text counter */

function updateCounts() {
  const text = textInput.value;

  // Count characters, including spaces and line breaks
  charactersCount.textContent = Array.from(text).length;

  // Count words separated by whitespace
  const words = text.trim()
    ? text.trim().split(/\s+/u).length
    : 0;

  wordsCount.textContent = words;

  // Count sentences using common punctuation marks
  const sentences = text.trim()
    ? text.split(/[.!?।॥！？]+/u)
        .filter(sentence => sentence.trim().length > 0).length
    : 0;

  sentencesCount.textContent = sentences;

  // Count non-empty paragraphs
  const paragraphs = text.split(/\n+/u)
    .filter(paragraph => paragraph.trim().length > 0).length;

  paragraphsCount.textContent = paragraphs;
}

textInput.addEventListener("input", updateCounts);

/* Get current translations */

function message(key) {
  const language = languageSelect.value;
  return translations[language]?.[key] || translations.en[key];
}

/* Uppercase */

document.getElementById("uppercase").addEventListener("click", () => {
  textInput.value = textInput.value.toUpperCase();
  updateCounts();
});

/* Lowercase */

document.getElementById("lowercase").addEventListener("click", () => {
  textInput.value = textInput.value.toLowerCase();
  updateCounts();
});

/* Capitalize English words */

document.getElementById("capitalize").addEventListener("click", () => {
  textInput.value = textInput.value.toLowerCase()
    .replace(/\b[a-z]/g, letter => letter.toUpperCase());

  updateCounts();
});

/* Clean extra spaces */

document.getElementById("cleanSpaces").addEventListener("click", () => {
  textInput.value = textInput.value
    .split("\n")
    .map(line => line.trim().replace(/[ \t]+/g, " "))
    .join("\n")
    .trim();

  updateCounts();
  status.textContent = message("cleaned");
});

/* Remove blank lines */

document.getElementById("removeBlank").addEventListener("click", () => {
  textInput.value = textInput.value
    .split("\n")
    .filter(line => line.trim() !== "")
    .join("\n");

  updateCounts();
  status.textContent = message("blankRemoved");
});

/* Clear text */

document.getElementById("clearText").addEventListener("click", () => {
  textInput.value = "";
  updateCounts();
  status.textContent = message("cleared");
});

/* Copy text */

document.getElementById("copyText").addEventListener("click", async () => {
  const text = textInput.value;

  if (!text) {
    status.textContent = message("copyError");
    return;
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temporary = document.createElement("textarea");
      temporary.value = text;
      temporary.style.position = "fixed";
      temporary.style.opacity = "0";

      document.body.appendChild(temporary);
      temporary.select();

      const successful = document.execCommand("copy");
      temporary.remove();

      if (!successful) {
        throw new Error("Copy failed");
      }
    }

    status.textContent = message("copied");
  } catch (error) {
    status.textContent = message("copyError");
  }
});

/* Download text */

document.getElementById("downloadText").addEventListener("click", () => {
  const text = textInput.value;

  if (!text) {
    status.textContent = message("copyError");
    return;
  }

  // UTF-8 BOM helps some applications recognise Unicode text
  const blob = new Blob(["\uFEFF", text], {
    type: "text/plain;charset=utf-8"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "assamese-toolkit-text.txt";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);

  status.textContent = message("downloaded");
});

/* Initialise application */

const savedLanguage = localStorage.getItem("assameseToolkitLanguage");
const initialLanguage = translations[savedLanguage] ? savedLanguage : "en";

languageSelect.value = initialLanguage;
changeLanguage(initialLanguage);
updateCounts();
