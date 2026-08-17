import Ship from './modules/Ship.js'
import Gameboard from './modules/Gameboard.js';

let ship = Ship(4);

ship.hit();


let gameboard = Gameboard();

gameboard.printGrid();