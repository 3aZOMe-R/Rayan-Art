// =======================================
// ArtClass - Admin Dashboard
// =======================================

"use strict";

const API_BASE = "backend-php/api";
const USERS_KEY = "artClassUsers";
const CURRENT_USER_KEY = "artClassCurrentUser";
const BOOKINGS_KEY = "myBookings";

const courseCatalog = [
    {
        name: "Pencil Drawing",
        ar: "الرسم بالقلم الرصاص",
        price: 900,
        icon: "✏️"
    },
    {
        name: "Watercolor",
        ar: "الرسم بالألوان المائية",
        price: 1000,
        icon: "🎨"
    },
    {
        name: "Oil Painting",
        ar: "الرسم بالألوان الزيتية",
        price: 1400,
        icon: "🖼️"
    },
    {
        name: "Acrylic Painting",
        ar: "الرسم بألوان الأكريليك",
        price: 1100,
        icon: "🖌️"
    },
    {
        name: "Anime Drawing",
        ar: "رسم الأنمي",
        price: 1000,
        icon: "✍️"
    },
    {
        name: "Digital Art",
        ar: "الفن الرقمي",
        price: 1200,
        icon: "💻"
    }
];

const languageBtn = document.getElementById("languageBtn");

let currentLanguage =
    localStorage.getItem("artClassLanguage") || "en";

const translations = {
    "Dashboard": "لوحة التحكم",
    "Students": "الطلاب",
    "Teachers": "المدرسون",
    "Courses": "الكورسات",
    "Bookings": "الحجوزات",
    "Messages": "الرسائل",
    "Reports": "التقارير",
    "View Bookings": "عرض الحجوزات",

    "WELCOME BACK": "مرحباً بعودتك",
    "Admin Dashboard": "لوحة تحكم المدير",
    "Manage your ArtClass platform from one place.": "تحكم في منصة ArtClass من مكان واحد.",

    "Total Students": "إجمالي الطلاب",
    "Total Teachers": "إجمالي المدرسين",
    "Total Courses": "إجمالي الكورسات",
    "Total Bookings": "إجمالي الحجوزات",

    "Students Management": "إدارة الطلاب",
    "Manage student accounts": "إدارة حسابات الطلاب",
    "Student": "الطالب",
    "Email": "البريد الإلكتروني",
    "Status": "الحالة",
    "Active": "نشط",

    "Teachers Management": "إدارة المدرسين",
    "Manage teaching staff": "إدارة فريق التدريس",
    "Teacher": "المدرس",

    "Courses Management": "إدارة الكورسات",
    "Available courses": "الكورسات المتاحة",

    "Bookings Management": "إدارة الحجوزات",
    "View and manage all student bookings": "عرض وإدارة جميع حجوزات الطلاب",
    "Course": "الكورس",
    "Date": "التاريخ",
    "Confirmed": "تم التأكيد",
    "Pending": "قيد الانتظار",
    "Cancelled": "ملغي",
    "Confirm": "تأكيد",
    "Cancel": "إلغاء",

    "Messages Management": "إدارة الرسائل",
    "Messages received from Contact Us": "الرسائل المستلمة من صفحة تواصل معنا",
    "Sender": "المرسل",
    "Subject": "الموضوع",
    "Message": "الرسالة",

    "Platform Overview": "نظرة عامة على المنصة",
    "General administration": "الإدارة العامة",

    "No students registered yet.": "لا يوجد طلاب مسجلون حتى الآن.",
    "No teachers registered yet.": "لا يوجد مدرسون مسجلون حتى الآن.",
    "No bookings yet.": "لا توجد حجوزات حتى الآن.",
    "No messages available.": "لا توجد رسائل متاحة.",

    "Not assigned": "غير محدد",
    "No email": "لا يوجد بريد إلكتروني",
    "Bookings:": "الحجوزات:",
    "Price:": "السعر:",
    "Payment": "الدفع",
    "View Receipt": "عرض الإيصال",
    "Logout": "تسجيل الخروج",
    "Add Teacher": "إضافة مدرس",
    "Cash": "نقدًا",
    "Bank Transfer": "تحويل بنكي",
    "Electronic Wallet": "محفظة إلكترونية",
    "Verified": "تم التحقق",
    "Rejected": "مرفوض",
    "Pay on Arrival": "الدفع عند الحضور",
    "Pending Review": "قيد المراجعة",
    "Welcome to ArtClass Administration. Here you can monitor students, teachers, courses, bookings and messages.": "مرحبًا بك في إدارة ArtClass. من هنا يمكنك متابعة الطلاب والمدرسين والكورسات والحجوزات والرسائل.",

    "© 2026 ArtClass. All Rights Reserved.": "© 2026 ArtClass. جميع الحقوق محفوظة."
};

const reverseTranslations = Object.fromEntries(
    Object.entries(translations).map(([en, ar]) => [ar, en])
);


// =======================================
// Read Local Storage
// =======================================

function readStorage(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value === null ? fallback : value;
    } catch (error) {
        console.error(`Invalid localStorage data for ${key}:`, error);
        return fallback;
    }
}

function getUsers() {
    const users = readStorage(USERS_KEY, []);
    return Array.isArray(users) ? users : [];
}

function getBookings() {
    const bookings = readStorage(BOOKINGS_KEY, []);
    return Array.isArray(bookings) ? bookings : [];
}


// =======================================
// Admin Session Check (PHP API)
// =======================================

let currentUser = readStorage(CURRENT_USER_KEY, null);

async function verifyAdminSession() {
    try {
        const res = await fetch(`${API_BASE}/auth_me.php`, { credentials: "same-origin" });
        if (!res.ok) {
            window.location.replace("login.html?next=admin-dashboard.html");
            return;
        }
        const data = await res.json();
        if (!data.user || data.user.role !== "admin") {
            window.location.replace("login.html");
            return;
        }
        currentUser = data.user;
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
        initializeDashboard();
    } catch (error) {
        console.error("Session verification failed:", error);
        window.location.replace("login.html");
    }
}

verifyAdminSession();


// =======================================
// Helper Functions
// =======================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function text(en, ar) {
    return currentLanguage === "ar" ? ar : en;
}

function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

function emptyRow(columns, message) {
    return `
        <tr>
            <td colspan="${columns}" class="empty-row">
                ${escapeHTML(message)}
            </td>
        </tr>
    `;
}

function formatDate(value) {
    if (!value) return "—";

    const cleanDate = String(value).slice(0, 10);
    const date = new Date(`${cleanDate}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
        return escapeHTML(value);
    }

    return date.toLocaleDateString(
        currentLanguage === "ar" ? "ar-EG" : "en-GB",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );
}


// =======================================
// Language System
// =======================================

function translatePage(language) {
    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT
    );

    const nodes = [];

    while (walker.nextNode()) {
        nodes.push(walker.currentNode);
    }

    nodes.forEach(node => {
        const original = node.nodeValue;
        const clean = original.trim();

        if (!clean) return;

        const translated = language === "ar"
            ? translations[clean]
            : reverseTranslations[clean];

        if (translated) {
            node.nodeValue = original.replace(clean, translated);
        }
    });

    document.documentElement.lang = language;

    document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

    if (languageBtn) {
        languageBtn.textContent =
            language === "ar" ? "🌐 EN | AR" : "🌐 AR | EN";
    }

    localStorage.setItem("artClassLanguage", language);
}

function setLanguage(language) {
    currentLanguage = language;

    translatePage(language);

    renderDashboard();

    const welcome = document.getElementById("welcomeText");

    if (welcome) {
        welcome.textContent = currentLanguage === "ar"
            ? `مرحباً بعودتك، ${currentUser.name || "ArtClass Admin"}`
            : `WELCOME BACK, ${currentUser.name || "ArtClass Admin"}`;
    }

    updateDynamicAdminLanguage();
}

function updateDynamicAdminLanguage() {
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.textContent = currentLanguage === "ar" ? "🚪 تسجيل الخروج" : "🚪 Logout";
    }

    const reportText = document.getElementById("reportText");
    if (reportText) {
        reportText.textContent = currentLanguage === "ar"
            ? "مرحبًا بك في إدارة ArtClass. من هنا يمكنك متابعة الطلاب والمدرسين والكورسات والحجوزات والرسائل."
            : "Welcome to ArtClass Administration. Here you can monitor students, teachers, courses, bookings and messages.";
    }

    const placeholders = {
        teacherNameInput: ["Full Name", "الاسم بالكامل"],
        teacherEmailInput: ["Email", "البريد الإلكتروني"],
        teacherSpecInput: ["Specialization", "التخصص"],
        teacherPasswordInput: ["Password (min 8)", "كلمة المرور (8 أحرف على الأقل)"]
    };
    Object.entries(placeholders).forEach(([id, [en, ar]]) => {
        const el = document.getElementById(id);
        if (el) el.placeholder = currentLanguage === "ar" ? ar : en;
    });
}


// =======================================
// Initialize Dashboard
// =======================================

function initializeDashboard() {
    const name = currentUser.name || "ArtClass Admin";

    const welcome = document.getElementById("welcomeText");
    const role = document.getElementById("roleLabel");
    const title = document.getElementById("dashboardTitle");
    const icon = document.querySelector(".header-icon");

    if (welcome) {
        welcome.textContent = currentLanguage === "ar"
            ? `مرحباً بعودتك، ${name}`
            : `WELCOME BACK, ${name}`;
    }

    if (role) {
        role.textContent = "ADMIN";
    }

    if (title) {
        title.textContent = text(
            "Admin Dashboard",
            "لوحة تحكم المدير"
        );
    }

    if (icon) {
        icon.textContent = "🛡️";
    }

    translatePage(currentLanguage);
    updateDynamicAdminLanguage();

    if (languageBtn) {
        languageBtn.addEventListener("click", () => {
            setLanguage(
                currentLanguage === "en" ? "ar" : "en"
            );
        });
    }

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".nav-link").forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", async () => {
            try {
                await fetch(`${API_BASE}/auth_logout.php`, { method: "POST", credentials: "same-origin" });
            } catch (_) {}
            localStorage.removeItem(CURRENT_USER_KEY);
            window.location.replace("login.html");
        });
    }

    const addTeacherForm = document.getElementById("addTeacherForm");
    if (addTeacherForm) {
        addTeacherForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const msgEl = document.getElementById("addTeacherMessage");
            const payload = {
                name: document.getElementById("teacherNameInput")?.value.trim() || "",
                email: document.getElementById("teacherEmailInput")?.value.trim() || "",
                specialization: document.getElementById("teacherSpecInput")?.value.trim() || "",
                password: document.getElementById("teacherPasswordInput")?.value || "",
                role: "teacher"
            };
            try {
                await fetchAPI("auth_register.php", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload)
                });
                if (msgEl) {
                    msgEl.style.color = "#16a34a";
                    msgEl.textContent = text("Teacher added successfully!", "تم إضافة المدرس بنجاح!");
                }
                addTeacherForm.reset();
                await renderDashboard();
            } catch (err) {
                if (msgEl) {
                    msgEl.style.color = "#dc2626";
                    msgEl.textContent = err.message || text("Failed to add teacher.", "تعذر إضافة المدرس.");
                }
            }
        });
    }

    renderDashboard();
}


// =======================================
// API Helpers
// =======================================

async function fetchAPI(endpoint, options = {}) {
    const response = await fetch(`${API_BASE}/${endpoint}`, {
        credentials: "same-origin",
        ...options
    });
    const data = await response.json();

    if (response.status === 401) {
        window.location.replace("login.html");
        throw new Error("Unauthorized");
    }

    if (!response.ok) {
        throw new Error(data.error || `API error: ${response.status}`);
    }

    return data;
}

window.updateBookingStatus = async function (bookingId, status) {
    if (!bookingId || !status) return;

    try {
        await fetchAPI("booking_status.php", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: Number(bookingId), status })
        });
        await renderDashboard();
    } catch (error) {
        console.error("Failed to update booking status:", error);
        alert(
            text(
                "Could not update booking status.",
                "تعذر تحديث حالة الحجز."
            )
        );
    }
};


// =======================================
// Render Dashboard
// =======================================

async function renderDashboard() {
    let students = [];
    let teachers = [];
    let bookings = [];
    let messages = [];
    let courses = courseCatalog;

    try {
        const [statsData, coursesData, bookingsData, messagesData] = await Promise.all([
            fetchAPI("dashboard_stats.php"),
            fetchAPI("courses.php"),
            fetchAPI("bookings.php"),
            fetchAPI("messages.php")
        ]);

        students = Array.isArray(statsData.students) ? statsData.students : [];
        teachers = Array.isArray(statsData.teachers) ? statsData.teachers : [];

        if (Array.isArray(coursesData.courses) && coursesData.courses.length) {
            courses = coursesData.courses;
        }

        if (Array.isArray(bookingsData.bookings)) {
            bookings = bookingsData.bookings;
        }

        if (Array.isArray(messagesData.messages)) {
            messages = messagesData.messages;
        }
    } catch (error) {
        console.error("Failed to load admin dashboard data from PHP API:", error);
    }

    setText("totalStudents", students.length);
    setText("totalTeachers", teachers.length);
    setText("totalCourses", courses.length);
    setText("totalBookings", bookings.length);

    renderStudents(students, bookings);
    renderTeachers(teachers);
    renderCoursesList(courses, bookings);
    renderBookings(bookings);
    renderMessages(messages);
}


// =======================================
// Students
// =======================================

function renderStudents(students, bookings) {
    const body = document.getElementById("studentsTableBody");

    if (!body) return;

    if (!students.length) {
        body.innerHTML = emptyRow(
            4,
            text(
                "No students registered yet.",
                "لا يوجد طلاب مسجلون حتى الآن."
            )
        );

        return;
    }

    body.innerHTML = students.map(student => {
        const count = bookings.filter(booking =>
            String(booking.email || "").toLowerCase() ===
            String(student.email || "").toLowerCase()
        ).length;

        return `
            <tr>
                <td>${escapeHTML(student.name || "—")}</td>
                <td>${escapeHTML(student.email || "—")}</td>
                <td>${count}</td>
                <td>
                    <span class="status active">
                        ${text("Active", "نشط")}
                    </span>
                </td>
            </tr>
        `;
    }).join("");
}


// =======================================
// Teachers
// =======================================

function renderTeachers(teachers) {
    const body = document.getElementById("teachersTableBody");

    if (!body) return;

    if (!teachers.length) {
        body.innerHTML = emptyRow(
            3,
            text(
                "No teachers registered yet.",
                "لا يوجد مدرسون مسجلون حتى الآن."
            )
        );

        return;
    }

    body.innerHTML = teachers.map(teacher => `
        <tr>
            <td>${escapeHTML(teacher.name || "—")}</td>
            <td>
                ${escapeHTML(
                    teacher.email ||
                    text("No email", "لا يوجد بريد إلكتروني")
                )}
            </td>
            <td>
                <span class="status active">
                    ${text("Active", "نشط")}
                </span>
            </td>
        </tr>
    `).join("");
}


// =======================================
// Courses
// =======================================

function renderCoursesList(courses, bookings) {
    const grid = document.getElementById("coursesGrid");

    if (!grid) return;

    grid.innerHTML = courses.map(course => {
        const count = bookings.filter(booking => {
            const bookingCourse =
                String(booking.course || booking.courseName || "");

            return (
                bookingCourse.toLowerCase() === String(course.name || "").toLowerCase() ||
                bookingCourse === String(course.ar || "")
            );
        }).length;

        return `
            <div class="course-card">
                <div class="course-icon">
                    ${escapeHTML(course.icon || "🎨")}
                </div>
                <h4>${text(course.name, course.ar)}</h4>
                <p>
                    ${text("Price:", "السعر:")}
                    ${Number(course.price) || 0} EGP
                </p>
                <p>
                    ${text("Bookings:", "الحجوزات:")}
                    ${count}
                </p>
            </div>
        `;
    }).join("");
}


// =======================================
// Bookings
// =======================================

function renderBookings(bookings) {
    const body = document.getElementById("bookingsTableBody");

    if (!body) return;

    if (!bookings.length) {
        body.innerHTML = emptyRow(
            6,
            text(
                "No bookings yet.",
                "لا توجد حجوزات حتى الآن."
            )
        );

        return;
    }

    body.innerHTML = bookings.map(booking => {
        const rawStatus = String(booking.status || "pending review").toLowerCase();
        const isConfirmed = rawStatus === "confirmed";
        const isCancelled = rawStatus === "cancelled";

        const badgeClass = isConfirmed
            ? "active"
            : isCancelled
                ? "cancelled"
                : "pending";

        const displayedStatus = isConfirmed
            ? text("Confirmed", "تم التأكيد")
            : isCancelled
                ? text("Cancelled", "ملغي")
                : text("Pending", "قيد الانتظار");

        const bookingDate = booking.booking_date || booking.bookingDate || booking.payment_date || "";
        const bookingId = Number(booking.id);
        const amountText = booking.amount != null
            ? `<span dir="ltr">${Number(booking.amount)} ${currentLanguage === "ar" ? "ج.م" : "EGP"}</span>`
            : "—";
        const rawMethod = String(booking.payment_method || "");
        const methodText = rawMethod
            ? escapeHTML(currentLanguage === "ar" ? (translations[rawMethod] || rawMethod) : rawMethod)
            : "—";
        const courseDisplay = escapeHTML(
            (currentLanguage === "ar" && booking.course_ar)
                ? booking.course_ar
                : (booking.course || booking.courseName || "—")
        );
        const proofLink = booking.payment_proof
            ? `<br><a href="${escapeHTML(booking.payment_proof)}" target="_blank" rel="noopener noreferrer">${text("View Receipt", "عرض الإيصال")}</a>`
            : "";

        const actionButtons = Number.isInteger(bookingId) && bookingId > 0
            ? `
                <div class="booking-actions">
                    <button type="button" class="small-btn" onclick="updateBookingStatus(${bookingId}, 'Confirmed')">
                        ${text("Confirm", "تأكيد")}
                    </button>
                    <button type="button" class="small-btn danger" onclick="updateBookingStatus(${bookingId}, 'Cancelled')">
                        ${text("Cancel", "إلغاء")}
                    </button>
                </div>
            `
            : "";

        return `
            <tr>
                <td>
                    ${escapeHTML(booking.name || "—")}
                    <br>
                    <small>
                        ${escapeHTML(booking.email || "")}
                    </small>
                </td>
                <td>
                    ${courseDisplay}
                </td>
                <td>
                    ${escapeHTML(booking.teacher || text("Not assigned", "غير محدد"))}
                </td>
                <td>
                    ${amountText}<br><small>${methodText}</small>${proofLink}
                </td>
                <td>
                    ${formatDate(bookingDate)}
                </td>
                <td>
                    <span class="status ${badgeClass}">
                        ${displayedStatus}
                    </span>
                    ${actionButtons}
                </td>
            </tr>
        `;
    }).join("");
}


// =======================================
// Messages
// =======================================

function renderMessages(messages) {
    const body = document.getElementById("messagesTableBody");

    if (!body) return;

    if (!Array.isArray(messages) || !messages.length) {
        body.innerHTML = emptyRow(
            3,
            text(
                "No messages available.",
                "لا توجد رسائل متاحة."
            )
        );
        return;
    }

    body.innerHTML = messages.map(msg => {
        const messageDate = msg.date || msg.sent_at || msg.msg_date || "";
        return `
        <tr>
            <td>${escapeHTML(msg.name || "—")}</td>
            <td>${escapeHTML(msg.message || "—")}</td>
            <td>${formatDate(messageDate)}</td>
        </tr>
    `;
    }).join("");
}