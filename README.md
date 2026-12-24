# ArtClass Booking System

ArtClass is a comprehensive web-based booking and course management platform designed for art schools. It features a multi-role system for Students, Teachers, and Admins, supporting a full workflow from course discovery to payment and booking management.

## 🚀 Features

- **Multi-Role Access Control**: Separate dashboards and functionalities for Students, Teachers, and Admins.
- **Course Catalog**: Detailed course listings with descriptions, pricing, and learning outcomes.
- **Booking System**: Multi-step booking process with course selection and confirmation.
- **Payment Management**: Supports payment proof uploads (receipts) and admin review.
- **Multi-Language Support**: Full Arabic and English support with RTL/LTR layout handling.
- **Admin Dashboard**: Comprehensive statistics and management tools for bookings, courses, and messages.
- **Responsive Design**: Modern UI that works across desktop and mobile devices.

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: PHP 8.x
- **Database**: MySQL / MariaDB
- **Authentication**: Session-based with secure password hashing.

## 📋 Prerequisites

- PHP 7.4 or higher
- MySQL 5.7 or higher
- A web server (Apache/Nginx) or PHP's built-in server for development.

## ⚙️ Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/artclass.git
   cd artclass
   ```

2. **Database Setup**:
   - Create a database named `artclass_db`.
   - Import the schema from `backend-php/config/sql/schema.sql`.

3. **Configuration**:
   - Update database credentials in `backend-php/config/database.php` or set environment variables (`DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS`).

4. **Permissions**:
   - Ensure `backend-php/uploads/receipts/` is writable by the web server.

## 📁 Project Structure

- `backend-php/api/`: RESTful API endpoints.
- `backend-php/config/`: Database and application configuration.
- `backend-php/uploads/`: Storage for payment receipts.
- Root directory: Frontend HTML, CSS, and JS files.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
