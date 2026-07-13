import Player from '../modules/Player.js'

describe('Player', () => {
  test('should exist & be an object', () => {
    const player = Player("human");
    expect(player).toBeDefined();
    expect(typeof player).toBe("object");

    // exemptions to NULL & Array passing as an object
    expect(player).not.toBeNull();
    expect(!Array.isArray(player)).toBe(true);
  });

  test('should throw error if not passed either with "human" or "computer" params', () => {   
    expect(() => Player("alien")).toThrow(Error)
  });
})