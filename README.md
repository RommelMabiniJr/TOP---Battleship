# TOP - Battleship

A JavaScript implementation of the classic Battleship board game, built as part of [The Odin Project](https://www.theodinproject.com/) JavaScript curriculum. This project focuses on **Test Driven Development (TDD)** using Jest, with an emphasis on writing tests first and building modular, well-structured code.

## About

This project implements the Battleship game where a player competes against a computer opponent. Ships are randomly placed on a 10x10 grid, and players take turns guessing coordinates to sink each other's fleet. The game ends when all ships of one player have been sunk.

The primary goal is to practice TDD — writing failing tests first, then implementing the code to make them pass — while keeping application logic separated from DOM manipulation.

## Features

- Turn-based gameplay: player vs computer
- Click-to-attack on the enemy board
- Computer AI that makes random legal moves (no repeated shots)
- Win/loss detection when an entire fleet is sunk
- Ships visible on the player's board, hidden on the enemy board
- Visual feedback for hits (red X) and misses (grayed-out cell)
- Ship placement with neighbor-aware collision detection
- Fully tested Ship and Gameboard modules with Jest

## Tech Stack

- **JavaScript** (ES6 Modules)
- **Jest** — Testing framework
- **Babel** — ESM to CJS transpilation for Jest compatibility
- **HTML/CSS** — UI with no external frameworks

## Project Structure

```
TOP---Battleship/
├── constants/
│   └── ship.constant.js   # Ship size/quantity config
├── dom/
│   ├── events.js           # Board click event handling
│   ├── renderer.js         # DOM rendering functions
│   └── selectors.js        # CSS selector constants
├── modules/
│   ├── Ship.js             # Ship factory function
│   ├── Gameboard.js        # Gameboard factory (grid, attacks, ship placement)
│   └── Player.js           # Player factory (human/computer)
├── tests/
│   └── ship.test.js        # Ship unit tests
├── utils/
│   └── testHelper.js       # Test utility functions
├── index.html              # Game page
├── main.js                 # Game loop & orchestration
├── styles.css              # UI styles
├── babel.config.js         # Babel config for Jest
├── jest.config.js          # Jest config
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)

### Installation

```bash
git clone https://github.com/your-username/TOP---Battleship.git
cd TOP---Battleship
npm install
```

### Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode
npm run watch
```

### Playing the Game

Open `index.html` in a browser. Click cells on the "Enemy Waters" board to attack. The computer responds automatically after each of your turns.

## Game Modules

### Ship

Factory function that creates ship objects with:
- `hit()` — Records a hit on the ship
- `isSunk()` — Returns whether the ship has been sunk (hits equal length)

### Gameboard

Manages the 10x10 game grid:
- Randomly places ships with direction and neighbor-aware collision checks
- `receiveAttack(x, y)` — Processes an attack, routes hits to the correct ship or records a miss
- `isAllShipsSunk()` — Reports whether the entire fleet is destroyed
- Tracks all previous attacks to prevent duplicates

### Player

Factory that creates human or computer players:
- Each player owns a Gameboard instance
- Exposes `getGameboard()` and `getPlayerType()`

### DOM Modules

- **renderer.js** — Renders boards, updates cells, displays game-over state
- **events.js** — Wires click events on the enemy board to the game loop
- **selectors.js** — Central place for all CSS selectors

## Learning Objectives

- Practice Test Driven Development (TDD) workflow
- Separate application logic from DOM manipulation
- Use factory functions and the module pattern
- Write meaningful unit tests with Jest
- Structure a multi-module JavaScript project
- Implement game state management and turn-based logic

## Acknowledgments

This project is part of [The Odin Project](https://www.theodinproject.com/) — a free, open-source curriculum for learning full-stack web development.
