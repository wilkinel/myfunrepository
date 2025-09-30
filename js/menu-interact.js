// Attach event listeners to each .menu-item
document.querySelectorAll('.menu-item').forEach((item) => {
    item.addEventListener('click', handleItemClick);
    item.querySelector('.qty-input').addEventListener('input', updateSelectedItems);
  });
  
  // Handles click on a menu item
  function handleItemClick(event) {
    const item = event.currentTarget;
    const name = item.dataset.name; // Get the name from data-name
    const price = parseFloat(item.dataset.price); // Get the price from data-price and convert to a number
    const category = item.dataset.category; // Get the category from data-category
  
    // Log clicked item
    console.log(`Clicked item: ${name}, Price: $${price.toFixed(2)}, Category: ${category}`);
  
    // Toggle visibility of the quantity input
    const qtyInput = item.querySelector('.qty-input');
    if (qtyInput.style.display === 'none' || qtyInput.style.display === '') {
      qtyInput.style.display = 'block';
      qtyInput.focus();
    } else {
      // Hide the input and clear the value
      qtyInput.style.display = 'none';
      qtyInput.value = '';
      removeSelectedItem(item); // Remove selected item if quantity is cleared
    }
  }
  
  // Handles quantity input changes
  function updateSelectedItems(event) {
    const qtyInput = event.target; // The number input box that was changed
  
    // Use closest() to safely find the menu-item container even if structure changes
    const item = qtyInput.closest('.menu-item');
    const name = item.dataset.name; // Get the name from data-name
    const qty = qtyInput.value; // Get the quantity entered
  
    // Log the updated quantity for that specific item
    console.log(`Updated quantity: ${name} × ${qty}`);
  }
  
  // Removes a selected item
  function removeSelectedItem(item) {
    const name = item.dataset.name; // Get the name from data-name
    // Log the name of the item removed
    console.log(`Removed item: ${name}`);
  }

//Interactive ordering code in progress

// Arrays to store selected items
let entrees = [];
let desserts = [];
let beverages = [];

// Add event listeners to all menu items
document.querySelectorAll('.menu-item').forEach((item) => {
  item.addEventListener('click', handleItemClick);
  item.querySelector('.qty-input').addEventListener('change', updateSelectedItems);
  item.querySelector('.cancel-x').addEventListener('click', cancelSelectedItem);
});

// Handle menu item click
function handleItemClick(event) {
  const item = event.currentTarget;
  const qtyInput = item.querySelector('.qty-input');
  const cancelX = item.querySelector('.cancel-x');
  const checkIt = item.querySelector('.check-it');

  // Show quantity input and controls
  qtyInput.style.display = 'block';
  cancelX.style.display = 'block';
  checkIt.style.display = 'block';
  qtyInput.focus();
}

// Update selected items when quantity changes
function updateSelectedItems(event) {
  const qtyInput = event.target;
  const item = qtyInput.closest('.menu-item');
  const name = item.dataset.name;
  const price = parseFloat(item.dataset.price);
  const category = item.dataset.category;
  const quantity = parseInt(qtyInput.value);

  if (isNaN(quantity) || quantity <= 0) {
    return; // Ignore invalid quantities
  }

  // Add or update the item in the correct array
  const selectedItem = { name, price, quantity };
  if (category === 'entree') {
    updateArray(entrees, selectedItem);
  } else if (category === 'dessert') {
    updateArray(desserts, selectedItem);
  } else if (category === 'beverage') {
    updateArray(beverages, selectedItem);
  }

  // Update the sidebar
  updateSidebar(category);
}

// Cancel selected item
function cancelSelectedItem(event) {
  event.stopPropagation(); // Prevent triggering the menu-item click handler

  const item = event.target.closest('.menu-item');
  const name = item.dataset.name;
  const category = item.dataset.category;

  // Hide quantity input and controls
  item.querySelector('.qty-input').style.display = 'none';
  item.querySelector('.cancel-x').style.display = 'none';
  item.querySelector('.check-it').style.display = 'none';
  item.querySelector('.qty-input').value = '';

  // Remove the item from the correct array
  if (category === 'entree') {
    removeFromArray(entrees, name);
  } else if (category === 'dessert') {
    removeFromArray(desserts, name);
  } else if (category === 'beverage') {
    removeFromArray(beverages, name);
  }

  // Update the sidebar
  updateSidebar(category);
}

// Update the sidebar for a specific category
function updateSidebar(category) {
  let listElement;
  let items;

  if (category === 'entree') {
    listElement = document.getElementById('entree-list');
    items = entrees;
  } else if (category === 'dessert') {
    listElement = document.getElementById('dessert-list');
    items = desserts;
  } else if (category === 'beverage') {
    listElement = document.getElementById('beverage-list');
    items = beverages;
  }

  // Clear the current list
  listElement.innerHTML = '';

  // Rebuild the list
  items.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = `${item.name} x${item.quantity}`;
    listElement.appendChild(li);
  });
}

// Helper function to add or update an item in an array
function updateArray(array, item) {
  const index = array.findIndex((i) => i.name === item.name);
  if (index !== -1) {
    array[index].quantity = item.quantity; // Update quantity
  } else {
    array.push(item); // Add new item
  }
}

// Helper function to remove an item from an array
function removeFromArray(array, name) {
  const index = array.findIndex((i) => i.name === name);
  if (index !== -1) {
    array.splice(index, 1); // Remove item
  }
}

/* Activity 11*/
// Helper function to get today's date
function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Helper function to get selected add-ons
function getSelectedAddOns() {
  const addOns = [];
  document.querySelectorAll('input[name="addons[]"]:checked').forEach((checkbox) => {
    addOns.push(checkbox.value);
  });
  return addOns;
}

// Build the order object
function buildOrderObject() {
  return {
    customer: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    date: getTodayDateString(),
    delivery: document.querySelector('input[name="dining"]:checked')?.value || "Pickup",
    tipPercent: parseFloat(document.querySelector('input[name="tip-percentage"]:checked')?.value || 0),
    entrees: entrees,
    drinks: beverages,
    desserts: desserts,
    addOns: getSelectedAddOns(),
    instructions: document.getElementById("instructions").value,
    time: document.getElementById("time").value,
  };
}

// Print the receipt
function printReceipt(order) {
  const receiptOutput = document.getElementById("receiptOutput");
  receiptOutput.innerHTML = ""; // Clear previous receipt

  // Format the receipt
  let receipt = `<h3>Receipt for ${order.customer}</h3>`;
  receipt += `<p><strong>Phone:</strong> ${order.phone}</p>`;
  receipt += `<p><strong>Date:</strong> ${order.date}</p>`;
  receipt += `<p><strong>Dining Method:</strong> ${order.delivery}</p>`;
  receipt += `<p><strong>Pick-up/Delivery Time:</strong> ${order.time}</p>`;
  receipt += `<p><strong>Special Instructions:</strong> ${order.instructions || "None"}</p>`;

  let total = 0;

  // Add entrees
  receipt += "<h4>Entrees:</h4><ul>";
  order.entrees.forEach((item) => {
    const itemTotal = item.quantity * item.price;
    total += itemTotal;
    receipt += `<li>${item.name} x${item.quantity} - $${item.price.toFixed(2)} each = $${itemTotal.toFixed(2)}</li>`;
  });
  receipt += "</ul>";

  // Add drinks
  receipt += "<h4>Drinks:</h4><ul>";
  order.drinks.forEach((item) => {
    const itemTotal = item.quantity * item.price;
    total += itemTotal;
    receipt += `<li>${item.name} x${item.quantity} - $${item.price.toFixed(2)} each = $${itemTotal.toFixed(2)}</li>`;
  });
  receipt += "</ul>";

  // Add desserts
  receipt += "<h4>Desserts:</h4><ul>";
  order.desserts.forEach((item) => {
    const itemTotal = item.quantity * item.price;
    total += itemTotal;
    receipt += `<li>${item.name} x${item.quantity} - $${item.price.toFixed(2)} each = $${itemTotal.toFixed(2)}</li>`;
  });
  receipt += "</ul>";

  // Add-ons
  receipt += "<h4>Add-ons:</h4><ul>";
  order.addOns.forEach((addOn) => {
    receipt += `<li>${addOn}</li>`;
  });
  receipt += "</ul>";

  // Calculate tip
  const tipAmount = (total * (order.tipPercent / 100)).toFixed(2);
  const grandTotal = (total + parseFloat(tipAmount)).toFixed(2);

  // Add totals
  receipt += `<h4>Subtotal: $${total.toFixed(2)}</h4>`;
  receipt += `<h4>Tip (${order.tipPercent}%): $${tipAmount}</h4>`;
  receipt += `<h3>Grand Total: $${grandTotal}</h3>`;

  // Display receipt in the sidebar
  receiptOutput.innerHTML = receipt;

  // Log receipt to the console
  console.log(receipt);
}

// Add event listener for the Preview Receipt button
document.getElementById("previewBtn").addEventListener("click", function () {
  const order = buildOrderObject();
  printReceipt(order);
  document.getElementById("orderJson").value = JSON.stringify(order);
});

// Add event listener for form submission
document.querySelector("form").addEventListener("submit", function () {
  const order = buildOrderObject(); //build the order object
  document.getElementById("orderJson").value = JSON.stringify(order);
});

// Helper function to get today's date in YYYY-MM-DD format
function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Helper function to add or update an item in an array
function updateArray(array, item) {
  const index = array.findIndex((i) => i.name === item.name);
  if (index !== -1) {
    array[index].quantity = item.quantity; // Update quantity
  } else {
    array.push(item); // Add new item
  }
}

// Helper function to remove an item from an array
function removeFromArray(array, name) {
  const index = array.findIndex((i) => i.name === name);
  if (index !== -1) {
    array.splice(index, 1); // Remove item
  }
}