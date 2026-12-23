let cards = [];
let currentIndex = 0;
let showingAnswer = false;

const cardText = document.getElementById("card-text");
const cardCounter = document.getElementById("card-counter");

function renderCard() {
  if (cards.length === 0) return;
  const card = cards[currentIndex];
  cardText.textContent = showingAnswer ? card.answer : card.question;
  cardCounter.textContent = `Card ${currentIndex + 1} of ${cards.length}`;
}

document.getElementById("flip-btn").addEventListener("click", () => {
  showingAnswer = !showingAnswer;
  renderCard();
});

document.getElementById("next-btn").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % cards.length;
  showingAnswer = false;
  renderCard();
});

document.getElementById("prev-btn").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  showingAnswer = false;
  renderCard();
});

fetch("cards.json")
  .then((res) => res.json())
  .then((data) => {
    cards = data;
    renderCard();
  });
.catch(() => { cardText.textContent = "Failed to load cards."; });