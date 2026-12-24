<?php
require_once __DIR__ . "/../config/database.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit;
}

$input = getJsonInput();
$name = trim((string) ($input["Full_Name"] ?? $input["name"] ?? ""));
$email = strtolower(trim((string) ($input["Email"] ?? $input["email"] ?? "")));
$password = (string) ($input["Password"] ?? $input["password"] ?? "");
$phone = trim((string) ($input["Phone"] ?? $input["phone"] ?? ""));
$specialization = trim((string) ($input["Specialization"] ?? $input["specialization"] ?? ""));
$requestedRoleRaw = strtolower(trim((string) ($input["role"] ?? "student")));

if ($requestedRoleRaw === "admin") {
    http_response_code(403);
    echo json_encode(["error" => "Admin accounts cannot be registered via this endpoint."]);
    exit;
}

$role = normalizeRole($requestedRoleRaw);

if ($name === "" || !isValidEmail($email) || strlen($password) < 8) {
    http_response_code(400);
    echo json_encode(["error" => "Please provide a valid name, email, and password (at least 8 characters)."]);
    exit;
}

// Only an authenticated admin can create instructor/teacher accounts
$adminId = 1;
if ($role === "teacher") {
    $adminUser = requireRole(["admin"]);
    $adminId = (int) $adminUser["id"];
}

$pdo = getDB();

// Ensure email is unique across Admins, Instructors, and Students
foreach (["Admins", "Instructors", "Students"] as $table) {
    $check = $pdo->prepare("SELECT 1 FROM {$table} WHERE Email = ? LIMIT 1");
    $check->execute([$email]);
    if ($check->fetch()) {
        http_response_code(409);
        echo json_encode(["error" => "Email is already registered."]);
        exit;
    }
}

$hash = password_hash($password, PASSWORD_DEFAULT);

if ($role === "teacher") {
    $stmt = $pdo->prepare("INSERT INTO Instructors (Admin_ID, Full_Name, Specialization, Email, Password, Phone) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$adminId, $name, $specialization !== "" ? $specialization : null, $email, $hash, $phone !== "" ? $phone : null]);
} else {
    $stmt = $pdo->prepare("INSERT INTO Students (Full_Name, Email, Password, Phone) VALUES (?, ?, ?, ?)");
    $stmt->execute([$name, $email, $hash, $phone !== "" ? $phone : null]);
}

http_response_code(201);
echo json_encode([
    "user" => [
        "id"             => (int) $pdo->lastInsertId(),
        "name"           => $name,
        "email"          => $email,
        "role"           => $role,
        "specialization" => $role === "teacher" ? $specialization : null,
        "phone"          => $phone !== "" ? $phone : null,
    ]
]);
