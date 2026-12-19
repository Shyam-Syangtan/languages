const vocabulary = {
  hi: {
    verbs: [
      ["करना", "karna", "to do"], ["होना", "hona", "to be"], ["जाना", "jaana", "to go"], ["आना", "aana", "to come"], ["खाना", "khaana", "to eat"],
      ["पीना", "peena", "to drink"], ["बोलना", "bolna", "to speak"], ["देखना", "dekhna", "to see / watch"], ["पढ़ना", "padhna", "to read / study"], ["लिखना", "likhna", "to write"],
    ],
    nouns: [
      ["व्यक्ति", "vyakti", "person"], ["घर", "ghar", "house"], ["पानी", "paani", "water"], ["खाना", "khaana", "food"], ["दिन", "din", "day"],
      ["किताब", "kitaab", "book"], ["दोस्त", "dost", "friend"], ["समय", "samay", "time"], ["काम", "kaam", "work"], ["स्कूल", "skool", "school"],
    ],
    adjectives: [
      ["अच्छा", "achchha", "good"], ["बुरा", "bura", "bad"], ["बड़ा", "bada", "big"], ["छोटा", "chhota", "small"], ["नया", "naya", "new"],
      ["पुराना", "puraana", "old"], ["गरम", "garam", "hot"], ["ठंडा", "thanda", "cold"], ["खुश", "khush", "happy"], ["तेज़", "tez", "fast"],
    ],
  },
  ne: {
    verbs: [
      ["गर्नु", "garnu", "to do"], ["हुनु", "hunu", "to be"], ["जानु", "janu", "to go"], ["आउनु", "aaunu", "to come"], ["खानु", "khanu", "to eat"],
      ["पिउनु", "piunu", "to drink"], ["बोल्नु", "bolnu", "to speak"], ["हेर्नु", "hernu", "to see / watch"], ["पढ्नु", "padhnu", "to read / study"], ["लेख्नु", "lekhnu", "to write"],
    ],
    nouns: [
      ["व्यक्ति", "vyakti", "person"], ["घर", "ghar", "house"], ["पानी", "pani", "water"], ["खाना", "khana", "food"], ["दिन", "din", "day"],
      ["किताब", "kitab", "book"], ["साथी", "sathi", "friend"], ["समय", "samaya", "time"], ["काम", "kaam", "work"], ["विद्यालय", "vidyalaya", "school"],
    ],
    adjectives: [
      ["राम्रो", "ramro", "good"], ["नराम्रो", "narāmro", "bad"], ["ठूलो", "thulo", "big"], ["सानो", "sano", "small"], ["नयाँ", "naya", "new"],
      ["पुरानो", "purano", "old"], ["तातो", "tato", "hot"], ["चिसो", "chiso", "cold"], ["खुसी", "khusi", "happy"], ["छिटो", "chhito", "fast"],
    ],
  },
};

const romanToggle = document.querySelector("#roman-toggle");
if (romanToggle) {
  const vocabularySections = document.querySelector("#vocabulary-sections");
  romanToggle.addEventListener("click", () => {
    const romanVisible = romanToggle.getAttribute("aria-pressed") === "true";
    romanToggle.setAttribute("aria-pressed", String(!romanVisible));
    romanToggle.textContent = romanVisible ? "Show Roman" : "Hide Roman";
    vocabularySections.classList.toggle("hide-roman", romanVisible);
  });
}

const practicePage = document.querySelector("#vocabulary-practice[data-language]");
if (practicePage) {
  const params = new URLSearchParams(window.location.search);
  const set = params.get("set") || "all";
  const languageSets = vocabulary[practicePage.dataset.language];
  const activeDeck = set === "all" ? Object.values(languageSets).flat() : languageSets[set] || languageSets.verbs;
  const setName = document.querySelector("#practice-set-name");
  const names = { verbs: "Common 10 verbs", nouns: "Common 10 nouns", adjectives: "Common 10 adjectives", all: "All vocabulary" };
  setName.textContent = names[set] || names.all;

  const prompt = document.querySelector("#vocabulary-prompt");
  const answer = document.querySelector("#vocabulary-answer");
  const showAnswerButton = document.querySelector("#vocabulary-show-answer");
  const nextButton = document.querySelector("#vocabulary-next");
  let currentIndex = -1;

  function showNextWord() {
    let nextIndex = Math.floor(Math.random() * activeDeck.length);
    if (activeDeck.length > 1) while (nextIndex === currentIndex) nextIndex = Math.floor(Math.random() * activeDeck.length);
    currentIndex = nextIndex;
    const [word, roman, meaning] = activeDeck[currentIndex];
    prompt.textContent = word;
    answer.textContent = `${roman}: ${meaning}`;
    answer.classList.add("is-hidden");
    answer.setAttribute("aria-hidden", "true");
    showAnswerButton.textContent = "Show answer";
  }

  showAnswerButton.addEventListener("click", () => {
    const hidden = answer.classList.toggle("is-hidden");
    answer.setAttribute("aria-hidden", String(hidden));
    showAnswerButton.textContent = hidden ? "Show answer" : "Hide answer";
  });
  nextButton.addEventListener("click", showNextWord);
  showNextWord();
}
