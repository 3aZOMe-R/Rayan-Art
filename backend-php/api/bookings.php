<?php
require_once __DIR__ . "/../config/database.php";

$pdo = getDB();

$bookingSelect = "SELECT
        b.Booking_ID as id,
        b.Student_ID,
        b.Course_ID,
        b.Full_Name as name,
        b.Email as email,
        b.Phone as phone,
        b.Booking_Date as booking_date,
        b.Booking_Status as status,
        p.Payment_ID as payment_id,
        p.Amount as amount,
        p.Payment_Method as payment_method,
        p.Payment_Proof as payment_proof,
        p.Payment_Date as payment_date,
        p.Payment_Status as payment_status,
        c.Title_EN as course,
        c.Title_AR as course_ar,
        c.Category as category,
        i.Full_Name as teacher
    FROM Bookings b
    LEFT JOIN Courses c ON b.Course_ID = c.Course_ID
    LEFT JOIN Instructors i ON c.Instructor_ID = i.Instructor_ID
    LEFT JOIN Payments p ON b.Booking_ID = p.Booking_ID";

function savePaymentProofFromDataUrl(string $dataUrl): ?string {
    if (!preg_match('/^data:(image\/(?:jpeg|jpg|png|webp|gif));base64,(.+)$/i', $dataUrl, $matches)) {
        return null;
    }

    $mime = strtolower($matches[1]);
    $extMap = [
        "image/jpeg" => "jpg",
        "image/jpg"  => "jpg",
        "image/png"  => "png",
        "image/webp" => "webp",
        "image/gif"  => "gif",
    ];
    $ext = $extMap[$mime] ?? null;
    if ($ext === null) {
        return null;
    }

    $binary = base64_decode($matches[2], true);
    if ($binary === false || strlen($binary) === 0 || strlen($binary) > 1024 * 1024) {
        return null;
    }

    // Verify image header bytes
    if (@getimagesizefromstring($binary) === false) {
        return null;
    }

    $uploadDir = __DIR__ . "/../uploads/receipts";
    if (!is_dir($uploadDir) && !@mkdir($uploadDir, 0755, true) && !is_dir($uploadDir)) {
        return null;
    }

    $filename = "receipt_" . date("Ymd_His") . "_" . bin2hex(random_bytes(6)) . "." . $ext;
    $fullPath = $uploadDir . "/" . $filename;
    if (file_put_contents($fullPath, $binary) === false) {
        return null;
    }

    return "backend-php/uploads/receipts/" . $filename;
}

if ($_SERVER["REQUEST_METHOD"] === "GET") {
    $authUser = requireAuth();
    $role = normalizeRole((string) $authUser["role"]);

    if ($role === "admin") {
        $emailFilter = strtolower(trim((string) ($_GET["email"] ?? "")));
        if ($emailFilter !== "") {
            $stmt = $pdo->prepare($bookingSelect . " WHERE LOWER(b.Email) = ? ORDER BY b.Booking_ID DESC");
            $stmt->execute([$emailFilter]);
        } else {
            $stmt = $pdo->query($bookingSelect . " ORDER BY b.Booking_ID DESC");
        }
    } elseif ($role === "teacher") {
        $stmt = $pdo->prepare($bookingSelect . " WHERE c.Instructor_ID = ? ORDER BY b.Booking_ID DESC");
        $stmt->execute([(int) $authUser["id"]]);
    } else {
        $stmt = $pdo->prepare($bookingSelect . " WHERE b.Student_ID = ? ORDER BY b.Booking_ID DESC");
        $stmt->execute([(int) $authUser["id"]]);
    }

    echo json_encode(["bookings" => $stmt->fetchAll()]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $authUser = requireRole(["student", "admin"]);
    $input = getJsonInput();

    $fullName = trim((string) ($input["Full_Name"] ?? $input["name"] ?? $authUser["name"] ?? ""));
    $email = strtolower(trim((string) ($input["Email"] ?? $input["email"] ?? $authUser["email"] ?? "")));
    $phone = trim((string) ($input["Phone"] ?? $input["phone"] ?? ""));
    $bookingDate = trim((string) ($input["Booking_Date"] ?? $input["bookingDate"] ?? date("Y-m-d")));
    $paymentDate = trim((string) ($input["Payment_Date"] ?? $input["paymentDate"] ?? $bookingDate));
    $paymentMethod = trim((string) ($input["Payment_Method"] ?? $input["paymentMethod"] ?? $input["payment_method"] ?? "Cash"));

    $allowedMethods = ["Cash", "Bank Transfer", "Electronic Wallet"];
    if (!in_array($paymentMethod, $allowedMethods, true)) {
        http_response_code(400);
        echo json_encode(["error" => "Invalid payment method."]);
        exit;
    }

    if ($fullName === "" || $phone === "" || !isValidEmail($email)) {
        http_response_code(400);
        echo json_encode(["error" => "Full name, phone number, and valid email are required."]);
        exit;
    }

    // Resolve Student_ID (always enforce logged-in student's ID)
    $studentId = 0;
    if (normalizeRole((string) $authUser["role"]) === "student") {
        $studentId = (int) $authUser["id"];
    } else {
        $studentId = (int) ($input["Student_ID"] ?? $input["studentId"] ?? 0);
        if ($studentId <= 0) {
            $sStmt = $pdo->prepare("SELECT Student_ID FROM Students WHERE Email = ? LIMIT 1");
            $sStmt->execute([$email]);
            $studentId = (int) ($sStmt->fetchColumn() ?: 0);
        }
    }

    if ($studentId <= 0) {
        http_response_code(400);
        echo json_encode(["error" => "A valid student account is required to create a booking."]);
        exit;
    }

    // Resolve Course_ID by numeric ID or course title/category fallback
    $courseId = (int) ($input["Course_ID"] ?? $input["courseId"] ?? 0);
    $courseRow = null;
    if ($courseId > 0) {
        $cStmt = $pdo->prepare("SELECT Course_ID, Title_EN, Price FROM Courses WHERE Course_ID = ? LIMIT 1");
        $cStmt->execute([$courseId]);
        $courseRow = $cStmt->fetch() ?: null;
    }
    if (!$courseRow) {
        $courseNameLookup = trim((string) ($input["course"] ?? $input["courseName"] ?? $input["Title_EN"] ?? ""));
        if ($courseNameLookup !== "") {
            $cStmt = $pdo->prepare("SELECT Course_ID, Title_EN, Price FROM Courses WHERE LOWER(Title_EN) = LOWER(?) OR Title_AR = ? OR LOWER(Category) = LOWER(?) LIMIT 1");
            $cStmt->execute([$courseNameLookup, $courseNameLookup, $courseNameLookup]);
            $courseRow = $cStmt->fetch() ?: null;
        }
    }

    if (!$courseRow) {
        http_response_code(400);
        echo json_encode(["error" => "Selected course was not found."]);
        exit;
    }

    $courseId = (int) $courseRow["Course_ID"];
    $amount = (float) $courseRow["Price"];

    // Handle payment receipt upload for non-cash methods
    $paymentProofPath = null;
    $rawProof = (string) ($input["Payment_Proof"] ?? $input["paymentProof"] ?? $input["payment_proof"] ?? "");
    if ($paymentMethod !== "Cash") {
        if ($rawProof === "" || strpos($rawProof, "data:") !== 0) {
            http_response_code(400);
            echo json_encode(["error" => "Please upload a valid payment receipt image (max 1 MB)."]);
            exit;
        }
        $paymentProofPath = savePaymentProofFromDataUrl($rawProof);
        if ($paymentProofPath === null) {
            http_response_code(400);
            echo json_encode(["error" => "Invalid receipt image. Upload JPG, PNG, WEBP, or GIF under 1 MB."]);
            exit;
        }
    }

    $bookingStatus = "Pending Review";
    $paymentStatus = $paymentMethod === "Cash" ? "Pay on Arrival" : "Pending Review";

    $pdo->beginTransaction();
    try {
        $stmt = $pdo->prepare(
            "INSERT INTO Bookings (Student_ID, Course_ID, Full_Name, Phone, Email, Booking_Date, Booking_Status)
             VALUES (?, ?, ?, ?, ?, ?, ?)"
        );
        $stmt->execute([
            $studentId,
            $courseId,
            $fullName,
            $phone,
            $email,
            $bookingDate,
            $bookingStatus
        ]);

        $id = (int) $pdo->lastInsertId();

        $pStmt = $pdo->prepare(
            "INSERT INTO Payments (Booking_ID, Amount, Payment_Method, Payment_Proof, Payment_Date, Payment_Status)
             VALUES (?, ?, ?, ?, ?, ?)"
        );
        $pStmt->execute([
            $id,
            $amount,
            $paymentMethod,
            $paymentProofPath,
            $paymentDate !== "" ? $paymentDate : null,
            $paymentStatus
        ]);

        $pdo->commit();
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        if ($paymentProofPath !== null) {
            @unlink(__DIR__ . "/../../" . $paymentProofPath);
        }
        error_log("ArtClass booking insert error: " . $e->getMessage());
        http_response_code(500);
        echo json_encode(["error" => "Could not create booking."]);
        exit;
    }

    $fetch = $pdo->prepare($bookingSelect . " WHERE b.Booking_ID = ?");
    $fetch->execute([$id]);

    http_response_code(201);
    echo json_encode(["booking" => $fetch->fetch()]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "DELETE") {
    $authUser = requireRole(["student", "admin"]);
    $input = getJsonInput();
    $id = (int) ($_GET["id"] ?? ($input["id"] ?? 0));

    if ($id <= 0) {
        http_response_code(400);
        echo json_encode(["error" => "Valid booking id is required."]);
        exit;
    }

    $check = $pdo->prepare("SELECT b.Booking_ID, b.Student_ID, p.Payment_Proof FROM Bookings b LEFT JOIN Payments p ON b.Booking_ID = p.Booking_ID WHERE b.Booking_ID = ? LIMIT 1");
    $check->execute([$id]);
    $existing = $check->fetch();

    if (!$existing) {
        http_response_code(404);
        echo json_encode(["error" => "Booking not found."]);
        exit;
    }

    if (normalizeRole((string) $authUser["role"]) === "student" && (int) $existing["Student_ID"] !== (int) $authUser["id"]) {
        http_response_code(403);
        echo json_encode(["error" => "You can only delete your own bookings."]);
        exit;
    }

    $pdo->beginTransaction();
    try {
        $pDel = $pdo->prepare("DELETE FROM Payments WHERE Booking_ID = ?");
        $pDel->execute([$id]);

        $stmt = $pdo->prepare("DELETE FROM Bookings WHERE Booking_ID = ?");
        $stmt->execute([$id]);
        $pdo->commit();
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        error_log("ArtClass booking delete error: " . $e->getMessage());
        http_response_code(500);
        echo json_encode(["error" => "Could not delete booking."]);
        exit;
    }

    if (!empty($existing["Payment_Proof"]) && strpos((string) $existing["Payment_Proof"], "backend-php/uploads/receipts/") === 0) {
        @unlink(__DIR__ . "/../../" . $existing["Payment_Proof"]);
    }

    echo json_encode(["deleted" => true, "id" => $id]);
    exit;
}

http_response_code(405);
echo json_encode(["error" => "Method not allowed"]);
