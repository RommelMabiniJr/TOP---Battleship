import Gameboard from "./Gameboard";
const PLAYER_TYPES = new Set(["human", "computer"]);

const Player = (type) => {
  if (!PLAYER_TYPES.has(type)) {
    throw new Error('Invalid: type must either be "human" or "computer" only');
  }
  const gameboard = Gameboard()

  return {
    getGameboard: () => gameboard
  }
}

export default Player;