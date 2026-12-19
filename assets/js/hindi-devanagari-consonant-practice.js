// Practice page logic: choose a prompt, hide its answer, and reveal it on request.
const practiceConsonant = document.querySelector("#practice-consonant");
const practiceRoman = document.querySelector("#practice-roman");
const practiceAnswer = document.querySelector("#practice-answer");
const practiceNext = document.querySelector("#practice-next");
// Each pair stores a Devanagari character or sign and its Roman reading.
const practiceConsonants = [
  ["क", "ka"], ["ख", "kha"], ["ग", "ga"], ["घ", "gha"], ["ङ", "nga"],
  ["च", "cha"], ["छ", "chha"], ["ज", "ja"], ["झ", "jha"], ["ञ", "nya"],
  ["ट", "ta"], ["ठ", "tha"], ["ड", "da"], ["ढ", "dha"], ["ण", "na"],
  ["त", "ta"], ["थ", "tha"], ["द", "da"], ["ध", "dha"], ["न", "na"],
  ["प", "pa"], ["फ", "pha"], ["ब", "ba"], ["भ", "bha"], ["म", "ma"],
  ["य", "ya"], ["र", "ra"], ["ल", "la"], ["व", "va"],
  ["श", "sha"], ["ष", "sha"], ["स", "sa"], ["ह", "ha"],
  ["क़", "qa"], ["ख़", "kha"], ["ग़", "gha"], ["ज़", "za"], ["ड़", "ra"], ["ढ़", "rha"], ["फ़", "fa"],
  ["क्ष", "ksha"], ["त्र", "tra"], ["ज्ञ", "gya"], ["श्र", "shra"]
];
let currentConsonant;

// Choose a random prompt and reset the answer controls for the next turn.
function choosePracticeConsonant() {
  currentConsonant = practiceConsonants[Math.floor(Math.random() * practiceConsonants.length)];
  practiceConsonant.textContent = currentConsonant[0];
  practiceRoman.textContent = currentConsonant[1];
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
practiceNext.addEventListener("click", choosePracticeConsonant);

// Show the first prompt as soon as the page opens.
choosePracticeConsonant();
