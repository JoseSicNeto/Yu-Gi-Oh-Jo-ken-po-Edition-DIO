// ESTADO DO JOGO E ELEMENTOS
const gameState = {
  score: {
    player: 0,
    computer: 0,
    display: document.getElementById("score_points"),
  },
  cardDetails: {
    image: document.getElementById("card-image"),
    name: document.getElementById("card-name"),
    attribute: document.getElementById("card-attribute"),
  },
  battlefield: {
    player: document.getElementById("player-card-field"),
    computer: document.getElementById("computer-card-field"),
  },
  handZones: {
    playerId: "player-cards",
    playerBox: document.querySelector("#player-cards"),
    computerId: "computer-cards",
    computerBox: document.querySelector("#computer-cards"),
  },
  controls: {
    nextRoundBtn: document.getElementById("next-duel"),
  },
};

const imagePath = "./src/assets/icons/";
let cards = [];

// === Carregamento de dados ===
async function loadCardsData() {
  if (cards.length) return cards;
  const response = await fetch("./src/assets/data/characters.json");
  cards = await response.json();
  preloadImages(cards.map((c) => c.image));
  return cards;
}

function preloadImages(urls) {
  urls.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

// FLUXO DO DUELO PRINCIPAL
async function startBattle(playerCardId) {
  prepareBattlefield();

  const computerCardId = await drawComputerCard();
  displayBattleCards(playerCardId, computerCardId);

  const result = evaluateDuel(playerCardId, computerCardId);
  finalizeBattle(result);
}

function prepareBattlefield() {
  hideResultButton();
  clearHands();
  clearCardInfo();
  showBattlefield();
}

function finalizeBattle(result) {
  updateScore(result);
  showResultButton(result);
  playDuelSound(result);
}

// CRIAÇÃO DAS CARTAS NA MÃO
async function dealCardsToZone(count, zoneId) {
  for (let i = 0; i < count; i++) {
    const cardId = getRandomCardId();
    const cardEl = createCardElement(cardId, zoneId);
    document.getElementById(zoneId).appendChild(cardEl);
  }
}

function createCardElement(cardId, zoneId) {
  const card = document.createElement("img");
  card.setAttribute("height", "100px");
  card.setAttribute("src", `${imagePath}card-back.png`);
  card.setAttribute("data-id", cardId);
  card.classList.add("card");

  if (zoneId === gameState.handZones.playerId) {
    card.addEventListener("click", () => {
      startBattle(parseInt(card.getAttribute("data-id")));
    });
    card.addEventListener("mouseover", () => {
      previewCard(cardId);
    });
  }

  return card;
}

// ATUALIZAÇÕES VISUAIS
function displayBattleCards(playerId, computerId) {
  gameState.battlefield.player.src = cards[playerId].image;
  gameState.battlefield.computer.src = cards[computerId].image;
}

function previewCard(index) {
  const card = cards[index];
  gameState.cardDetails.image.src = card.image;
  gameState.cardDetails.name.innerText = card.name;
  gameState.cardDetails.attribute.innerText = `Attribute: ${card.attribute}`;
}

function showBattlefield() {
  gameState.battlefield.player.style.display = "block";
  gameState.battlefield.computer.style.display = "block";
}

function hideBattlefield() {
  gameState.battlefield.player.style.display = "none";
  gameState.battlefield.computer.style.display = "none";
}

function showResultButton(txt) {
  gameState.controls.nextRoundBtn.innerText = txt.toUpperCase();
  gameState.controls.nextRoundBtn.style.display = "block";
}

function hideResultButton() {
  gameState.controls.nextRoundBtn.style.display = "none";
}

function clearCardInfo() {
  gameState.cardDetails.image.src = "";
  gameState.cardDetails.name.innerText = "";
  gameState.cardDetails.attribute.innerText = "";
}

function clearHands() {
  gameState.handZones.playerBox
    .querySelectorAll("img")
    .forEach((img) => img.remove());
  gameState.handZones.computerBox
    .querySelectorAll("img")
    .forEach((img) => img.remove());
}

// LÓGICA DE JOGO
function getRandomCardId() {
  const randomIndex = Math.floor(Math.random() * cards.length);
  return cards[randomIndex].id;
}

async function drawComputerCard() {
  return getRandomCardId();
}

function evaluateDuel(playerId, computerId) {
  const playerCard = cards[playerId];
  const computerCard = cards[computerId];

  const rules = { Rock: "Scissors", Paper: "Rock", Scissors: "Paper" };

  if (playerCard.attribute === computerCard.attribute) {
    return "draw";
  } else if (rules[playerCard.attribute] === computerCard.attribute) {
    return "win";
  } else {
    return "lose";
  }
}

function updateScore(result) {
  if (result === "win") gameState.score.player++;
  if (result === "lose") gameState.score.computer++;

  gameState.score.display.innerText = `Win : ${gameState.score.player}\nLose: ${gameState.score.computer}`;
}

// AUDIÇÃO
function playDuelSound(result) {
  if (result === "draw") return;
  const sound = new Audio(`./src/assets/audios/${result}.wav`);
  sound.play();
}

function playBackgroundMusic() {
  const bgm = document.getElementById("bgm");
  bgm.play();
}

// Breakpoint alinhado ao CSS
const MOBILE_QUERY = "(max-width: 768px)";

function isMobile() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getHandSize() {
  return isMobile() ? 3 : 5;
}

// INICIALIZAÇÃO
function initializeGame() {
  hideBattlefield();
  hideResultButton();

  const handSize = getHandSize();

  dealCardsToZone(handSize, gameState.handZones.playerId);
  dealCardsToZone(handSize, gameState.handZones.computerId);
  playBackgroundMusic();
}

async function init(){
  await loadCardsData();
  initializeGame();
}

init();
