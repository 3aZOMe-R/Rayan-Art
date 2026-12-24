<?php
require_once __DIR__ . "/../config/database.php";

$user = requireAuth();
echo json_encode(["user" => $user]);
