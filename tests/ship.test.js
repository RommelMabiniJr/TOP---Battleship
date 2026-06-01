import Ship from '../modules/Ship.js'


describe('Ship', () => {
  test('should exist & be an object', () => {
    const ship = Ship();
    expect(ship).toBeDefined();
    expect(typeof ship).toBe("object");

    // exemptions to NULL & Array passing as an object
    expect(ship).not.toBeNull(); 
    expect(!Array.isArray(ship)).toBe(true);
  });

  describe('hit()', () => {
    test('should exist & be a function', () => {
      const ship = Ship();
      expect(Object.hasOwn(ship, 'hit')).toBe(true);
      expect(typeof ship.hit).toBe("function");
    });
  })


  describe('isSunk()', () => {
    let ship;
    let shipLength = 2;

    beforeEach(() => {
      ship = Ship(shipLength);
    });
    
    test('should exist & be a function', () => {
      expect(() => ship.isSunk()).toBeDefined();
      expect(typeof (() => ship.isSunk())).toBe("function");
    });

    test('should return false initially upon creation', () => {
      expect(ship.isSunk()).toBe(false);
    })

    test('should return false when hits does not reach max', () => {
      let tries = shipLength - 1; // less than shipLength by 1 
      
      for (let i = 0; i < tries; i++) {
        ship.hit();
      }

      expect(ship.isSunk()).toBe(false); 
    })

    test('should return true when hits reaches exact ship length', () => {
      for (let i = 0; i < shipLength; i++) {
        ship.hit();
      }

      expect(ship.isSunk()).toBe(true); 
    })

    test('should return true when hits is greater than exact ship length', () => {
      let tries = shipLength + 1;

      for (let i = 0; i < tries; i++) {
        ship.hit();
      }

      expect(ship.isSunk()).toBe(true); 
    })
  })
  
})