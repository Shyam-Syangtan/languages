const lessonBanks = {
  be: [
    ["मैं आशा हूँ।", "Main Asha hoon.", "I am Asha.", "हूँ", "हो", "है"],
    ["हम तैयार हैं।", "Ham taiyaar hain.", "We are ready.", "हैं", "है", "हो"],
    ["तू ठीक है।", "Tu theek hai.", "You are fine. (very informal)", "है", "हो", "हैं"],
    ["तुम ठीक हो।", "Tum theek ho.", "You are fine. (informal)", "हो", "है", "हूँ"],
    ["आप ठीक हैं।", "Aap theek hain.", "You are fine. (respectful)", "हैं", "हो", "है"],
    ["यह नया है।", "Yah naya hai.", "This is new.", "है", "हैं", "हो"],
    ["वह विद्यार्थी है।", "Vah vidyaarthi hai.", "He is a student.", "है", "हूँ", "हैं"],
    ["ये तैयार हैं।", "Ye taiyaar hain.", "These are ready.", "हैं", "है", "हो"],
    ["वे शिक्षक हैं।", "Ve shikshak hain.", "They are teachers.", "हैं", "है", "हो"],
    ["रीना घर पर है।", "Reena ghar par hai.", "Reena is at home.", "है", "हैं", "हूँ"],
  ],
  continuous: [
    ["मैं पढ़ रहा हूँ।", "Main padh raha hoon.", "I am reading. (male speaker)", "रहा हूँ", "रही हूँ", "रहे हैं"],
    ["हम खाना बना रहे हैं।", "Ham khaana bana rahe hain.", "We are making food.", "रहे हैं", "रहा है", "रही है"],
    ["तू बाज़ार जा रहा है।", "Tu baazaar ja raha hai.", "You are going to the market. (very informal, male)", "रहा है", "रहे हो", "रही हैं"],
    ["तुम हिंदी पढ़ रहे हो।", "Tum Hindi padh rahe ho.", "You are studying Hindi. (informal, male)", "रहे हो", "रहा है", "रही है"],
    ["आप काम कर रहे हैं।", "Aap kaam kar rahe hain.", "You are working. (respectful, male)", "रहे हैं", "रहा है", "रही है"],
    ["यह बच्चा खेल रहा है।", "Yah bachcha khel raha hai.", "This boy is playing.", "रहा है", "रहे हैं", "रही हूँ"],
    ["वह किताब पढ़ रही है।", "Vah kitaab padh rahi hai.", "She is reading a book.", "रही है", "रहा है", "रहे हैं"],
    ["ये बच्चे खेल रहे हैं।", "Ye bachche khel rahe hain.", "These children are playing.", "रहे हैं", "रहा है", "रही है"],
    ["वे बाज़ार जा रहे हैं।", "Ve baazaar ja rahe hain.", "They are going to the market.", "रहे हैं", "रहा हूँ", "रही है"],
    ["रीना खाना बना रही है।", "Reena khaana bana rahi hai.", "Reena is making food.", "रही है", "रहा है", "रहे हैं"],
  ],
  possessive: [
    ["यह मेरा घर है।", "Yah mera ghar hai.", "This is my house.", "मेरा", "मेरी", "मेरे"],
    ["यह मेरी किताब है।", "Yah meri kitaab hai.", "This is my book.", "मेरी", "मेरा", "मेरे"],
    ["ये मेरे दोस्त हैं।", "Ye mere dost hain.", "These are my friends.", "मेरे", "मेरा", "मेरी"],
    ["यह तेरा घर है।", "Yah tera ghar hai.", "This is your house. (very informal)", "तेरा", "तेरी", "तेरे"],
    ["यह तुम्हारी किताब है।", "Yah tumhaari kitaab hai.", "This is your book. (informal)", "तुम्हारी", "तुम्हारा", "तुम्हारे"],
    ["यह आपका घर है।", "Yah aapka ghar hai.", "This is your house. (respectful)", "आपका", "आपकी", "आपके"],
    ["यह उसकी किताब है।", "Yah uski kitaab hai.", "This is his or her book.", "उसकी", "उसका", "उसके"],
    ["ये हमारे दोस्त हैं।", "Ye hamaare dost hain.", "These are our friends.", "हमारे", "हमारा", "हमारी"],
    ["यह उनका घर है।", "Yah unka ghar hai.", "This is their house.", "उनका", "उनकी", "उनके"],
    ["यह इनकी किताब है।", "Yah inki kitaab hai.", "This is these people’s book.", "इनकी", "इनका", "इनके"],
  ],
};

const additionalLessonBanks = {
  be: {
    2: [
      ["सीमा डॉक्टर है।", "Seema doctor hai.", "Seema is a doctor.", "है", "हूँ", "हैं"],
      ["मैं बहुत खुश हूँ।", "Main bahut khush hoon.", "I am very happy.", "हूँ", "है", "हो"],
      ["तुम मेरे दोस्त हो।", "Tum mere dost ho.", "You are my friend. (informal)", "हो", "है", "हैं"],
      ["आप आज व्यस्त हैं।", "Aap aaj vyast hain.", "You are busy today. (respectful)", "हैं", "हो", "है"],
      ["यह कमरा साफ़ है।", "Yah kamra saaf hai.", "This room is clean.", "है", "हैं", "हूँ"],
    ],
    3: [
      ["हम विद्यार्थी हैं।", "Ham vidyaarthi hain.", "We are students.", "हैं", "है", "हो"],
      ["वह मेरी बहन है।", "Vah meri bahan hai.", "She is my sister.", "है", "हूँ", "हैं"],
      ["तू बहुत दयालु है।", "Tu bahut dayalu hai.", "You are very kind. (very informal)", "है", "हो", "हैं"],
      ["वे स्कूल में हैं।", "Ve school mein hain.", "They are at school.", "हैं", "है", "हूँ"],
      ["ये आम मीठे हैं।", "Ye aam meethe hain.", "These mangoes are sweet.", "हैं", "हो", "है"],
    ],
  },
  continuous: {
    2: [
      ["मैं चाय पी रहा हूँ।", "Main chaay pee raha hoon.", "I am drinking tea. (male speaker)", "रहा हूँ", "रही हूँ", "रहे हैं"],
      ["सीमा गाना गा रही है।", "Seema gaana gaa rahi hai.", "Seema is singing a song.", "रही है", "रहा है", "रहे हैं"],
      ["तुम दौड़ रहे हो।", "Tum daud rahe ho.", "You are running. (informal, male)", "रहे हो", "रहा है", "रही है"],
      ["बच्चे हँस रहे हैं।", "Bachche hans rahe hain.", "The children are laughing.", "रहे हैं", "रहा है", "रही है"],
      ["आप पत्र लिख रहे हैं।", "Aap patra likh rahe hain.", "You are writing a letter. (respectful, male)", "रहे हैं", "रहा है", "रही है"],
    ],
    3: [
      ["मैं संगीत सुन रही हूँ।", "Main sangeet sun rahi hoon.", "I am listening to music. (female speaker)", "रही हूँ", "रहा हूँ", "रहे हैं"],
      ["वह तस्वीर बना रहा है।", "Vah tasveer bana raha hai.", "He is drawing a picture.", "रहा है", "रही है", "रहे हैं"],
      ["हम घर जा रहे हैं।", "Ham ghar ja rahe hain.", "We are going home.", "रहे हैं", "रहा है", "रही है"],
      ["तुम पानी पी रही हो।", "Tum paani pee rahi ho.", "You are drinking water. (informal, female)", "रही हो", "रहा है", "रहे हो"],
      ["लड़कियाँ नाच रही हैं।", "Ladkiyaan naach rahi hain.", "The girls are dancing.", "रही हैं", "रहा है", "रहे हैं"],
    ],
  },
  simple: {
    2: [
      ["मैं रोज़ हिंदी पढ़ता हूँ।", "Main roz Hindi padhta hoon.", "I study Hindi every day. (male speaker)", "पढ़ता हूँ", "पढ़ती हूँ", "पढ़ते हैं"],
      ["वह सुबह चाय पीती है।", "Vah subah chaay peeti hai.", "She drinks tea in the morning.", "पीती है", "पीता है", "पीते हैं"],
      ["हम घर पर खाना खाते हैं।", "Ham ghar par khaana khaate hain.", "We eat at home.", "खाते हैं", "खाता है", "खाती है"],
      ["तुम तेज़ दौड़ते हो।", "Tum tez daudte ho.", "You run fast. (informal, male)", "दौड़ते हो", "दौड़ता है", "दौड़ती हो"],
      ["रीना किताबें पढ़ती है।", "Reena kitaaben padhti hai.", "Reena reads books.", "पढ़ती है", "पढ़ता है", "पढ़ते हैं"],
    ],
    3: [
      ["मैं हर दिन काम करता हूँ।", "Main har din kaam karta hoon.", "I work every day. (male speaker)", "करता हूँ", "करती हूँ", "करते हैं"],
      ["वह स्कूल जाती है।", "Vah school jaati hai.", "She goes to school.", "जाती है", "जाता है", "जाते हैं"],
      ["वे क्रिकेट खेलते हैं।", "Ve cricket khelte hain.", "They play cricket.", "खेलते हैं", "खेलता है", "खेलती है"],
      ["आप जल्दी उठते हैं।", "Aap jaldi uthte hain.", "You get up early. (respectful, male)", "उठते हैं", "उठता है", "उठती हैं"],
      ["सीमा खाना बनाती है।", "Seema khaana banaati hai.", "Seema cooks food.", "बनाती है", "बनाता है", "बनाते हैं"],
    ],
  },
  possessive: {
    2: [
      ["यह मेरी कुर्सी है।", "Yah meri kursi hai.", "This is my chair.", "मेरी", "मेरा", "मेरे"],
      ["यह तुम्हारा कमरा है।", "Yah tumhaara kamra hai.", "This is your room. (informal)", "तुम्हारा", "तुम्हारी", "तुम्हारे"],
      ["ये हमारे कपड़े हैं।", "Ye hamaare kapde hain.", "These are our clothes.", "हमारे", "हमारा", "हमारी"],
      ["यह उसकी कार है।", "Yah uski car hai.", "This is his or her car.", "उसकी", "उसका", "उसके"],
      ["यह आपका बैग है।", "Yah aapka bag hai.", "This is your bag. (respectful)", "आपका", "आपकी", "आपके"],
    ],
    3: [
      ["ये मेरी चाबियाँ हैं।", "Ye meri chaabiyaan hain.", "These are my keys.", "मेरी", "मेरा", "मेरे"],
      ["यह उनका घर है।", "Yah unka ghar hai.", "This is their house.", "उनका", "उनकी", "उनके"],
      ["ये तुम्हारे जूते हैं।", "Ye tumhaare joote hain.", "These are your shoes. (informal)", "तुम्हारे", "तुम्हारा", "तुम्हारी"],
      ["यह हमारी मेज़ है।", "Yah hamaari mez hai.", "This is our table.", "हमारी", "हमारा", "हमारे"],
      ["यह उसकी किताब है।", "Yah uski kitaab hai.", "This is his or her book.", "उसकी", "उसका", "उसके"],
    ],
  },
};

const params = new URLSearchParams(window.location.search);
const lessonKey = params.get("lesson") || "be";
const setNumber = params.get("set");
const bank = lessonBanks[lessonKey] || lessonBanks.be;
const lessonNames = { be: "Verb To Be", continuous: "Present Continuous", possessive: "Possessive Adjectives", simple: "Simple Present" };
const setInstructions = {
  1: "Choose the correct form to complete each sentence.",
  2: "Choose the Hindi sentence that matches the English meaning.",
  3: "Choose the English meaning of each Hindi sentence.",
};
const romanForms = {
  "हूँ": "hoon", "हैं": "hain", "है": "hai", "हो": "ho",
  "रहा हूँ": "raha hoon", "रही हूँ": "rahi hoon", "रहा है": "raha hai", "रही है": "rahi hai", "रही हैं": "rahi hain", "रहे हैं": "rahe hain", "रहे हो": "rahe ho", "रही हो": "rahi ho",
  "पढ़ता हूँ": "padhta hoon", "पढ़ती हूँ": "padhti hoon", "पढ़ते हैं": "padhte hain", "पीती है": "peeti hai", "पीता है": "peeta hai", "पीते हैं": "peete hain", "खाते हैं": "khaate hain", "खाता है": "khaata hai", "खाती है": "khaati hai", "दौड़ते हो": "daudte ho", "दौड़ता है": "daudta hai", "दौड़ती हो": "daudti ho", "पढ़ती है": "padhti hai", "पढ़ता है": "padhta hai", "करता हूँ": "karta hoon", "करती हूँ": "karti hoon", "करते हैं": "karte hain", "जाती है": "jaati hai", "जाता है": "jaata hai", "जाते हैं": "jaate hain", "खेलते हैं": "khelte hain", "खेलता है": "khelta hai", "खेलती है": "khelti hai", "उठते हैं": "uthte hain", "उठता है": "uthta hai", "उठती हैं": "uthti hain", "बनाती है": "banaati hai", "बनाता है": "banaata hai", "बनाते हैं": "banaate hain",
  "मेरा": "mera", "मेरी": "meri", "मेरे": "mere", "तेरा": "tera", "तेरी": "teri", "तेरे": "tere",
  "तुम्हारा": "tumhaara", "तुम्हारी": "tumhaari", "तुम्हारे": "tumhaare",
  "आपका": "aapka", "आपकी": "aapki", "आपके": "aapke", "उसका": "uska", "उसकी": "uski", "उसके": "uske",
  "हमारा": "hamaara", "हमारी": "hamaari", "हमारे": "hamaare", "उनका": "unka", "उनकी": "unki", "उनके": "unke",
};

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}
const title = document.querySelector("#practice-title");
const setLinks = document.querySelector("#practice-sets");
const form = document.querySelector("#quiz-questions");
const instruction = document.querySelector("#set-instruction");
const romanToggle = document.querySelector("#roman-toggle");
const backLink = document.querySelector("#practice-back");
const setLink = `lesson-practice.html?lesson=${encodeURIComponent(lessonKey)}&set=`;

title.textContent = `${lessonNames[lessonKey] || lessonNames.be} Practice`;
backLink.href = lessonKey === "be" ? "verb-to-be.html" : lessonKey === "continuous" ? "present-continuous.html" : lessonKey === "simple" ? "simple-present-practice.html" : "possessive-adjective.html";

if (!setNumber) {
  setLinks.querySelectorAll("[data-set]").forEach((link) => {
    link.href = `${setLink}${link.dataset.set}`;
  });
} else {
  setLinks.classList.add("is-hidden");
  romanToggle.classList.remove("is-hidden");
  const selectedSet = ["1", "2", "3"].includes(setNumber) ? setNumber : "1";
  const questionsForSet = selectedSet === "1" ? bank : (additionalLessonBanks[lessonKey]?.[selectedSet] || bank);
  const mode = Number(selectedSet);
  instruction.textContent = setInstructions[mode] || setInstructions[1];
  title.textContent = `${lessonNames[lessonKey] || lessonNames.be}: Set ${selectedSet}`;

  const optionsFor = (row, index) => {
    const [sentence, roman, english, target, wrongOne, wrongTwo] = row;
    if (mode === 2) {
      const choices = [sentence, sentence.replace(target, wrongOne), sentence.replace(target, wrongTwo)];
      const romanes = Object.fromEntries(choices.map((choice) => {
        const choiceForm = [target, wrongOne, wrongTwo].find((form) => sentence.replace(target, form) === choice);
        return [choice, roman.replace(romanForms[target] || "", romanForms[choiceForm] || "")];
      }));
      return { prompt: english, romanPrompt: roman, correct: sentence, choices: shuffle(choices), romanes };
    }
    if (mode === 3) {
      const otherMeanings = [questionsForSet[(index + 1) % questionsForSet.length][2], questionsForSet[(index + 3) % questionsForSet.length][2]];
      return { prompt: sentence, romanPrompt: roman, correct: english, choices: shuffle([english, ...otherMeanings]) };
    }
    return { prompt: sentence.replace(target, "___"), romanPrompt: roman.replace(romanForms[target] || "", "___"), correct: target, choices: shuffle([target, wrongOne, wrongTwo]) };
  };

  questionsForSet.forEach((row, index) => {
    const question = optionsFor(row, index);
    const group = document.createElement("div");
    group.className = "multiple-choice-question";
    group.setAttribute("role", "group");
    group.setAttribute("aria-labelledby", `q${index + 1}-prompt`);
    group.dataset.answer = question.correct;
    group.dataset.correct = question.correct;
    const prompt = document.createElement("p");
    prompt.className = "question-prompt";
    prompt.id = `q${index + 1}-prompt`;
    prompt.textContent = `${index + 1}. ${question.prompt}`;
    if (question.romanPrompt) {
      const roman = document.createElement("span");
      roman.className = "pronunciation";
      roman.textContent = question.romanPrompt;
      prompt.append(roman);
    }
    group.append(prompt);
    question.choices.forEach((choice, choiceIndex) => {
      const label = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `q${index + 1}`;
      radio.value = choice;
      const content = document.createElement("span");
      content.className = "choice-content";
      const script = document.createElement("span");
      script.textContent = choice;
      if (mode !== 3) script.lang = "hi";
      content.append(script);
      const romanText = mode === 1 ? romanForms[choice] : mode === 2 ? question.romanes[choice] : "";
      if (romanText) {
        const roman = document.createElement("span");
        roman.className = "pronunciation";
        roman.textContent = romanText;
        content.append(roman);
      }
      label.append(radio, content);
      group.append(label);
    });
    form.append(group);
  });
  const submit = document.createElement("button");
  submit.type = "submit";
  submit.textContent = "Check answers";
  const result = document.createElement("p");
  result.id = "quiz-result";
  result.setAttribute("aria-live", "polite");
  form.append(submit, result);
}

romanToggle.addEventListener("click", () => {
  const shown = romanToggle.getAttribute("aria-pressed") === "true";
  romanToggle.setAttribute("aria-pressed", String(!shown));
  romanToggle.textContent = shown ? "Show Roman" : "Hide Roman";
  form.classList.toggle("hide-roman", shown);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const questions = [...form.querySelectorAll(".multiple-choice-question")];
  let score = 0;
  questions.forEach((question) => {
    question.querySelector(".question-feedback")?.remove();
    const selected = question.querySelector("input:checked");
    const feedback = document.createElement("p");
    feedback.className = "question-feedback";
    if (selected?.value === question.dataset.answer) {
      score += 1;
      feedback.textContent = "Correct!";
      feedback.classList.add("is-correct");
    } else {
      feedback.textContent = selected ? `Answer: ${question.dataset.correct}` : "Choose an answer.";
      feedback.classList.add("is-incorrect");
    }
    question.append(feedback);
  });
  const result = document.querySelector("#quiz-result");
  if (result) result.textContent = `Your score: ${score} out of ${questions.length}.`;
});
