const exerciseSets = {
  fill: [
    { prompt: "मैं चाय ___ हूँ। (पीना; male speaker)", answer: "पीता" },
    { prompt: "रीना किताब ___ है। (पढ़ना)", answer: "पढ़ती" },
    { prompt: "तुम हिंदी ___ हो। (पढ़ना; informal, male speaker)", answer: "पढ़ते" },
    { prompt: "हम बाज़ार ___ हैं। (जाना; masculine or mixed group)", answer: "जाते" },
    { prompt: "वे खाना ___ हैं। (खाना; masculine or mixed group)", answer: "खाते" },
  ],
  translate: [
    { prompt: "I drink tea. (male speaker)", answer: "मैं चाय पीता हूँ।" },
    { prompt: "Reena reads a book.", answer: "रीना किताब पढ़ती है।" },
    { prompt: "You study Hindi. (informal, male speaker)", answer: "तुम हिंदी पढ़ते हो।" },
    { prompt: "We go to the market. (masculine or mixed group)", answer: "हम बाज़ार जाते हैं।" },
    { prompt: "They eat food. (masculine or mixed group)", answer: "वे खाना खाते हैं।" },
  ],
};

const typeSelect = document.querySelector("#exercise-type");
const instruction = document.querySelector("#exercise-instruction");
const prompt = document.querySelector("#exercise-prompt");
const answerInput = document.querySelector("#exercise-answer");
const feedback = document.querySelector("#exercise-feedback");
const checkButton = document.querySelector("#exercise-check");
const nextButton = document.querySelector("#exercise-next");
let currentIndex = -1;

function showNextExercise() {
  const mode = typeSelect.value;
  const exercises = exerciseSets[mode];
  let nextIndex = Math.floor(Math.random() * exercises.length);
  if (exercises.length > 1) {
    while (nextIndex === currentIndex) nextIndex = Math.floor(Math.random() * exercises.length);
  }
  currentIndex = nextIndex;
  prompt.textContent = exercises[currentIndex].prompt;
  prompt.lang = mode === "fill" ? "hi" : "en";
  instruction.textContent = mode === "fill"
    ? "Type only the missing Hindi verb form."
    : "Translate the sentence into Hindi script.";
  answerInput.value = "";
  feedback.textContent = "";
  answerInput.focus();
}

function normalizeAnswer(value) {
  return value.trim().replace(/[।.!?؟]/g, "").replace(/\s+/g, " ");
}

typeSelect.addEventListener("change", showNextExercise);
nextButton.addEventListener("click", showNextExercise);
checkButton.addEventListener("click", () => {
  const expected = exerciseSets[typeSelect.value][currentIndex].answer;
  if (!answerInput.value.trim()) {
    feedback.textContent = "Type an answer first.";
    return;
  }
  if (normalizeAnswer(answerInput.value) === normalizeAnswer(expected)) {
    feedback.textContent = "Correct!";
  } else {
    feedback.textContent = `Not quite. Answer: ${expected}`;
  }
});

answerInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkButton.click();
});

showNextExercise();
