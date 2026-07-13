import Gameboard from '../modules/Gameboard.js'
import { SHIP_SIZES } from "../constants/ship.constant.js";

describe('Gameboard', () => {
  test('should exist & be an object', () => {
    const gameboard = Gameboard(SHIP_SIZES);
    expect(gameboard).toBeDefined();
    expect(typeof gameboard).toBe("object");

    // exemptions to NULL & Array passing as an object
    expect(gameboard).not.toBeNull(); 
    expect(!Array.isArray(gameboard)).toBe(true);
  });

  test('should throw error when not passed with at least 1 ship', () => {
    expect(() => Gameboard()).toThrow(Error);
  })

  test('should throw error when passed ships has missing required props .length & .quanitity', () => {
    const shipWithMissingQuantityProps = [
      {quantity: 4, length: 1},
      {quantity: 3, length: 2},
      {length: 3},
      {quantity: 1, length: 4},
    ]

    const shipWithMissingLengthProps = [
      {quantity: 4, length: 1},
      {quantity: 3,},
      {quantity: 2, length: 3},
      {quantity: 1},
    ]

    expect(() => Gameboard(shipWithMissingQuantityProps)).toThrow(Error);
    expect(() => Gameboard(shipWithMissingLengthProps)).toThrow(Error);
  }) 

  describe('receiveAttack()', () => {
    test('should exist & be a function', () => {
      const gameboard = Gameboard(SHIP_SIZES);
      expect(Object.hasOwn(gameboard, 'receiveAttack')).toBe(true);
      expect(typeof gameboard.receiveAttack).toBe("function");
    });

    // test('should throw error when x,y parameters is not provided', () => {
    //   const gameboard = Gameboard(SHIP_SIZES);
    //   expect(() => gameboard.receiveAttack()).toThrow(Error);
    //   expect(() => gameboard.receiveAttack(1)).toThrow(Error);
    // })

    // test('should throw error when x,y parameters is not a number', () => {
    //   const gameboard = Gameboard(SHIP_SIZES);
    //   expect(() => gameboard.receiveAttack("two", "three")).toThrow(Error);
    //   expect(() => gameboard.receiveAttack("two", 3)).toThrow(Error);
    // })

    // test('should throw error when x,y parameters is not a whole number', () => {
    //   const gameboard = Gameboard(SHIP_SIZES);
    //   expect(() => gameboard.receiveAttack(5.3, 2.34)).toThrow(Error);
    //   expect(() => gameboard.receiveAttack(7.00, 8.001)).toThrow(Error);
    // })

    test('should throw error when x,y parameters is not in between 0 - 9 number', () => {
      const gameboard = Gameboard(SHIP_SIZES);
      expect(() => gameboard.receiveAttack(-1, 2)).toThrow(Error);
      expect(() => gameboard.receiveAttack(-3434, 10)).toThrow(Error);
    })

    test('should return a string "hit!" when successful', () => {
      const gameboard = Gameboard(SHIP_SIZES);
      let map = gameboard.getShipCoordMap();
      let coordinates = map.keys().next().value;

      // gameboard.printGrid()

      const [pr,pc] = coordinates.split(",")
      expect(gameboard.receiveAttack(Number(pr), Number(pc))).toBe("hit!");
    })

    test('should return a string "no hit!" when successful', () => {
      const gameboard = Gameboard(SHIP_SIZES);
      
      const [nr, nc] = gameboard.getRandomSlot();
      expect(gameboard.receiveAttack(Number(nr), Number(nc))).toBe("no hit!");
    })
  })

  describe('isAllShipsSunk()', () => {
    test('should exist & be a function', () => {
      const gameboard = Gameboard(SHIP_SIZES);
      expect(Object.hasOwn(gameboard, 'isAllShipsSunk')).toBe(true);
      expect(typeof gameboard.receiveAttack).toBe("function");
    });

    test('should return false when not all ships sunk', () => {
      const gameboard = Gameboard(SHIP_SIZES);
      const ship = gameboard.getShips()[0];

      while(!ship.isSunk()) {
        ship.hit()
      }
      
      expect(gameboard.isAllShipsSunk()).toBe(false);
    });

    test('should return true when all ships sunk', () => {
      const gameboard = Gameboard(SHIP_SIZES);
      const ships = gameboard.getShips();

      ships.forEach((ship) => {
        while(!ship.isSunk()) {
          ship.hit()
        }
      })
      
      expect(gameboard.isAllShipsSunk()).toBe(true);
    });
  })
})