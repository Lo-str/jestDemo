const { findBook, reserveStock, confirmPurchase } = require("../../src/bookstore");

describe("Bookstore - Unit Tests", () => {
  describe("findBook", () => {
    it("should return book object with title and price for valid title", () => {
      const result = findBook("dune");
      expect(result).toEqual({ title: "dune", price: 89 });
    });

    it("should return book object for neuromancer", () => {
      const result = findBook("neuromancer");
      expect(result).toEqual({ title: "neuromancer", price: 79 });
    });

    it("should return book object for foundation", () => {
      const result = findBook("foundation");
      expect(result).toEqual({ title: "foundation", price: 75 });
    });

    it("should return undefined for invalid title", () => {
      const result = findBook("1984");
      expect(result).toBeUndefined();
    });
  });

  describe("reserveStock", () => {
    let consoleSpy;

    beforeEach(() => {
      consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
      jest.spyOn(Math, "random").mockReturnValue(0.5);
    });

    afterEach(() => {
      consoleSpy.mockRestore();
      jest.restoreAllMocks();
    });

    it("should return a number between 1000 and 9999 inclusive", () => {
      const book = { title: "dune", price: 89 };
      const reservationCode = reserveStock(book);
      expect(reservationCode).toBeGreaterThanOrEqual(1000);
      expect(reservationCode).toBeLessThanOrEqual(9999);
    });

    it("should log reserving stock message with book title", () => {
      const book = { title: "dune", price: 89 };
      reserveStock(book);
      expect(consoleSpy).toHaveBeenCalledWith("Reserving stock for dune");
    });
  });

  describe("confirmPurchase", () => {
    let consoleSpy;

    beforeEach(() => {
      consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    });

    afterEach(() => {
      consoleSpy.mockRestore();
    });

    it("should return success object with valid reservationCode", () => {
      const result = confirmPurchase(1234, 89);
      expect(result).toEqual({ success: true, code: 1234 });
    });

    it("should log purchase confirmation message", () => {
      confirmPurchase(1234, 89);
      expect(consoleSpy).toHaveBeenCalledWith("Purchase confirmed. Reservation: 1234, Amount: 89");
    });

    it("should throw error when reservationCode is null", () => {
      expect(() => confirmPurchase(null, 89)).toThrow("Invalid reservation");
    });

    it("should throw error when reservationCode is 0", () => {
      expect(() => confirmPurchase(0, 89)).toThrow("Invalid reservation");
    });

    it("should throw error when reservationCode is undefined", () => {
      expect(() => confirmPurchase(undefined, 89)).toThrow("Invalid reservation");
    });
  });
});
