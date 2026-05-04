// Menu prices
const MENU = {
  latte: 45,
  espresso: 30,
  cappuccino: 50,
};

// 1. createDrink(type)
function createDrink(type) {
  if (MENU[type] !== undefined) {
    return { type, price: MENU[type] };
  }
  return undefined;
}

// 2. prepareOrder(drink)
function prepareOrder(drink) {
  console.log(`Preparing ${drink.type}...`);
  return Math.floor(Math.random() * 1000); // Ticket number 0-999
}

// 3. processPayment(ticketNumber, amount)
function processPayment(ticketNumber, amount) {
  if (!ticketNumber) {
    throw new Error("No ticket number provided");
  }
  console.log(`Payment of ${amount} received for ticket #${ticketNumber}`);
  return true;
}

// 4. orderDrink(drinkType) - Composes the above
function orderDrink(drinkType) {
  const drink = createDrink(drinkType);
  if (!drink) return false;
  const ticketNumber = prepareOrder(drink);
  return processPayment(ticketNumber, drink.price);
}

module.exports = { createDrink, prepareOrder, processPayment, orderDrink, MENU };
