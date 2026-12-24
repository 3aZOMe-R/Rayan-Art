<?php
require_once __DIR__ . "/../config/database.php";

if ($_SERVER["REQUEST_METHOD"] !== "PATCH" && $_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit;
}

requireRole(["admin"]);

$input = getJsonInput();
$id = (int) ($input["id"] ?? ($_GET["id"] ?? 0));
$status = trim((string) ($input["status"] ?? ""));
$allowed = ["Pending Review", "Confirmed", "Cancelled"];

if ($id <= 0 || !in_array($status, $allowed, true)) {
    http_response_code(400);
    echo json_encode(["error" => "Valid booking id and status (Pending Review, Confirmed, Cancelled) are required."]);
    exit;
}

$pdo = getDB();
$check = $pdo->prepare("SELECT Booking_ID FROM Bookings WHERE Booking_ID = ?");
$check->execute([$id]);

if (!$check->fetch()) {
    http_response_code(404);
    echo json_encode(["error" => "Booking not found."]);
    exit;
}

$paymentStatusMap = [
    "Confirmed"      => "Verified",
    "Cancelled"      => "Rejected",
    "Pending Review" => "Pending Review",
];

$pdo->beginTransaction();
try {
    $stmt = $pdo->prepare("UPDATE Bookings SET Booking_Status = ? WHERE Booking_ID = ?");
    $stmt->execute([$status, $id]);

    $pStmt = $pdo->prepare("UPDATE Payments SET Payment_Status = ? WHERE Booking_ID = ?");
    $pStmt->execute([$paymentStatusMap[$status], $id]);

    $pdo->commit();
} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    error_log("ArtClass status update error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["error" => "Could not update booking status."]);
    exit;
}

$fetch = $pdo->prepare("SELECT b.Booking_ID as id, b.Student_ID, b.Course_ID, b.Full_Name as name, b.Email as email, b.Phone as phone, b.Booking_Date as booking_date, b.Booking_Status as status, p.Payment_ID as payment_id, p.Amount as amount, p.Payment_Method as payment_method, p.Payment_Proof as payment_proof, p.Payment_Date as payment_date, p.Payment_Status as payment_status, c.Title_EN as course, i.Full_Name as teacher FROM Bookings b LEFT JOIN Courses c ON b.Course_ID = c.Course_ID LEFT JOIN Instructors i ON c.Instructor_ID = i.Instructor_ID LEFT JOIN Payments p ON b.Booking_ID = p.Booking_ID WHERE b.Booking_ID = ?");
$fetch->execute([$id]);
echo json_encode(["booking" => $fetch->fetch()]);
