<?php
header("Content-Type: application/json");
require_once "../db.php";

$data = json_decode(file_get_contents("php://input"), true);
$user_id = $data['user_id'];

$stmt = $pdo->prepare("SELECT c.book_id, c.quantity, b.price FROM cart c JOIN books b ON c.book_id = b.id WHERE c.user_id = ?");
$stmt->execute([$user_id]);
$cartItems = $stmt->fetchAll(PDO::FETCH_ASSOC);

if (empty($cartItems)) {
  echo json_encode(["success" => false, "message" => "Cart is empty"]);
  exit;
}

$total = 0;
foreach ($cartItems as $item) {
  $total += $item['price'] * $item['quantity'];
}

$pdo->beginTransaction();
try {
  $pdo->prepare("INSERT INTO orders (user_id, total) VALUES (?, ?)")->execute([$user_id, $total]);
  $order_id = $pdo->lastInsertId();

  $insertItem = $pdo->prepare("INSERT INTO order_items (order_id, book_id, quantity, price) VALUES (?, ?, ?, ?)");
  foreach ($cartItems as $item) {
    $insertItem->execute([$order_id, $item['book_id'], $item['quantity'], $item['price']]);
  }

  $pdo->prepare("DELETE FROM cart WHERE user_id = ?")->execute([$user_id]);

  $pdo->commit();
  echo json_encode(["success" => true, "message" => "Checkout successful"]);
} catch (Exception $e) {
  $pdo->rollBack();
  echo json_encode(["success" => false, "error" => $e->getMessage()]);
}
?>
