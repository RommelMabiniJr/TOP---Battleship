import { selectors } from "./selectors.js";

export function renderBoard(board, boardElement, options = {}) {
  const { hideShips = false } = options;

  boardElement.innerHTML = "";

  const grid = board.getGrid();

  for (let r = 0; r < grid.length; r++) {
    const row = grid[r];

    for (let c = 0; c < row.length; c++) {
      const cell = row[c];

      const cellElement = document.createElement("div");
      cellElement.classList.add("cell");
      cellElement.dataset.row = r;
      cellElement.dataset.col = c;

      // Show ships on player's own board only
      if (cell && !hideShips) {
        cellElement.classList.add("ship");
      }

      boardElement.appendChild(cellElement);
    }
  }
}

export function renderAttackOnCell(cellElement, isHit) {
  if (isHit) {
    cellElement.classList.add("hit");
  } else {
    cellElement.classList.add("miss");
  }
}

export function toggleVisibility(element) {
  element.classList.toggle("hidden");
}

export function updatePlayerTurnLabel(text) {
  const playerNameElement = document.querySelector(selectors.playerName);
  playerNameElement.textContent = text;
}

export function showGameOver(message) {
  const playerNameElement = document.querySelector(selectors.playerName);
  playerNameElement.textContent = message;
  playerNameElement.classList.add("game-over");
}
