<?php
require_once __DIR__ . "/../config/database.php";

$pdo = getDB();

if ($_SERVER["REQUEST_METHOD"] === "GET") {
    requireRole(["admin"]);
    $stmt = $pdo->query("SELECT Message_ID as id, Sender_Name as name, Message_Text as message, Sent_At as date FROM Messages ORDER BY Message_ID DESC");
    echo json_encode(["messages" => $stmt->fetchAll()]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $input = getJsonInput();
    $senderName = trim((string) ($input["Sender_Name"] ?? $input["name"] ?? ""));
    $messageText = trim((string) ($input["Message_Text"] ?? $input["message"] ?? ""));

    if ($senderName === "" || $messageText === "") {
        http_response_code(400);
        echo json_encode(["error" => "Sender name and message are required."]);
        exit;
    }

    $stmt = $pdo->prepare("INSERT INTO Messages (Sender_Name, Message_Text) VALUES (?, ?)");
    $stmt->execute([$senderName, $messageText]);

    $id = (int) $pdo->lastInsertId();
    $fetch = $pdo->prepare("SELECT Message_ID as id, Sender_Name as name, Message_Text as message, Sent_At as date FROM Messages WHERE Message_ID = ?");
    $fetch->execute([$id]);

    http_response_code(201);
    echo json_encode([
        "message" => $fetch->fetch()
    ]);
    exit;
}

http_response_code(405);
echo json_encode(["error" => "Method not allowed"]);
