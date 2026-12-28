const verbSets = {
  ne: [
    ["गर्नु", "garnu: to do"], ["हुनु", "hunu: to be"], ["जानु", "janu: to go"],
    ["आउनु", "aaunu: to come"], ["खानु", "khanu: to eat"], ["पिउनु", "piunu: to drink"],
    ["बोल्नु", "bolnu: to speak"], ["हेर्नु", "hernu: to see / watch"], ["पढ्नु", "padhnu: to read / study"],
    ["लेख्नु", "lekhnu: to write"],
  ],
  hi: [
    ["करना", "karna: to do"], ["होना", "hona: to be"], ["जाना", "jaana: to go"],
    ["आना", "aana: to come"], ["खाना", "khaana: to eat"], ["पीना", "peena: to drink"],
    ["बोलना", "bolna: to speak"], ["देखना", "dekhna: to see / watch"], ["पढ़ना", "padhna: to read / study"],
    ["लिखना", "likhna: to write"],
    ["पकाना", "pakaana: to cook"], ["बिताना", "bitaana: to spend (time)"],
    ["सुनना", "sunna: to listen / hear"], ["अभ्यास करना", "abhyaas karna: to practice"],
    ["बनाना", "banaana: to make"], ["खेलना", "khelna: to play"],
    ["चलना", "chalna: to walk / move"], ["दौड़ना", "daudna: to run"],
    ["बैठना", "baithna: to sit"], ["उठना", "uthna: to get up"],
    ["रुकना", "rukna: to stop"], ["पहुँचना", "pahunchna: to arrive"],
    ["कहना", "kehna: to say"], ["पूछना", "poochhna: to ask"],
    ["बताना", "bataana: to tell"], ["समझना", "samajhna: to understand"],
    ["सोना", "sona: to sleep"], ["जागना", "jaagna: to wake up"],
    ["नहाना", "nahaana: to bathe"], ["पहनना", "pahanna: to wear"],
    ["खरीदना", "khareedna: to buy"], ["सोचना", "sochna: to think"],
    ["जानना", "jaanna: to know"], ["चाहना", "chaahna: to want"],
    ["याद करना", "yaad karna: to remember"], ["पसंद करना", "pasand karna: to like"],
    ["भूलना", "bhoolna: to forget"],
  ],
  en: [
    ["do", "to perform an action"], ["be", "to exist or have a particular state"],
    ["go", "to move from one place to another"], ["come", "to move toward a person or place"],
    ["eat", "to take food"], ["drink", "to take a liquid"], ["speak", "to say words"],
    ["see", "to notice with your eyes"], ["read", "to understand written words"],
    ["write", "to form words with letters"],
  ],
};

const language = document.querySelector("#verb-practice").dataset.language;
const verbs = verbSets[language];
const verbPrompt = document.querySelector("#verb-prompt");
const verbAnswer = document.querySelector("#verb-answer");
const showVerbAnswer = document.querySelector("#verb-show-answer");
const nextVerb = document.querySelector("#verb-next");
let currentVerb = -1;

function chooseVerb() {
  let next = Math.floor(Math.random() * verbs.length);
  if (verbs.length > 1) while (next === currentVerb) next = Math.floor(Math.random() * verbs.length);
  currentVerb = next;
  verbPrompt.textContent = verbs[currentVerb][0];
  verbAnswer.textContent = verbs[currentVerb][1];
  verbAnswer.classList.add("is-hidden");
  verbAnswer.setAttribute("aria-hidden", "true");
  showVerbAnswer.textContent = "Show answer";
}

showVerbAnswer.addEventListener("click", () => {
  const hidden = verbAnswer.classList.toggle("is-hidden");
  verbAnswer.setAttribute("aria-hidden", String(hidden));
  showVerbAnswer.textContent = hidden ? "Show answer" : "Hide answer";
});
nextVerb.addEventListener("click", chooseVerb);
chooseVerb();
