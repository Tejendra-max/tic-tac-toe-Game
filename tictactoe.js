// ============================================================
//  TIC TAC TOE — Game Logic
// ============================================================

const WINNING_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6],             // diagonals
];

// ── State ────────────────────────────────────────────────────
let board       = Array(9).fill(null);  // null | 'X' | 'O'
let currentPlayer = 'X';
let gameActive  = true;
let scores      = { X: 0, O: 0, draw: 0 };

// ── DOM refs ─────────────────────────────────────────────────
const cells         = document.querySelectorAll('.cell');
const turnIndicator = document.getElementById('turnIndicator');
const turnText      = document.getElementById('turnText');
const scoreXVal     = document.getElementById('scoreXVal');
const scoreOVal     = document.getElementById('scoreOVal');
const drawScore     = document.getElementById('drawScore');
const scoreXCard    = document.getElementById('scoreX');
const scoreOCard    = document.getElementById('scoreO');
const resultOverlay = document.getElementById('resultOverlay');
const resultText    = document.getElementById('resultText');
const resultEmoji   = document.getElementById('resultEmoji');
const restartBtn    = document.getElementById('restartBtn');
const resetBtn      = document.getElementById('resetBtn');
const clearBtn      = document.getElementById('clearBtn');

// ── Initialise ───────────────────────────────────────────────
function init() {
  board         = Array(9).fill(null);
  gameActive    = true;
  currentPlayer = 'X';

  cells.forEach(cell => {
    cell.textContent = '';
    cell.className   = 'cell';
  });

  resultOverlay.classList.remove('show');
  updateTurnBanner();
  updateScoreHighlight();
}

// ── Handle a cell click ──────────────────────────────────────
function handleCellClick(e) {
  const cell  = e.currentTarget;
  const index = parseInt(cell.dataset.index);

  if (!gameActive || board[index]) return;

  // Place symbol
  board[index]      = currentPlayer;
  cell.textContent  = currentPlayer;
  cell.classList.add(currentPlayer === 'X' ? 'x-cell' : 'o-cell', 'taken', 'pop-in');

  // Remove pop-in class after animation
  cell.addEventListener('animationend', () => cell.classList.remove('pop-in'), { once: true });

  const winner = checkWinner();

  if (winner) {
    highlightWinCells(winner.combo);
    endGame(currentPlayer);
  } else if (board.every(sq => sq)) {
    endGame(null); // draw
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateTurnBanner();
    updateScoreHighlight();
  }
}

// ── Check for a winner ───────────────────────────────────────
function checkWinner() {
  for (const combo of WINNING_COMBOS) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], combo };
    }
  }
  return null;
}

// ── Highlight winning cells ──────────────────────────────────
function highlightWinCells(combo) {
  combo.forEach(i => {
    cells[i].classList.add('win-cell');
  });
}

// ── End game  ────────────────────────────────────────────────
function endGame(winner) {
  gameActive = false;

  if (winner) {
    scores[winner]++;
    updateScoreDisplay();
    resultEmoji.textContent = '🏆';
    resultText.textContent  = `Player ${winner} Wins!`;
    resultText.style.color  = winner === 'X' ? 'var(--x-color)' : 'var(--o-color)';
  } else {
    scores.draw++;
    updateScoreDisplay();
    resultEmoji.textContent = '🤝';
    resultText.textContent  = "It's a Draw!";
    resultText.style.color  = 'var(--accent)';
  }

  setTimeout(() => resultOverlay.classList.add('show'), 600);
}

// ── UI helpers ───────────────────────────────────────────────
function updateTurnBanner() {
  turnIndicator.textContent = currentPlayer;
  turnIndicator.className   = 'turn-indicator ' +
    (currentPlayer === 'X' ? 'x-turn' : 'o-turn');
  turnText.textContent = "'s turn";
}

function updateScoreHighlight() {
  scoreXCard.classList.remove('active-x', 'active-o');
  scoreOCard.classList.remove('active-x', 'active-o');

  if (currentPlayer === 'X') {
    scoreXCard.classList.add('active-x');
  } else {
    scoreOCard.classList.add('active-o');
  }
}

function updateScoreDisplay() {
  scoreXVal.textContent = scores.X;
  scoreOVal.textContent = scores.O;
  drawScore.textContent  = scores.draw;
}

// ── Event listeners ──────────────────────────────────────────
cells.forEach(cell => cell.addEventListener('click', handleCellClick));

restartBtn.addEventListener('click', init);

resetBtn.addEventListener('click', init);

clearBtn.addEventListener('click', () => {
  scores = { X: 0, O: 0, draw: 0 };
  updateScoreDisplay();
  scoreXCard.classList.remove('active-x', 'active-o');
  scoreOCard.classList.remove('active-x', 'active-o');
  init();
});

// ── Start ────────────────────────────────────────────────────
init();