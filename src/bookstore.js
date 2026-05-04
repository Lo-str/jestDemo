// Catalogue
const CATALOGUE = {
  dune: 89,
  neuromancer: 79,
  foundation: 75,
};

// 1. findBook(title)
function findBook(title) {
  if (CATALOGUE[title] !== undefined) {
    return { title, price: CATALOGUE[title] };
  }
  return undefined;
}

// 2. reserveStock(book)
function reserveStock(book) {
  console.log(`Reserving stock for ${book.title}`);
  return Math.floor(Math.random() * 9000) + 1000; // Reservation code 1000-9999
}

// 3. confirmPurchase(reservationCode, price)
function confirmPurchase(reservationCode, price) {
  if (!reservationCode) {
    throw new Error("Invalid reservation");
  }
  console.log(`Purchase confirmed. Reservation: ${reservationCode}, Amount: ${price}`);
  return { success: true, code: reservationCode };
}

// 4. buyBook(title) - Composes the above
function buyBook(title) {
  const book = findBook(title);
  if (!book) return { success: false };
  const reservationCode = reserveStock(book);
  return confirmPurchase(reservationCode, book.price);
}

module.exports = { findBook, reserveStock, confirmPurchase, buyBook, CATALOGUE };
