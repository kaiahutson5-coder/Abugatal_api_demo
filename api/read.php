<?php

require_once __DIR__ . '/config/headers.php';
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/models/Item.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['message' => 'Method not allowed']);
    exit;
}

$db = (new Database())->getConnection();
$item = new Item($db);

if (isset($_GET['id'])) {
    $item->id = (int) $_GET['id'];
    $result = $item->readOne();

    if ($result) {
        echo json_encode(['data' => $result]);
    } else {
        http_response_code(404);
        echo json_encode(['message' => 'Item not found']);
    }
} else {
    $items = $item->readAll();
    echo json_encode(['data' => $items]);
}
