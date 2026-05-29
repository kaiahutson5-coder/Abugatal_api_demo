<?php

require_once __DIR__ . '/config/headers.php';
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/models/Item.php';

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    http_response_code(405);
    echo json_encode(['message' => 'Method not allowed']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['id'])) {
    http_response_code(400);
    echo json_encode(['message' => 'Item ID is required']);
    exit;
}

$db = (new Database())->getConnection();
$item = new Item($db);

$item->id = (int) $data['id'];

if (!$item->readOne()) {
    http_response_code(404);
    echo json_encode(['message' => 'Item not found']);
    exit;
}

$item->name = $data['name'] ?? '';
$item->description = $data['description'] ?? '';
$item->price = $data['price'] ?? 0;

if ($item->update()) {
    echo json_encode(['message' => 'Item updated successfully']);
} else {
    http_response_code(500);
    echo json_encode(['message' => 'Failed to update item']);
}
