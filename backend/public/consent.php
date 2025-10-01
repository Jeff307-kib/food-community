<?php
include_once '../config/headers.php';
include_once '../controllers/userController.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['consent'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Consent not provided']);
    exit;
}

$consent = filter_var($data['consent'], FILTER_VALIDATE_BOOLEAN);

setcookie(
    'ff_cookie_consent',
    $consent ? 'true' : 'false',
    time() + (365 * 24 * 60 * 60),
    '/',
    '',
    true,
    true
);

echo json_encode(['success' => true, 'consent' => $consent]);