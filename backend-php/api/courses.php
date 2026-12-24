<?php
require_once __DIR__ . "/../config/database.php";

$pdo = getDB();
$stmt = $pdo->query("
    SELECT
        c.Course_ID as id,
        c.Title_EN as name,
        c.Title_AR as ar,
        c.Description as description,
        c.Price as price,
        c.Duration_Weeks as duration_weeks,
        c.Learning_Outcomes as learning_outcomes,
        c.Course_Content as course_content,
        c.Image_URL as image_url,
        c.Category as category,
        c.Level as level,
        c.Instructor_ID as instructor_id,
        i.Full_Name as teacher
    FROM Courses c
    LEFT JOIN Instructors i ON c.Instructor_ID = i.Instructor_ID
    ORDER BY c.Course_ID ASC
");
echo json_encode(["courses" => $stmt->fetchAll()]);
