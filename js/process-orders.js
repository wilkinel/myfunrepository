/*
  Name: Ella Wilkinson
  Date: 4/24/2025
  Class: CS 290 – Web Development

*/

const orders = require('./orders.js');
const deliveryFee = 3.00;

// Byte Bistro Menu – price map
const priceMap = {
  "Veggie Mac": 8.00,
  "Tofu Tacos": 9.50,
  "Byte Burger": 11.25,
  "Curry Bowl": 12.00,
  "Recursive Ravioli": 13.50,
  "Iced Tea": 2.50,
  "Soda": 2.00,
  "Coffee": 2.00,
  "Byte Brownie": 4.00,
  "Lava Cake": 5.00,
  "Vanilla Cheesecake": 4.50,
  "extra salsa": 0.50,
  "extra cheese": 1.00,
  "side of rice": 2.00
};

function findOrderByCustomer(orders, name) {
  // Use .find() to return the first order where customer matches the name
  return orders.find(order => order.customer === name);
}

function calculateSubtotal(order, prices) {
  let subtotal = 0;

  // calculate the subtotal for entrees
  if (Array.isArray(order.entrees)) {
    order.entrees.forEach(item => {
      subtotal += prices[item.name] * item.quantity;
    });
  }

  // calculate the subtotal for drinks
  if (Array.isArray(order.drinks)) {
    order.drinks.forEach(item => {
      subtotal += prices[item.name] * item.quantity;
    });
  }

  // calculate the subtotal for desserts
  if (Array.isArray(order.desserts)) {
    order.desserts.forEach(item => {
      subtotal += prices[item.name] * item.quantity;
    });
  }

  // add-ons (no quantity)
  if (Array.isArray(order.addOns)) {
    order.addOns.forEach(addOn => {
      subtotal += prices[addOn];
    });
  }

  return subtotal;
}

function calculateTip(subtotal, percent) {
  // calculate and return the tip amount
  return (subtotal * percent) / 100;
}

function printReceipt(order, prices) {
  // Print receipt header and entrée items
  console.log("BYTE BISTRO RECEIPT – " + order.customer);
  console.log("Date: " + order.date);
  console.log("----------------------------------------");

 //initialize subtotal
  let subtotal = 0;

  // print the entrees
  if (Array.isArray(order.entrees)) {
    order.entrees.forEach(item => {
      const cost = prices[item.name] * item.quantity;
      subtotal += cost;
      console.log("Entrée: " + item.name + " x" + item.quantity + " – $" + cost.toFixed(2));
    });
  }

  // print the drinks
  if (Array.isArray(order.drinks)) {
    order.drinks.forEach(item => {
      const cost = prices[item.name] * item.quantity;
      subtotal += cost;
      console.log("Drink: " + item.name + " x" + item.quantity + " – $" + cost.toFixed(2));
    });
  }

  // print the desserts
  if (Array.isArray(order.desserts)) {
    order.desserts.forEach(item => {
      const cost = prices[item.name] * item.quantity;
      subtotal += cost;
      console.log("Dessert: " + item.name + " x" + item.quantity + " – $" + cost.toFixed(2));
    });
  }
  // print the add-ons
  if (Array.isArray(order.addOns)) {
    order.addOns.forEach(addOn => {
      const cost = prices[addOn];
      subtotal += cost;
      console.log("Add-On: " + addOn + " – $" + cost.toFixed(2));
    });
  }

  // calculate the delivery fee and tip
  const delivery = order.delivery ? deliveryFee : 0;
  const tip = calculateTip(subtotal, order.tipPercent);

  // print totals
  console.log("----------------------------------------");
  console.log("Subtotal: $" + subtotal.toFixed(2));
  console.log("Delivery: $" + delivery.toFixed(2));
  console.log("Tip: $" + tip.toFixed(2));
  console.log("Total: $" + (subtotal + delivery + tip).toFixed(2));
  console.log("----------------------------------------");
}

function summarizeOrdersByDate(orders) {
  // Group orders by date and track total and count
  const summary = {};

  orders.forEach(function(order) {
    if (!summary[order.date]) {
      summary[order.date] = { total: 0, count: 0 };
    }

    const subtotal = calculateSubtotal(order, priceMap);
    const delivery = order.delivery ? deliveryFee : 0;
    const tip = calculateTip(subtotal, order.tipPercent);

    summary[order.date].total += subtotal + delivery + tip;
    summary[order.date].count += 1;
  });

  for (const date in summary) {
    const day = summary[date];
    const average = day.total / day.count;
    console.log(`Date: ${date} | Orders: ${day.count} | Revenue: $${day.total.toFixed(2)} | Avg: $${average.toFixed(2)}`);
  }
}

function validateOrder(order) {
  // check that order has customer, date, and at least one entrée, drink, or dessert
  if (!order.customer || !order.date) {
    return false;
  }

  if (
    (!Array.isArray(order.entrees) || order.entrees.length === 0) &&
    (!Array.isArray(order.drinks) || order.drinks.length === 0) &&
    (!Array.isArray(order.desserts) || order.desserts.length === 0)
  ) {
    return false;
  }

  return true;
}

function addOrder(orders, newOrder) {
  if (validateOrder(newOrder)) {
    orders.push(newOrder);
  } else {
    console.log("Invalid order, could not add to orders.");
  }
}

// --- TESTING SECTION (Call Your Functions Below) ---


// Find a customer's order and print it
const order = findOrderByCustomer(orders, "Willy");
if (order) printReceipt(order, priceMap);

// Add a new order
const newOrder = {
  customer: "Test Customer",
  date: "2025-04-23",
  delivery: true,
  tipPercent: 12,
  entrees: [{ name: "Byte Burger", quantity: 1 }],
  drinks: [{ name: "Coffee", quantity: 1 }],
  desserts: [{ name: "Byte Brownie", quantity: 1 }],
  addOns: ["extra cheese"]
};
addOrder(orders, newOrder);

// Invalid order (should fail validation)
const badOrder = {
  customer: "Bad Customer",
  date: "2025-04-24",
  delivery: false,
  tipPercent: 15,
  entrees: [],
  drinks: [],
  desserts: [],
  addOns: []
};
addOrder(orders, badOrder);

// Print all receipts and daily summary
orders.forEach(function(order) {
  printReceipt(order, priceMap);
});
summarizeOrdersByDate(orders);

