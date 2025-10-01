<?php
include_once('../config/headers.php');

$ingredients = [
    [
        'name' => 'onion',
        'quantity' => 1,
    ],
    [
        'name' => 'garlic',
        'quantity' => 2,
    ],
];
$ingredients_json = json_encode($ingredients);

echo $ingredients_json;