const images = [
  'fish.webp',
  'f1.webp',
  'f2.webp',
  'f3.jpg',
  'f4.jpg',
  'f5.jpg',
  'f6.jpg',
  'f7.jpg',
'fish.webp',
  'f1.webp',
  'f2.webp',
  'f3.jpg',
  'f4.jpg',
  'f5.jpg',
  'f6.jpg',
  'f7.jpg',
'fish.webp',
  'f1.webp',
  'f2.webp',
  'f3.jpg',
  'f4.jpg',
  'f5.jpg',
  'f6.jpg',
  'f7.jpg',
'fish.webp',
  'f1.webp',
  'f2.webp',
  'f3.jpg',
  'f4.jpg',
  'f5.jpg',
  'f6.jpg',
  'f7.jpg',
'fish.webp',
  'f1.webp',
  'f2.webp',
  'f3.jpg',
  'f4.jpg',
  'f5.jpg',
  'f6.jpg',
  'f7.jpg',
'fish.webp',
  'f1.webp',
  'f2.webp',
  'f3.jpg',
  'f4.jpg',
  'f5.jpg',
  'f6.jpg',
  'f7.jpg',
];

let flippedCards = [];
let matchedCards = 0;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createCard(imageSrc) {
  const card = document.createElement('div');
  card.classList.add('card');
  card.dataset.image = imageSrc;

  const front = document.createElement('div');
  front.classList.add('front');

  const back = document.createElement('div');
  back.classList.add('back');
  back.style.backgroundImage = `url(${imageSrc})`;

  card.appendChild(front);
  card.appendChild(back);

  card.addEventListener('click', () => {
    if (
      card.classList.contains('flip') ||
      flippedCards.length === 2
    ) return;

    card.classList.add('flip');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      checkMatch();
    }
  });

  return card;
}

function checkMatch() {
  const [card1, card2] = flippedCards;

  if (card1.dataset.image === card2.dataset.image) {
    matchedCards += 2;
    flippedCards = [];

    if (matchedCards === images.length) {
      setTimeout(() => alert('YOU WIN!!!'), 300);
    }
  } else {
    setTimeout(() => {
      card1.classList.remove('flip');
      card2.classList.remove('flip');
      flippedCards = [];
    }, 1000);
  }
}

function initGame() {
  const gameBoard = document.getElementById('gameBoard');
  const shuffledImages = shuffle([...images]);

  shuffledImages.forEach(image => {
    const card = createCard(image);
    gameBoard.appendChild(card);
  });
}

initGame();

