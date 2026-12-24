<?php
declare(strict_types=1);

$method = $_SERVER["REQUEST_METHOD"] ?? "";
$origin = $_SERVER["HTTP_ORIGIN"] ?? "";

if ($method !== "" && PHP_SAPI !== "cli") {
    header("Content-Type: application/json; charset=UTF-8");

    // Allow same-origin and localhost dev origins with credentials
    if ($origin !== "") {
        $parsed = parse_url($origin);
        $host = strtolower($parsed["host"] ?? "");
        $serverHost = strtolower(explode(":", $_SERVER["HTTP_HOST"] ?? "")[0]);
        if ($host === $serverHost || $host === "localhost" || $host === "127.0.0.1") {
            header("Access-Control-Allow-Origin: " . $origin);
            header("Access-Control-Allow-Credentials: true");
            header("Vary: Origin");
        }
    }

    header("Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");

    if ($method === "OPTIONS") {
        http_response_code(204);
        exit;
    }
}

function startAppSession(): void {
    if (session_status() === PHP_SESSION_ACTIVE || PHP_SAPI === "cli") {
        return;
    }
    $isHttps = !empty($_SERVER["HTTPS"]) && $_SERVER["HTTPS"] !== "off";
    session_set_cookie_params([
        "lifetime" => 0,
        "path"     => "/",
        "secure"   => $isHttps,
        "httponly" => true,
        "samesite" => "Lax",
    ]);
    session_start();
}

function normalizeRole(string $role): string {
    $r = strtolower(trim($role));
    if ($r === "instructor" || $r === "teacher") {
        return "teacher";
    }
    if ($r === "admin") {
        return "admin";
    }
    return "student";
}

function getAuthUser(): ?array {
    startAppSession();
    $user = $_SESSION["user"] ?? null;
    if (!is_array($user) || empty($user["id"]) || empty($user["role"])) {
        return null;
    }
    return $user;
}

function requireAuth(): array {
    $user = getAuthUser();
    if ($user === null) {
        http_response_code(401);
        echo json_encode(["error" => "Authentication required. Please log in."]);
        exit;
    }
    return $user;
}

function requireRole(array $allowedRoles): array {
    $user = requireAuth();
    $normalized = array_map("normalizeRole", $allowedRoles);
    if (!in_array(normalizeRole((string) $user["role"]), $normalized, true)) {
        http_response_code(403);
        echo json_encode(["error" => "You do not have permission to perform this action."]);
        exit;
    }
    return $user;
}

function getDB(): PDO {
    static $pdo = null;
    if ($pdo !== null) {
        return $pdo;
    }

    $host    = getenv("DB_HOST") ?: "127.0.0.1";
    $db      = getenv("DB_NAME") ?: "artclass_db";
    $user    = getenv("DB_USER") ?: "root";
    $pass    = getenv("DB_PASS") ?: "";
    $charset = "utf8mb4";

    $dsn = "mysql:host={$host};dbname={$db};charset={$charset}";
    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];

    try {
        $pdo = new PDO($dsn, $user, $pass, $options);
        return $pdo;
    } catch (PDOException $e) {
        error_log("ArtClass DB connection error: " . $e->getMessage());
        http_response_code(500);
        echo json_encode([
            "error" => "Database connection failed"
        ]);
        exit;
    }
}

function getJsonInput(): array {
    $raw = file_get_contents("php://input");
    if (!$raw) {
        return [];
    }
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function isValidEmail(string $email): bool {
    return (bool) filter_var($email, FILTER_VALIDATE_EMAIL);
}
