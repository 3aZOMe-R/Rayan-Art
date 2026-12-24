const API_BASE = "backend-php/api";

// ===== Course Prices & DB IDs (fallback before API fetch) =====
const coursePrices = {
    "Pencil Drawing": 900,
    "Watercolor": 1000,
    "Oil Painting": 1400,
    "Acrylic Painting": 1100,
    "Anime Drawing": 1000,
    "Digital Art": 1200
};

const courseIds = {
    "Pencil Drawing": 1,
    "Watercolor": 2,
    "Oil Painting": 3,
    "Acrylic Painting": 4,
    "Anime Drawing": 5,
    "Digital Art": 6
};

// Sync live Course_IDs and prices from PHP API
fetch(`${API_BASE}/courses.php`, { credentials: "same-origin" })
    .then(r => r.ok ? r.json() : null)
    .then(data => {
        if (!data || !Array.isArray(data.courses)) return;
        data.courses.forEach(c => {
            courseIds[c.name] = Number(c.id);
            coursePrices[c.name] = Number(c.price);
            if (c.ar) courseNamesAr[c.name] = c.ar;
        });
    })
    .catch(() => {});

// ===== Elements =====
const courseCards = document.querySelectorAll(".course-card");
const nextStepBtn = document.getElementById("nextStepBtn");
const message = document.getElementById("message");
const languageBtn = document.getElementById("languageBtn");
const languageText = document.getElementById("languageText");
const pageTitle = document.getElementById("pageTitle");
const pageDescription = document.getElementById("pageDescription");

// ===== Load Saved Language =====
let currentLanguage =
    localStorage.getItem("artClassLanguage") || "en";

let selectedCourse = null;

// ===== Translations =====
const translations = {
    en: {
        home: "Home",
        courses: "Courses",
        teachers: "Teachers",
        booking: "Booking",
        about: "About Us",
        contact: "Contact Us",
        login: "Login / Register",
        myBookings: "My Bookings",
        bookings: "My Bookings",
        title: "Book Your Class",
        description: "Choose your favorite drawing type and start your journey!",
        next: "Next Step →",
        selected: "You selected",
        pleaseSelect: "Please select a course first.",
        yourCourse: "Your course",
        price: "Price"
    },

    ar: {
        home: "الرئيسية",
        courses: "الكورسات",
        teachers: "المدرسون",
        booking: "الحجز",
        about: "من نحن",
        contact: "تواصل معنا",
        login: "تسجيل الدخول / إنشاء حساب",
        myBookings: "حجوزاتي",
        bookings: "حجوزاتي",
        title: "احجز حصتك الآن",
        description: "اختار نوع الرسم المفضل ليك وابدأ رحلتك الفنية!",
        next: "الخطوة التالية ←",
        selected: "لقد اخترت",
        pleaseSelect: "من فضلك اختار كورس الأول.",
        yourCourse: "الكورس الخاص بك",
        price: "السعر"
    }
};

// ===== Arabic Course Names =====
const courseNamesAr = {
    "Pencil Drawing": "الرسم بالقلم الرصاص",
    "Watercolor": "الرسم بالألوان المائية",
    "Oil Painting": "الرسم بالألوان الزيتية",
    "Acrylic Painting": "الرسم بألوان الأكريليك",
    "Anime Drawing": "رسم الأنمي",
    "Digital Art": "الرسم الرقمي"
};

// ===== Select Course =====
courseCards.forEach(card => {
    card.addEventListener("click", () => {
        const radio = card.querySelector('input[type="radio"]');

        if (!radio) return;

        radio.checked = true;
        selectedCourse = radio.value;

        nextStepBtn.disabled = false;

        showSelectedCourse();
    });
});

// ===== Show Selected Course =====
function showSelectedCourse() {
    if (!selectedCourse) return;

    const price = coursePrices[selectedCourse];
    const t = translations[currentLanguage];

    const courseName = currentLanguage === "ar"
        ? courseNamesAr[selectedCourse]
        : selectedCourse;

    message.textContent =
        `${t.selected} ${courseName} - ${price} EGP`;
}

// ===== Next Step =====
nextStepBtn.addEventListener("click", () => {

    if (!selectedCourse) {
        message.textContent =
            translations[currentLanguage].pleaseSelect;
        return;
    }

    const price = coursePrices[selectedCourse];
    const courseId = courseIds[selectedCourse] || 0;
    const bookingData = {
        id: courseId,
        Course_ID: courseId,
        name: selectedCourse,
        ar: courseNamesAr[selectedCourse] || selectedCourse,
        price: price
    };

    localStorage.setItem("selectedCourse", JSON.stringify(bookingData));
    sessionStorage.setItem("selectedCourse", selectedCourse);
    sessionStorage.setItem("selectedCourseId", String(courseId));
    sessionStorage.setItem("selectedPrice", String(price));

    // Save Language Before Moving
    localStorage.setItem("artClassLanguage", currentLanguage);

    window.location.href = "confirm.html";
});

// ===== Change Language =====
languageBtn.addEventListener("click", () => {

    currentLanguage =
        currentLanguage === "en" ? "ar" : "en";

    // Save Selected Language
    localStorage.setItem("artClassLanguage", currentLanguage);

    updateLanguage();
});

// ===== Update Page Language =====
function updateLanguage() {

    const t = translations[currentLanguage];
    const isArabic = currentLanguage === "ar";

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";

    // Sidebar
    document.querySelectorAll(".sidebar nav a[data-i18n]").forEach(link => {
        const key = link.getAttribute("data-i18n");
        if (t[key]) {
            link.textContent = t[key];
        }
    });

    // Page Content
    pageTitle.textContent = t.title;
    pageDescription.textContent = t.description;
    nextStepBtn.textContent = t.next;

    // Language Button
    languageText.textContent =
        isArabic ? "EN | AR" : "AR | EN";

    // Course Names
    courseCards.forEach(card => {

        const radio = card.querySelector('input[type="radio"]');
        const span = card.querySelector("span");

        if (radio && span) {
            span.textContent = isArabic
                ? courseNamesAr[radio.value]
                : radio.value;
        }
    });

    // Selected Course Message
    if (selectedCourse) {
        showSelectedCourse();
    } else {
        message.textContent = "";
    }
}

// ===== Apply Saved Language On Page Load =====
updateLanguage();