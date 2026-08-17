import Player from './modules/Player.js';
import { selectors } from './dom/selectors.js';
import { renderBoard, renderAttackOnCell, updatePlayerTurnLabel, showGameOver } from './dom/renderer.js';
import { setupBoardEvents } from './dom/events.js';

const p2BoardElement = document.querySelector(selectors.p2board);
const p1BoardElement = document.querySelector(selectors.p1board);

const p1 = Player("human");
const p2 = Player("computer");

const p1Gameboard = p1.getGameboard();
const p2Gameboard = p2.getGameboard();

let gameOver = false;

// Initial render
renderBoard(p1Gameboard, p1BoardElement, { hideShips: false });
renderBoard(p2Gameboard, p2BoardElement, { hideShips: true });
updatePlayerTurnLabel("Your Turn — Attack!");

function computerTurn() {
  if (gameOver) return;

  // Small delay so the player can see their attack result first
  setTimeout(() => {
    const [row, col] = getRandomLegalMove(p1Gameboard);

    p1Gameboard.receiveAttack(row, col);

    // Update the cell on the player's board
    const cell = p1BoardElement.querySelector(`[data-row="${row}"][data-col="${col}"]`);
    const grid = p1Gameboard.getGrid();

    if (grid[row][col]) {
      cell.classList.add("hit");
    } else {
      cell.classList.add("miss");
    }

    // Check if computer won
    if (p1Gameboard.isAllShipsSunk()) {
      gameOver = true;
      showGameOver("Computer wins! Your fleet has been sunk.");
      return;
    }

    updatePlayerTurnLabel("Your Turn — Attack!");
  }, 600);
}

function getRandomLegalMove(gameboard) {
  const attacks = gameboard.getAttacksList();

  while (true) {
    const row = Math.floor(Math.random() * 10);
    const col = Math.floor(Math.random() * 10);

    if (!attacks.has(`${row},${col}`)) {
      return [row, col];
    }
  }
}

function handlePlayerAttack(row, col) {
  if (gameOver) return;

  const attacks = p2Gameboard.getAttacksList();

  // Prevent attacking same cell twice
  if (attacks.has(`${row},${col}`)) return;

  p2Gameboard.receiveAttack(row, col);

  // Update the cell on the enemy board
  const cell = p2BoardElement.querySelector(`[data-row="${row}"][data-col="${col}"]`);
  const grid = p2Gameboard.getGrid();

  if (grid[row][col]) {
    cell.classList.add("hit");
  } else {
    cell.classList.add("miss");
  }

  // Check if player won
  if (p2Gameboard.isAllShipsSunk()) {
    gameOver = true;
    showGameOver("You win! Enemy fleet destroyed!");
    return;
  }

  updatePlayerTurnLabel("Computer is thinking...");

  // Computer takes its turn
  computerTurn();
}

// Only allow clicks on the enemy (p2) board
setupBoardEvents(p2BoardElement, handlePlayerAttack);
