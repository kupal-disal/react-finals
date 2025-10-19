<?php
header("Content-Type: application/json");
require_once "../db.php";

$action = $_GET['action'] ?? '';
$user_id = $_GET['user_id'] ?? null;

switch ($action) {
  case 'get':
    $stmt = $pdo->prepare("SELECT c.id, c.book_id, c.quantity, b.title, b.author, b.price, b.stock, b.image
                           FROM cart c 
                           JOIN books b ON c.book_id = b.id
                           WHERE c.user_id = ?");
    $stmt->execute([$user_id]);
    $cart = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(["success" => true, "data" => $cart]);
    break;

  case 'add':
    $data = json_decode(file_get_contents("php://input"), true);
    $book_id = $data['book_id'];
    $quantity = $data['quantity'];

    // Check if already in cart
    $check = $pdo->prepare("SELECT * FROM cart WHERE user_id = ? AND book_id = ?");
    $check->execute([$user_id, $book_id]);
    if ($check->rowCount() > 0) {
      $pdo->prepare("UPDATE cart SET quantity = ? WHERE user_id = ? AND book_id = ?")
          ->execute([$quantity, $user_id, $book_id]);
    } else {
      $pdo->prepare("INSERT INTO cart (user_id, book_id, quantity) VALUES (?, ?, ?)")
          ->execute([$user_id, $book_id, $quantity]);
    }

    echo json_encode(["success" => true]);
    break;

  case 'remove':
    $data = json_decode(file_get_contents("php://input"), true);
    $book_id = $data['book_id'];
    $pdo->prepare("DELETE FROM cart WHERE user_id = ? AND book_id = ?")->execute([$user_id, $book_id]);
    echo json_encode(["success" => true]);
    break;

  default:
    echo json_encode(["success" => false, "error" => "Invalid action"]);
}
?>
