const { createDrink, prepareOrder, processPayment } = require("../../src/coffeeshop");

describe("Coffee Shop - Unit Tests", () => {
  describe("createDrink", () => {
    it("should return drink object with type and price for known type", () => {
      const result = createDrink("latte");
      expect(result).toEqual({ type: "latte", price: 45 });
    });

    it("should return drink object for espresso", () => {
      const result = createDrink("espresso");
      expect(result).toEqual({ type: "espresso", price: 30 });
    });

    it("should return drink object for cappuccino", () => {
      const result = createDrink("cappuccino");
      expect(result).toEqual({ type: "cappuccino", price: 50 });
    });

    it("should return undefined for unknown type", () => {
      const result = createDrink("tea");
      expect(result).toBeUndefined();
    });
  });

  describe("prepareOrder", () => {
    let consoleSpy;

    beforeEach(() => {
      consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
      jest.spyOn(Math, "random").mockReturnValue(0.5);
    });

    afterEach(() => {
      consoleSpy.mockRestore();
      jest.restoreAllMocks();
    });

    it("should return a number between 0 and 999 inclusive", () => {
      const drink = { type: "latte", price: 45 };
      const ticketNumber = prepareOrder(drink);
      expect(ticketNumber).toBeGreaterThanOrEqual(0);
      expect(ticketNumber).toBeLessThanOrEqual(999);
    });

    it("should log preparing message with drink type", () => {
      const drink = { type: "latte", price: 45 };
      prepareOrder(drink);
      expect(consoleSpy).toHaveBeenCalledWith("Preparing latte...");
    });
  });

  describe("processPayment", () => {
    let consoleSpy;

    beforeEach(() => {
      consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    });

    afterEach(() => {
      consoleSpy.mockRestore();
    });

    it("should return true and log payment message with valid ticketNumber", () => {
      const result = processPayment(123, 45);
      expect(result).toBe(true);
      expect(consoleSpy).toHaveBeenCalledWith("Payment of 45 received for ticket #123");
    });

    it("should throw error when ticketNumber is null", () => {
      expect(() => processPayment(null, 45)).toThrow("No ticket number provided");
    });

    it("should throw error when ticketNumber is 0", () => {
      expect(() => processPayment(0, 45)).toThrow("No ticket number provided");
    });

    it("should throw error when ticketNumber is undefined", () => {
      expect(() => processPayment(undefined, 45)).toThrow("No ticket number provided");
    });
  });
});
