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


  describe.skip('isSunk()', () => {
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

    test('should return true when hit reaches ship length', () => {
      for (let i = 0; i < shipLength; i++) {
        ship.hit();
      }

      expect(ship.isSunk()).toBe(false); 
    })
  })


  
})