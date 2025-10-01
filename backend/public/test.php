<?php
include_once '../../config/headers.php';

setcookie(
    'ff_cookie_consent',
    'true',
    time() + (365 * 24 * 60 * 60),
    '/',
    '',
    true,
    true
);

echo json_encode(['success' => true,]);