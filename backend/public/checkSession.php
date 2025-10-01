<?php
include_once '../config/headers.php';
include_once '../controllers/userController.php';

$user = new userController();
$user->checkSession();