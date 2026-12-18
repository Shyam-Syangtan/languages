// Practice page logic: choose a prompt, hide its answer, and reveal it on request.
const practiceSign = document.querySelector("#practice-sign");
const practiceRoman = document.querySelector("#practice-roman");
const practiceAnswer = document.querySelector("#practice-answer");
const practiceNext = document.querySelector("#practice-next");
// Each pair stores a Devanagari character or sign and its Roman reading.
const practiceSigns = [
  ["ँ", "chandrabindu"], ["ं", "anusvara"], ["ः", "visarga"], ["़", "nukta"]
];
let currentSign;

// Choose a random prompt and reset the answer controls for the next turn.
function choosePracticeSign() {
  currentSign = practiceSigns[Math.floor(Math.random() * practiceSigns.length)];
  practiceSign.textContent = currentSign[0];
  practiceRoman.textContent = currentSign[1];
  practiceRoman.classList.add("is-hidden");
  practiceRoman.setAttribute("aria-hidden", "true");
  practiceAnswer.textContent = "Show answer";
  practiceAnswer.setAttribute("aria-pressed", "false");
}

// Reveal or hide the Roman reading when the learner presses the answer button.
practiceAnswer.addEventListener("click", () => {
  const revealing = practiceAnswer.getAttribute("aria-pressed") !== "true";
  practiceAnswer.setAttribute("aria-pressed", String(revealing));
  practiceAnswer.textContent = revealing ? "Hide answer" : "Show answer";
  practiceRoman.classList.toggle("is-hidden", !revealing);
  practiceRoman.setAttribute("aria-hidden", String(!revealing));
});

// The Next button selects another random prompt.
practiceNext.addEventListener("click", choosePracticeSign);

// Show the first prompt as soon as the page opens.
choosePracticeSign();
