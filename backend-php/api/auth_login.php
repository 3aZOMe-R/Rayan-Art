<?php
require_once __DIR__ . "/../config/database.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit;
}

$input = getJsonInput();
$email = strtolower(trim((string) ($input["email"] ?? "")));
$password = (string) ($input["password"] ?? "");
$requestedRole = isset($input["role"]) && trim((string) $input["role"]) !== ""
    ? normalizeRole((string) $input["role"])
    : null;

if (!isValidEmail($email) || $password === "") {
    http_response_code(400);
    echo json_encode(["error" => "Email and password are required."]);
    exit;
}

$pdo = getDB();

// Check admins table first
$stmt = $pdo->prepare("SELECT Admin_ID as id, Username as name, Email as email, Password as password, 'admin' as role FROM Admins WHERE Email = ? LIMIT 1");
$stmt->execute([$email]);
$user = $stmt->fetch();

// If not admin, check instructors (exposed to frontend as 'teacher')
if (!$user) {
    $stmt = $pdo->prepare("SELECT Instructor_ID as id, Full_Name as name, Email as email, Password as password, 'teacher' as role FROM Instructors WHERE Email = ? LIMIT 1");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
}

// If not instructor, check students
if (!$user) {
    $stmt = $pdo->prepare("SELECT Student_ID as id, Full_Name as name, Email as email, Password as password, 'student' as role FROM Students WHERE Email = ? LIMIT 1");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
}

if (!$user || !password_verify($password, (string) $user["password"])) {
    http_response_code(401);
    echo json_encode(["error" => "Invalid email or password."]);
    exit;
}

$role = normalizeRole((string) $user["role"]);
if ($requestedRole !== null && $role !== $requestedRole) {
    http_response_code(403);
    echo json_encode(["error" => "This account does not belong to the selected role."]);
    exit;
}

startAppSession();
if (PHP_SAPI !== "cli") {
    session_regenerate_id(true);
}

$sessionUser = [
    "id"    => (int) $user["id"],
    "name"  => $user["name"],
    "email" => $user["email"],
    "role"  => $role,
];
$_SESSION["user"] = $sessionUser;

echo json_encode(["user" => $sessionUser]);
