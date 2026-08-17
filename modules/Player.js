import { SHIP_SIZES } from "../constants/ship.constant.js";
import Gameboard from "./Gameboard.js";
const PLAYER_TYPES = new Set(["human", "computer"]);

const Player = (type) => {
  if (!PLAYER_TYPES.has(type)) {
    throw new Error('Invalid: type must either be "human" or "computer" only');
  }

  const gameboard = Gameboard(SHIP_SIZES)

  return {
    getGameboard: () => gameboard,
    getPlayerType: () => type
  }
}

export default Player;