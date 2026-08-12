const players = [
  { name: "LUCÍA", color: "coral", score: 0, pairs: 0 },
  { name: "MATEO", color: "yellow", score: 0, pairs: 0 },
  { name: "SOFÍA", color: "blue", score: 0, pairs: 0 },
];
const playerColors = ["coral", "yellow", "blue", "violet"];
const symbols = ["A♠", "K♥", "Q♦", "J♣", "10♠", "9♥", "8♦", "7♣", "6♠", "5♥"];
let cards = [], openCards = [], lockBoard = false, currentPlayer = 0, foundPairs = 0, seconds = 0, timerId, hasStarted = false, gameToken = 0;

const board = document.querySelector("#board");
const scoreList = document.querySelector("#score-list");
const currentPlayerName = document.querySelector("#current-player-name");
const turnMessage = document.querySelector("#turn-message");

function makeDeck() {
  const regular = symbols.flatMap((value, index) => [{ id: index, value }, { id: index, value }]);
  const jokers = [{ id: "joker", value: "JOKER" }, { id: "joker", value: "JOKER" }];
  return [...regular, ...jokers].sort(() => Math.random() - 0.5);
}

function renderScores() {
  const sorted = players.map((player, index) => ({ ...player, index })).sort((a, b) => b.score - a.score || a.index - b.index);
  scoreList.innerHTML = sorted.map((player, rank) => `
    <div class="score-row ${player.index === currentPlayer ? "active" : ""}">
      <span class="rank">0${rank + 1}</span><span><span class="player-dot ${player.color}"></span> ${player.name}</span>
      <span class="score ${player.score === 0 ? "zero" : ""}">${player.score} PTS</span>
    </div>`).join("");
  document.querySelector("#player-count").textContent = players.length;
}

function renderNameFields() {
  document.querySelector(".name-fields").innerHTML = players.map((player, index) => `<label><span class="player-dot ${player.color}"></span><input data-player="${index}" value="${player.name[0] + player.name.slice(1).toLowerCase()}" maxlength="12" /></label>`).join("");
  document.querySelectorAll(".name-fields input").forEach(input => input.addEventListener("input", () => { const value = input.value.trim().toUpperCase(); if (value) { players[Number(input.dataset.player)].name = value; updateTurn(); } }));
}

function cardMarkup(card, index) {
  const joker = card.value === "JOKER";
  const value = joker ? "★" : card.value.slice(0, -1);
  const suit = joker ? "" : card.value.slice(-1);
  const red = suit === "♥" || suit === "♦";
  return `<button class="card" data-index="${index}" aria-label="Carta boca abajo" aria-pressed="false" type="button">
    <span class="card-inner"><span class="card-face card-back"></span>
    <span class="card-face card-front ${joker ? "joker-front" : ""} ${red ? "red" : "black"}">
      <span class="card-symbol">${joker ? '<span class="joker-mark">★</span>' : `<span class="rank-symbol">${value}</span><span class="suit-symbol">${suit}</span>`}</span>${joker ? '<span class="joker-text">JOKER</span>' : ""}
    </span></span></button>`;
}

function renderBoard() { board.innerHTML = cards.map(cardMarkup).join(""); board.querySelectorAll(".card").forEach(card => card.addEventListener("click", () => flipCard(card))); }
function flipCard(element) {
  if (lockBoard || element.classList.contains("flipped") || element.classList.contains("matched")) return;
  const index = Number(element.dataset.index); element.classList.add("flipped"); element.setAttribute("aria-pressed", "true"); element.setAttribute("aria-label", `Carta ${cards[index].value}`); openCards.push({ element, card: cards[index] });
  if (openCards.length < 2) return;
  lockBoard = true;
  const [first, second] = openCards;
  const tokenAtFlip = gameToken;
  if (first.card.id === second.card.id) {
    setTimeout(() => { if (tokenAtFlip !== gameToken) return; first.element.classList.add("matched"); second.element.classList.add("matched"); const bonus = first.card.id === "joker" ? 50 : 0; players[currentPlayer].score += 10 + bonus; players[currentPlayer].pairs++; foundPairs++; openCards = []; lockBoard = false; document.querySelector("#progress-label").textContent = `${foundPairs} / 11 PAREJAS ENCONTRADAS`; turnMessage.textContent = bonus ? "¡JOKER! +50 puntos extra" : "¡Pareja encontrada! Sigue jugando"; renderScores(); if (foundPairs === 11) finishGame(); }, 550);
  } else { setTimeout(() => { if (tokenAtFlip !== gameToken) return; first.element.classList.remove("flipped"); second.element.classList.remove("flipped"); first.element.setAttribute("aria-pressed", "false"); second.element.setAttribute("aria-pressed", "false"); first.element.setAttribute("aria-label", "Carta boca abajo"); second.element.setAttribute("aria-label", "Carta boca abajo"); openCards = []; lockBoard = false; currentPlayer = (currentPlayer + 1) % players.length; updateTurn(); }, 950); }
}
function updateTurn() { currentPlayerName.textContent = players[currentPlayer].name; turnMessage.textContent = "Encuentra una pareja para continuar"; renderScores(); }
function finishGame() { clearInterval(timerId); const winner = [...players].sort((a,b) => b.score-a.score)[0]; document.querySelector("#winner-title").textContent = `¡${winner.name} GANA!`; document.querySelector("#winner-copy").textContent = `Terminó con ${winner.score} puntos y ${winner.pairs} parejas encontradas.`; document.querySelector("#win-modal").hidden = false; }
function startGame() { gameToken++; document.querySelector("#win-modal").hidden = true; cards = makeDeck(); openCards = []; lockBoard = false; currentPlayer = 0; foundPairs = 0; seconds = 0; players.forEach(p => { p.score = 0; p.pairs = 0; }); document.querySelector("#progress-label").textContent = "0 / 11 PAREJAS ENCONTRADAS"; document.querySelector("#timer").textContent = "00:00"; if (hasStarted) document.querySelector("#round-number").textContent = String(Number(document.querySelector("#round-number").textContent) + 1).padStart(2,"0"); hasStarted = true; updateTurn(); renderBoard(); clearInterval(timerId); timerId = setInterval(() => { seconds++; document.querySelector("#timer").textContent = `${String(Math.floor(seconds / 60)).padStart(2,"0")}:${String(seconds % 60).padStart(2,"0")}`; }, 1000); }
document.querySelector("#add-player").addEventListener("click", () => { if (players.length >= 4) return; players.push({ name: `JUGADOR ${players.length + 1}`, color: playerColors[players.length], score: 0, pairs: 0 }); renderNameFields(); renderScores(); });
document.querySelector("#remove-player").addEventListener("click", () => { if (players.length <= 2) return; players.pop(); if (currentPlayer >= players.length) currentPlayer = 0; renderNameFields(); updateTurn(); });
document.querySelectorAll("#new-game, #new-game-top, #play-again").forEach(button => button.addEventListener("click", startGame));
renderNameFields();
startGame();
