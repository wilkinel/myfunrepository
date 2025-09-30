<?php
// CS 290 Activity 11 and HW 5
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Order Confirmation</title>
  <link rel="stylesheet" href="styles/style.css">
  <link rel="stylesheet" href="styles/style-custom-wilkinel.css">
  <link rel="stylesheet" href="styles/style-menu-wilkinel.css">
</head>
<body>

<header>
  <h1>Kippy's Palace</h1>
</header>

<main>
<?php
// Get individual form fields
$name = $_POST['name'] ?? '(not provided)';
$tip = $_POST['tip-percentage'] ?? '(not selected)'; // Updated key to match the form field name
$delivery = $_POST['dining'] ?? '(not selected)';

// Get JSON object
$orderJson = $_POST['orderJson'] ?? 'No JSON received';

// Display confirmation
echo "<h2>Thank you for your order!</h2>";
echo "<p><strong>Name:</strong> " . htmlspecialchars($name) . "</p>";
echo "<p><strong>Tip Percentage:</strong> " . htmlspecialchars($tip) . "%</p>";
echo "<p><strong>Dining Method:</strong> " . htmlspecialchars($delivery) . "</p>";
echo "<h3>Order JSON:</h3>";
echo "<pre>" . htmlspecialchars($orderJson) . "</pre>";
?>
</main>

<footer>
  <p>&copy; 2025 Kippy's Palace. All rights reserved.</p>
  <p>Created by: Ella Wilkinson</p>
</footer>

</body>
</html>