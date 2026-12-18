const practiceSign = document.querySelector("#practice-sign");
const practiceRoman = document.querySelector("#practice-roman");
const practiceAnswer = document.querySelector("#practice-answer");
const practiceNext = document.querySelector("#practice-next");
const practiceSigns = [
  ["ँ", "chandrabindu"], ["ं", "anusvara"], ["ः", "visarga"], ["।", "danda"]
];
let currentSign;

function choosePracticeSign() {
  currentSign = practiceSigns[Math.floor(Math.random() * practiceSigns.length)];
  practiceSign.textContent = currentSign[0];
  practiceRoman.textContent = currentSign[1];
  practiceRoman.classList.add("is-hidden");
  practiceRoman.setAttribute("aria-hidden", "true");
  practiceAnswer.textContent = "Show answer";
  practiceAnswer.setAttribute("aria-pressed", "false");
}

practiceAnswer.addEventListener("click", () => {
  const revealing = practiceAnswer.getAttribute("aria-pressed") !== "true";
  practiceAnswer.setAttribute("aria-pressed", String(revealing));
  practiceAnswer.textContent = revealing ? "Hide answer" : "Show answer";
  practiceRoman.classList.toggle("is-hidden", !revealing);
  practiceRoman.setAttribute("aria-hidden", String(!revealing));
});

practiceNext.addEventListener("click", choosePracticeSign);

choosePracticeSign();
