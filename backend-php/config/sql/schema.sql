CREATE DATABASE IF NOT EXISTS artclass_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE artclass_db;

CREATE TABLE IF NOT EXISTS Admins (
    Admin_ID INT PRIMARY KEY AUTO_INCREMENT,
    Username VARCHAR(100) NOT NULL,
    Password VARCHAR(255) NOT NULL,
    Email VARCHAR(150) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS Instructors (
    Instructor_ID INT PRIMARY KEY AUTO_INCREMENT,
    Admin_ID INT NOT NULL,
    Full_Name VARCHAR(150) NOT NULL,
    Specialization VARCHAR(100),
    Email VARCHAR(150) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL,
    Phone VARCHAR(20),
    FOREIGN KEY (Admin_ID) REFERENCES Admins(Admin_ID)
);

CREATE TABLE IF NOT EXISTS Students (
    Student_ID INT PRIMARY KEY AUTO_INCREMENT,
    Full_Name VARCHAR(150) NOT NULL,
    Email VARCHAR(150) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL,
    Phone VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS Courses (
    Course_ID INT PRIMARY KEY AUTO_INCREMENT,
    Admin_ID INT NOT NULL,
    Instructor_ID INT NULL,
    Title_AR VARCHAR(150) NOT NULL,
    Title_EN VARCHAR(150) NOT NULL,
    Description TEXT,
    Price DECIMAL(10,2) NOT NULL,
    Duration_Weeks INT,
    Learning_Outcomes TEXT,
    Course_Content TEXT,
    Image_URL VARCHAR(255),
    Category VARCHAR(100),
    Level VARCHAR(100),
    FOREIGN KEY (Admin_ID) REFERENCES Admins(Admin_ID),
    FOREIGN KEY (Instructor_ID) REFERENCES Instructors(Instructor_ID)
);

CREATE TABLE IF NOT EXISTS Bookings (
    Booking_ID INT PRIMARY KEY AUTO_INCREMENT,
    Student_ID INT NOT NULL,
    Course_ID INT NOT NULL,
    Full_Name VARCHAR(150) NOT NULL,
    Phone VARCHAR(20) NOT NULL,
    Email VARCHAR(150) NOT NULL,
    Booking_Date DATE NOT NULL,
    Booking_Status VARCHAR(50) NOT NULL DEFAULT 'Pending Review',
    FOREIGN KEY (Student_ID) REFERENCES Students(Student_ID),
    FOREIGN KEY (Course_ID) REFERENCES Courses(Course_ID)
);

CREATE TABLE IF NOT EXISTS Payments (
    Payment_ID INT PRIMARY KEY AUTO_INCREMENT,
    Booking_ID INT NOT NULL UNIQUE,
    Amount DECIMAL(10,2) NOT NULL,
    Payment_Method VARCHAR(50) NOT NULL,
    Payment_Proof VARCHAR(255) NULL,
    Payment_Date DATE,
    Payment_Status VARCHAR(50) NOT NULL DEFAULT 'Pending Review',
    FOREIGN KEY (Booking_ID) REFERENCES Bookings(Booking_ID) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Messages (
    Message_ID INT PRIMARY KEY AUTO_INCREMENT,
    Sender_Name VARCHAR(150) NOT NULL,
    Message_Text TEXT NOT NULL,
    Sent_At DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Seed admin (password: Admin123)
INSERT IGNORE INTO Admins (Username, Password, Email)
VALUES ('ArtClass Admin', '$2y$10$h.Jo6jAnus.LixQwdI4QtOlNOq7ykGUaJ6Xoyg1.Tfelxzz69wg0S', 'admin@artclass.com');

-- Seed courses
INSERT IGNORE INTO Courses (Course_ID, Admin_ID, Instructor_ID, Title_AR, Title_EN, Description, Price, Duration_Weeks, Learning_Outcomes, Course_Content, Image_URL, Category, Level) VALUES
(1, 1, NULL, 'الرسم بالقلم الرصاص', 'Pencil Drawing', 'Learn sketching and pencil shading techniques step by step.', 900.00, 4, 'Basic drawing techniques|Light and shadow|Pencil shading|Drawing realistic objects', 'Introduction to pencil drawing|Lines and shapes|Light and shadow|Final drawing project', 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500', 'Pencil', 'Beginner'),
(2, 1, NULL, 'الألوان المائية', 'Watercolor', 'Discover the beauty of watercolor painting and learn different techniques.', 1000.00, 4, 'Watercolor basics|Color mixing|Brush techniques|Watercolor effects', 'Introduction to watercolor|Colors and materials|Water and brush control|Final watercolor project', 'https://i.etsystatic.com/44867985/r/il/cc3ac3/6783597162/il_fullxfull.6783597162_lxtq.jpg', 'Watercolor', 'Beginner'),
(3, 1, NULL, 'الرسم الزيتي', 'Oil Painting', 'Learn traditional oil painting techniques and create beautiful artwork.', 1400.00, 6, 'Oil painting basics|Color mixing|Brush techniques|Painting textures', 'Introduction to oil painting|Materials and colors|Layers and brush techniques|Final oil painting project', 'https://rangfira.com/images/originals/original-5.jpg', 'Oil', 'Intermediate'),
(4, 1, NULL, 'الأكريليك', 'Acrylic Painting', 'Create colorful paintings using acrylic colors and learn painting techniques.', 1100.00, 5, 'Acrylic painting basics|Color mixing|Brush techniques|Creating colorful artwork', 'Introduction to acrylic painting|Materials and colors|Painting techniques|Final acrylic artwork', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500', 'Acrylic', 'Beginner'),
(5, 1, NULL, 'رسم الأنمي', 'Anime Drawing', 'Learn how to draw anime characters and develop your character design skills.', 1000.00, 5, 'Anime face proportions|Drawing eyes and expressions|Hair and hairstyles|Character design', 'Introduction to anime drawing|Face and eyes|Expressions and hairstyles|Final character project', 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500', 'Anime', 'Beginner'),
(6, 1, NULL, 'الفن الرقمي', 'Digital Art', 'Explore digital art and learn how to create artwork using digital tools.', 1200.00, 5, 'Digital drawing basics|Using digital brushes|Colors and layers|Creating digital artwork', 'Introduction to digital art|Digital tools|Drawing and coloring|Final digital artwork', 'https://images.unsplash.com/photo-1561736778-92e52a7769ef?w=500', 'Digital', 'Beginner');
