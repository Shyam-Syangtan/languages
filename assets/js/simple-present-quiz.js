const quiz = document.querySelector("#simple-present-quiz");
const quizResult = document.querySelector("#quiz-result");
const romanToggle = document.querySelector("#roman-toggle");

quiz.querySelectorAll(".multiple-choice-question").forEach((question) => {
  const labels = [...question.querySelectorAll("label")];
  for (let index = labels.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [labels[index], labels[swapIndex]] = [labels[swapIndex], labels[index]];
  }
  labels.forEach((label) => question.append(label));
});

romanToggle.addEventListener("click", () => {
  const romanVisible = romanToggle.getAttribute("aria-pressed") === "true";
  romanToggle.setAttribute("aria-pressed", String(!romanVisible));
  romanToggle.textContent = romanVisible ? "Show Roman" : "Hide Roman";
  quiz.classList.toggle("hide-roman", romanVisible);
});

quiz.addEventListener("submit", (event) => {
  event.preventDefault();
  const questions = [...quiz.querySelectorAll(".multiple-choice-question")];
  let score = 0;

  questions.forEach((question) => {
    const selected = question.querySelector("input:checked");
    const previousFeedback = question.querySelector(".question-feedback");
    if (previousFeedback) previousFeedback.remove();
    const feedback = document.createElement("p");
    feedback.className = "question-feedback";

    if (selected?.value === question.dataset.answer) {
      score += 1;
      feedback.textContent = "Correct!";
      feedback.classList.add("is-correct");
    } else {
      feedback.textContent = selected
        ? `Answer: ${question.dataset.correct}`
        : `Choose an answer. Correct answer: ${question.dataset.correct}`;
      feedback.classList.add("is-incorrect");
    }
    question.append(feedback);
  });

  quizResult.textContent = `Your score: ${score} out of ${questions.length}.`;
});
