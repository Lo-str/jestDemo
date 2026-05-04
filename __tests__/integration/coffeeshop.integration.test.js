const { orderDrink } = require("../../src/coffeeshop");

describe("Coffee Shop - Integration Tests", () => {
  let consoleSpy;

  beforeEach(() => {
    consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    jest.spyOn(Math, "random").mockReturnValue(0.5);
  });

  afterEach(() => {
    consoleSpy.mockRestore();
    jest.restoreAllMocks();
  });

  it("should return true for valid drink type (full flow)", () => {
    const result = orderDrink("latte");
    expect(result).toBe(true);
  });

  it("should return false for unknown drink type", () => {
    const result = orderDrink("tea");
    expect(result).toBe(false);
  });

  it("should return true for espresso", () => {
    const result = orderDrink("espresso");
    expect(result).toBe(true);
  });

  it("should return true for cappuccino", () => {
    const result = orderDrink("cappuccino");
    expect(result).toBe(true);
  });
});
