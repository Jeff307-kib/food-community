<?php

include_once('../config/headers.php');
include_once('../controllers/recipeController.php');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $recipe = new recipeController();
    $recipe->unSetFavorite();
} else {
    http_response_code(405);
    echo json_encode(['error' => "Method Not Allowed!"]);
}