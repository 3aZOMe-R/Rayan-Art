<?php
require_once __DIR__ . "/../config/database.php";

requireRole(["admin"]);

$pdo = getDB();

$studentsStmt = $pdo->query("SELECT Student_ID as id, Full_Name as name, Email as email, Phone as phone, 'student' as role FROM Students ORDER BY Student_ID DESC");
$teachersStmt = $pdo->query("SELECT Instructor_ID as id, Full_Name as name, Email as email, Specialization as specialization, Phone as phone, 'teacher' as role FROM Instructors ORDER BY Instructor_ID DESC");
$coursesCount = (int) $pdo->query("SELECT COUNT(*) FROM Courses")->fetchColumn();
$bookingsCount = (int) $pdo->query("SELECT COUNT(*) FROM Bookings")->fetchColumn();
$messagesCount = (int) $pdo->query("SELECT COUNT(*) FROM Messages")->fetchColumn();

$students = $studentsStmt->fetchAll();
$teachers = $teachersStmt->fetchAll();

echo json_encode([
    "totals" => [
        "students" => count($students),
        "teachers" => count($teachers),
        "courses"  => $coursesCount,
        "bookings" => $bookingsCount,
        "messages" => $messagesCount
    ],
    "students" => $students,
    "teachers" => $teachers
]);
