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

const params = new URLSearchParams(window.location.search);
const lessonKey = params.get("lesson") || "be";
const setNumber = params.get("set");
const bank = lessonBanks[lessonKey] || lessonBanks.be;
const lessonNames = { be: "Verb To Be", continuous: "Present Continuous", possessive: "Possessive Adjectives" };
const setInstructions = {
  1: "Choose the correct form to complete each sentence.",
  2: "Choose the Hindi sentence that matches the English meaning.",
  3: "Choose the English meaning of each Hindi sentence.",
};
const romanForms = {
  "हूँ": "hoon", "हैं": "hain", "है": "hai", "हो": "ho",
  "रहा हूँ": "raha hoon", "रहा है": "raha hai", "रही हूँ": "rahi hoon", "रही है": "rahi hai", "रही हैं": "rahi hain", "रहे हैं": "rahe hain", "रहे हो": "rahe ho",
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
backLink.href = lessonKey === "be" ? "verb-to-be.html" : lessonKey === "continuous" ? "present-continuous.html" : "possessive-adjective.html";

if (!setNumber) {
  setLinks.querySelectorAll("[data-set]").forEach((link) => {
    link.href = `${setLink}${link.dataset.set}`;
  });
} else {
  setLinks.classList.add("is-hidden");
  romanToggle.classList.remove("is-hidden");
  const mode = Number(setNumber);
  instruction.textContent = setInstructions[mode] || setInstructions[1];
  title.textContent = `${lessonNames[lessonKey] || lessonNames.be}: Set ${mode}`;

  const optionsFor = (row, index) => {
    const [sentence, roman, english, target, wrongOne, wrongTwo] = row;
    if (mode === 1) {
      return { prompt: sentence.replace(target, "___"), romanPrompt: roman.replace(romanForms[target] || "", "___"), correct: target, choices: shuffle([target, wrongOne, wrongTwo]) };
    }
    if (mode === 2) {
      const choices = [sentence, sentence.replace(target, wrongOne), sentence.replace(target, wrongTwo)];
      const romanes = Object.fromEntries(choices.map((choice) => {
        const choiceForm = [target, wrongOne, wrongTwo].find((form) => sentence.replace(target, form) === choice);
        return [choice, roman.replace(romanForms[target] || "", romanForms[choiceForm] || "")];
      }));
      return { prompt: english, romanPrompt: roman, correct: sentence, choices: shuffle(choices), romanes };
    }
    const otherMeanings = [bank[(index + 1) % bank.length][2], bank[(index + 3) % bank.length][2]];
    return { prompt: sentence, romanPrompt: roman, correct: english, choices: shuffle([english, ...otherMeanings]) };
  };

  bank.forEach((row, index) => {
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
