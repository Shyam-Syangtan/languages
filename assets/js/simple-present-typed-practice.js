const practicePage = document.querySelector("#typed-practice");
const kind = practicePage.dataset.kind;
const exercises = {
  fill: [
    ["मैं चाय ___ हूँ। (male speaker)", "Main chai ___ hoon.", "पीता"],
    ["रीना किताब ___ है।", "Reena kitaab ___ hai.", "पढ़ती"],
    ["तुम हिंदी ___ हो। (informal, male speaker)", "Tum Hindi ___ ho.", "पढ़ते"],
    ["आप काम ___ हैं। (respectful, male speaker)", "Aap kaam ___ hain.", "करते"],
    ["हम खाना ___ हैं। (masculine or mixed group)", "Ham khaana ___ hain.", "खाते"],
    ["तू स्कूल ___ है। (very informal, male speaker)", "Tu school ___ hai.", "जाता"],
    ["वह अख़बार ___ है। (male)", "Vah akhbaar ___ hai.", "पढ़ता"],
    ["ये विद्यार्थी रोज़ ___ हैं। (masculine or mixed group)", "Ye vidyaarthi roz ___ hain.", "पढ़ते"],
    ["मैं रोज़ हिंदी ___ हूँ। (female speaker)", "Main roz Hindi ___ hoon.", "पढ़ती"],
    ["वे बाज़ार ___ हैं। (masculine or mixed group)", "Ve baazaar ___ hain.", "जाते"],
  ],
  translate: [
    ["I drink tea. (male speaker)", "Main chai peeta hoon.", "मैं चाय पीता हूँ।"],
    ["Reena reads a book.", "Reena kitaab padhti hai.", "रीना किताब पढ़ती है।"],
    ["You study Hindi. (informal, male speaker)", "Tum Hindi padhte ho.", "तुम हिंदी पढ़ते हो।"],
    ["You work. (respectful, male speaker)", "Aap kaam karte hain.", "आप काम करते हैं।"],
    ["We eat food. (masculine or mixed group)", "Ham khaana khaate hain.", "हम खाना खाते हैं।"],
    ["You go to school. (very informal, male speaker)", "Tu school jaata hai.", "तू स्कूल जाता है।"],
    ["He reads the newspaper.", "Vah akhbaar padhta hai.", "वह अख़बार पढ़ता है।"],
    ["These students study every day. (masculine or mixed group)", "Ye vidyaarthi roz padhte hain.", "ये विद्यार्थी रोज़ पढ़ते हैं।"],
    ["I study Hindi every day. (female speaker)", "Main roz Hindi padhti hoon.", "मैं रोज़ हिंदी पढ़ती हूँ।"],
    ["They go to the market. (masculine or mixed group)", "Ve baazaar jaate hain.", "वे बाज़ार जाते हैं।"],
  ],
};

const prompt = document.querySelector("#typed-prompt");
const roman = document.querySelector("#typed-roman");
const answerInput = document.querySelector("#typed-answer");
const feedback = document.querySelector("#typed-feedback");
const checkButton = document.querySelector("#typed-check");
const nextButton = document.querySelector("#typed-next");
let currentIndex = -1;

function showNextExercise() {
  let nextIndex = Math.floor(Math.random() * exercises[kind].length);
  if (exercises[kind].length > 1) {
    while (nextIndex === currentIndex) nextIndex = Math.floor(Math.random() * exercises[kind].length);
  }
  currentIndex = nextIndex;
  const [question, romanReading] = exercises[kind][currentIndex];
  prompt.textContent = question;
  prompt.lang = kind === "fill" ? "hi" : "en";
  roman.textContent = romanReading;
  answerInput.value = "";
  feedback.textContent = "";
  answerInput.focus();
}

function normalizeAnswer(value) {
  return value.trim().replace(/[।.!?؟]/g, "").replace(/\s+/g, " ");
}

checkButton.addEventListener("click", () => {
  const expected = exercises[kind][currentIndex][2];
  if (!answerInput.value.trim()) {
    feedback.textContent = "Type an answer first.";
  } else if (normalizeAnswer(answerInput.value) === normalizeAnswer(expected)) {
    feedback.textContent = "Correct!";
  } else {
    feedback.textContent = `Not quite. Answer: ${expected}`;
  }
});

nextButton.addEventListener("click", showNextExercise);
answerInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkButton.click();
});
showNextExercise();
