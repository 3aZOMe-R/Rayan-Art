<?php
require_once __DIR__ . "/../config/database.php";
getDB();
echo json_encode(["ok" => true, "service" => "ArtClass PHP Backend API"]);