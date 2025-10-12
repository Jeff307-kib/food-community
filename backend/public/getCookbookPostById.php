<?php
include_once '../config/headers.php';
include_once '../controllers/cookbookController.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $recipe = new cookbookController();
    $recipe->getCookbookPostByPost();
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method Not Allowed!']);
}