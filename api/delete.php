<?php

require_once __DIR__ . '/config/headers.php';
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/models/Item.php';

if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    http_response_code(405);
    echo json_encode(['message' => 'Method not allowed']);
    exit;
}

$id = $_GET['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['message' => 'Item ID is required']);
    exit;
}

$db = (new Database())->getConnection();
$item = new Item($db);

$item->id = (int) $id;

if (!$item->readOne()) {
    http_response_code(404);
    echo json_encode(['message' => 'Item not found']);
    exit;
}

if ($item->delete()) {
    echo json_encode(['message' => 'Item deleted successfully']);
} else {
    http_response_code(500);
    echo json_encode(['message' => 'Failed to delete item']);
}
