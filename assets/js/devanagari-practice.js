const practiceVowel = document.querySelector("#practice-vowel");
const practiceRoman = document.querySelector("#practice-roman");
const practiceAnswer = document.querySelector("#practice-answer");
const practiceNext = document.querySelector("#practice-next");
const practiceVowels = [
  ["अ", "a"], ["आ", "aa"], ["इ", "i"], ["ई", "ii"], ["उ", "u"], ["ऊ", "uu"],
  ["ऋ", "ri"], ["ए", "e"], ["ऐ", "ai"], ["ओ", "o"], ["औ", "au"],
  ["अं", "am"], ["अँ", "an"]
];
let currentVowel;

function choosePracticeVowel() {
  currentVowel = practiceVowels[Math.floor(Math.random() * practiceVowels.length)];
  practiceVowel.textContent = currentVowel[0];
  practiceRoman.textContent = currentVowel[1];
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

practiceNext.addEventListener("click", choosePracticeVowel);

choosePracticeVowel();
