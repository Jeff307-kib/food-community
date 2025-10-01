<?php
include_once '../config/headers.php';
include_once '../controllers/userController.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $user = new userController();
    $user->editProfile();
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method Not Allowed!']);
}