import Ship from "./Ship.js";
import { SHIP_SIZES } from "../constants/ship.constant.js";


const Gameboard = (shipsArray) => {
  if(!shipsArray) throw new Error("Invalid: shipsArray must have at least 1 ship")
  
  if(shipsArray.some(s => !s.quantity || !s.length)) throw new Error("Invalid: shipsArray must have the required .length & .quantity properties")

  const ROWS = 10;
  const COLS = 10;

  // 10x10 board
  let grid = Array.from({ length: ROWS }, () =>
    Array(COLS).fill(null)
  )
  
  let ships = [];
  let shipCoordMap = new Map();
  let attacksList = new Set();

  const getRandomSlot = () => {
    while (true) {
      const row = Math.floor(Math.random() * grid.length);
      const col = Math.floor(Math.random() * grid[row].length);

      if (grid[row][col] === null) {
        return [row,col];
      }
    }
  }

  const _isEmptyNeighbors = (blocks) => {
    const blockSet = new Set(blocks.map(([r, c]) => `${r},${c}`));

    const neighbors = [
      [-1,-1],[-1,0],[-1,1],
      [0,-1],       [0,1],
      [1,-1],[1,0],[1,1],
    ];

    for (const [r, c] of blocks) {
      for (const [dr, dc] of neighbors) {
        const nr = r + dr;
        const nc = c + dc;

        if(blockSet.has(`${nr},${nc}`)) continue;

        if (
          nr < 0 ||
          nr >= grid.length ||
          nc < 0 ||
          nc >= grid[0].length
        ) {
          continue;
        }

        if (grid[nr][nc]) {
          return false;
        }
      }
    }

    return true;
  };

  const _findShipSpotInBoard = (row, col, blockLength) => {
    let blocks = [[row,col]];

    const directions = [
      [-1, 0], // up
      [1, 0],  // down
      [0, -1], // left
      [0, 1],  // right
    ];

    const listOfDirections = [...directions];
    
    // try every direction if it can be set
    while(listOfDirections.length != 0) {
      const randomIndex = Math.floor(Math.random() * listOfDirections.length);
      const [[dr, dc]] = listOfDirections.splice(randomIndex, 1); // choosing & remove the direction from listOfDirections
      
      for (let i = 1; i <= blockLength; i++) {
        const nr = row + dr * i;
        const nc = col + dc * i;

        if (
            nr < 0 ||
            nr >= ROWS ||
            nc < 0 ||
            nc >= COLS
        ) {
            blocks = [];
            break;
        }

        if(grid[nr][nc] !== null) {
            blocks = [];
            break;
        }

        blocks.push([nr,nc]);
      }

      if (blocks.length === blockLength) {
        const isValid = _isEmptyNeighbors(blocks)
        if(isValid) return blocks;
      }
    }
    
    return null
  }

  SHIP_SIZES.forEach(shipToCreate => {
    for (let i = 0; i < shipToCreate.quantity; i++) {
      let block = null
      
      while(!block) {
        const pos = getRandomSlot(grid);
        block = _findShipSpotInBoard(pos[0], pos[1], shipToCreate.length)
      }
      
      // console.log("test", block)
      
      const ship = Ship(shipToCreate.length);

      ships.push(ship)
      
      for (let i = 0; i < block.length; i++) {
        const [r,c] = block[i];
        grid[r][c] = ship;

        shipCoordMap.set(`${r},${c}`, ship);
      }
    }
  });

  const printGrid = () => {
    console.log(
      grid
        .map(row =>
          row
            .map(cell => (cell === null ? "·" : "■"))
            .join(" ")
        )
        .join("\n")
    );
  };


  const receiveAttack = (x, y) => {
    const isXOutOfBounds = x < 0 || x > 9,
          isYOutOfBounds = y < 0 || y > 9;

    if(typeof x !== "number" || typeof y !== "number") {
      throw new Error("Invalid: Please provide a valid x,y number coordinates")
    }

    if (!Number.isInteger(x) || !Number.isInteger(y)) {
      throw new Error("Invalid: x & y must be a whole number")
    }

    if (isXOutOfBounds || isYOutOfBounds) {
      throw new Error("Invalid: x & y must be between 0 - 9")
    }

    const ship = grid[x][y]

    attacksList.add(`${x},${y}`)

    if(ship === null) return "no hit!"
    
    ship.hit();
    return "hit!"
  }

  const isAllShipsSunk = () => ships.length && ships.every((ship) => ship.isSunk());

  return {
    receiveAttack,
    printGrid,
    isAllShipsSunk,
    getRandomSlot,
    getShipCoordMap: () => shipCoordMap,
    getAttacksList: () => attacksList,
    getShips: () => ships,
    getGrid: () => grid
  }
}

export default Gameboard;
