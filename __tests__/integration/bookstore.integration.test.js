const { buyBook } = require("../../src/bookstore");

describe("Bookstore - Integration Tests", () => {
  let consoleSpy;

  beforeEach(() => {
    consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    jest.spyOn(Math, "random").mockReturnValue(0.5);
  });

  afterEach(() => {
    consoleSpy.mockRestore();
    jest.restoreAllMocks();
  });

  it("should return success true for valid book title (full flow)", () => {
    const result = buyBook("dune");
    expect(result.success).toBe(true);
    expect(result.code).toBeGreaterThanOrEqual(1000);
    expect(result.code).toBeLessThanOrEqual(9999);
  });

  it("should return success false for unknown title", () => {
    const result = buyBook("1984");
    expect(result).toEqual({ success: false });
  });

  it("should return success true for neuromancer", () => {
    const result = buyBook("neuromancer");
    expect(result.success).toBe(true);
  });

  it("should return success true for foundation", () => {
    const result = buyBook("foundation");
    expect(result.success).toBe(true);
  });
});
