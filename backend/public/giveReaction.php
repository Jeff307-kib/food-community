<?php
include_once('../config/headers.php');
include_once('../controllers/cookbookController.php');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $recipe = new cookbookController();
    $recipe->giveReaction();
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method Not Allowed!']);
}
