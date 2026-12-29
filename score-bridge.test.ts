const scoreBridge = require("./docs/assets/safe-harbor/score-bridge.js");
describe("bounded composition pitch editor", () => {
  test("checks pitch spelling and range", () => {
    expect(scoreBridge.checkPitch("F", "1", "5")).toEqual({step:"F",alter:1,octave:5});
    expect(scoreBridge.name(scoreBridge.checkPitch("B","-1","4"))).toBe("B flat 4");
    for (const args of [["H","0","4"],["C","2","4"],["D","0","9"],["E","0","4.5"]]) {
      expect(()=>scoreBridge.checkPitch(...args)).toThrow();
    }
  });
  test("rejects unsafe or oversized XML before parsing", () => {
    const parser={parseFromString:jest.fn()};
    expect(()=>scoreBridge.parseScore("<!DOCTYPE score-partwise SYSTEM 'https://example.invalid/a.dtd'>",parser)).toThrow("External declarations");
    expect(()=>scoreBridge.parseScore("a".repeat(256001),parser)).toThrow("256 KB");
    expect(parser.parseFromString).not.toHaveBeenCalled();
  });
});
