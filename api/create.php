<?php

require_once __DIR__ . '/config/headers.php';
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/models/Item.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['message' => 'Method not allowed']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['name']) || !isset($data['price'])) {
    http_response_code(400);
    echo json_encode(['message' => 'Name and price are required']);
    exit;
}

$db = (new Database())->getConnection();
$item = new Item($db);

$item->name = $data['name'];
$item->description = $data['description'] ?? '';
$item->price = $data['price'];

if ($item->create()) {
    http_response_code(201);
    echo json_encode(['message' => 'Item created successfully', 'id' => $item->id]);
} else {
    http_response_code(500);
    echo json_encode(['message' => 'Failed to create item']);
}
