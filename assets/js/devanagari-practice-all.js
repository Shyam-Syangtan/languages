const cardCharacter = document.querySelector("#practice-character");
const cardAnswer = document.querySelector("#practice-answer-text");
const answerButton = document.querySelector("#practice-answer");
const nextButton = document.querySelector("#practice-next");
const cards = [["अ", "a"], ["आ", "aa"], ["इ", "i"], ["ई", "ii"], ["उ", "u"], ["ऊ", "uu"], ["ऋ", "ri"], ["ए", "e"], ["ऐ", "ai"], ["ओ", "o"], ["औ", "au"], ["अं", "ang"], ["अः", "aha"], ["क", "ka"], ["ख", "kha"], ["ग", "ga"], ["घ", "gha"], ["ङ", "nga"], ["च", "cha"], ["छ", "chha"], ["ज", "ja"], ["झ", "jha"], ["ञ", "nya"], ["ट", "ta"], ["ठ", "tha"], ["ड", "da"], ["ढ", "dha"], ["ण", "na"], ["त", "ta"], ["थ", "tha"], ["द", "da"], ["ध", "dha"], ["न", "na"], ["प", "pa"], ["फ", "pha"], ["ब", "ba"], ["भ", "bha"], ["म", "ma"], ["य", "ya"], ["र", "ra"], ["ल", "la"], ["व", "va"], ["श", "sha"], ["ष", "sha"], ["स", "sa"], ["ह", "ha"], ["क्ष", "ksha"], ["त्र", "tra"], ["ज्ञ", "gya"], ["श्र", "shra"], ["ा", "aa"], ["ि", "i"], ["ी", "ii"], ["ु", "u"], ["ू", "uu"], ["ृ", "ri"], ["े", "e"], ["ै", "ai"], ["ो", "o"], ["ौ", "au"], ["्", "halant"], ["ँ", "chandrabindu"], ["ं", "anusvara"], ["ः", "visarga"]];
function chooseCard() {
  const [character, answer] = cards[Math.floor(Math.random() * cards.length)];
  cardCharacter.textContent = character;
  cardAnswer.textContent = answer;
  cardAnswer.classList.add("is-hidden");
  cardAnswer.setAttribute("aria-hidden", "true");
  answerButton.textContent = "Show answer";
  answerButton.setAttribute("aria-pressed", "false");
}
answerButton.addEventListener("click", () => {
  const reveal = answerButton.getAttribute("aria-pressed") !== "true";
  answerButton.setAttribute("aria-pressed", String(reveal));
  answerButton.textContent = reveal ? "Hide answer" : "Show answer";
  cardAnswer.classList.toggle("is-hidden", !reveal);
  cardAnswer.setAttribute("aria-hidden", String(!reveal));
});
nextButton.addEventListener("click", chooseCard);
chooseCard();
