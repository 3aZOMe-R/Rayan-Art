
// ===== Language Translations =====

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

        welcome: "WELCOME TO ARTCLASS",
        discover: "Discover Your",
        creative: "Creative Side",
        description: "Explore the world of art, learn new skills, and turn your imagination into beautiful artwork.",
        explore: "Explore Courses",

        categoriesTitle: "Explore Art Categories",
        categoriesDescription: "Choose your favorite style and start creating.",

        pencil: "Pencil Drawing",
        pencilDesc: "Learn the basics of pencil sketching.",
        watercolor: "Watercolor",
        watercolorDesc: "Create beautiful watercolor paintings.",
        oil: "Oil Painting",
        oilDesc: "Discover the beauty of oil painting.",
        digital: "Digital Art",
        digitalDesc: "Bring your imagination to digital life.",
        acrylic: "Acrylic Painting",
        acrylicDesc: "Create colorful paintings using acrylic colors.",
        anime: "Anime Drawing",
        animeDesc: "Learn how to draw anime characters.",

        coursesTitle: "Explore Our Courses",
        coursesDescription: "Choose your favorite art style and start creating!",
        exploreCourse: "Explore Course",
        priceLabel: "Price:",

        smallTitle: "MEET OUR TEAM",
        mainTitle: "Our Professional Teachers",
        pageDescription: "Learn from talented artists and discover your creative potential.",
        teacherName1: "Sarah Ahmed",
        teacherJob1: "Pencil Drawing Instructor",
        teacherDesc1: "Specialized in pencil drawing and realistic sketching.",
        teacherName2: "Omar Hassan",
        teacherJob2: "Oil Painting Instructor",
        teacherDesc2: "Experienced in oil painting and advanced color techniques.",
        teacherName3: "Mariam Ali",
        teacherJob3: "Watercolor Instructor",
        teacherDesc3: "Passionate about watercolor art and creative painting.",
        teacherName4: "Youssef Mohamed",
        teacherJob4: "Digital Art Instructor",
        teacherDesc4: "Specialized in digital illustration and character design.",

        footer: "© 2026 ArtClass. All Rights Reserved.",
        footerText: "© 2026 ArtClass. All Rights Reserved.",
        language: "العربية"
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

        welcome: "مرحباً بك في آرت كلاس",
        discover: "اكتشف",
        creative: "جانبك الإبداعي",
        description: "استكشف عالم الفن، وتعلم مهارات جديدة، وحوّل خيالك إلى أعمال فنية جميلة.",
        explore: "استكشف الكورسات",

        categoriesTitle: "اكتشف مجالات الفن",
        categoriesDescription: "اختر أسلوبك المفضل وابدأ الإبداع.",

        pencil: "الرسم بالقلم الرصاص",
        pencilDesc: "تعلم أساسيات الرسم والتظليل بالقلم الرصاص.",
        watercolor: "الألوان المائية",
        watercolorDesc: "اصنع لوحات جميلة باستخدام الألوان المائية.",
        oil: "الرسم الزيتي",
        oilDesc: "اكتشف جمال الرسم بالألوان الزيتية.",
        digital: "الفن الرقمي",
        digitalDesc: "حوّل خيالك إلى أعمال فنية رقمية.",
        acrylic: "الرسم بالأكريليك",
        acrylicDesc: "اصنع لوحات ملونة باستخدام ألوان الأكريليك.",
        anime: "رسم الأنمي",
        animeDesc: "تعلم كيفية رسم شخصيات الأنمي.",

        coursesTitle: "اكتشف كورساتنا",
        coursesDescription: "اختر أسلوب الفن المفضل لديك وابدأ الإبداع!",
        exploreCourse: "استكشف الكورس",
        priceLabel: "السعر:",

        smallTitle: "تعرف على فريقنا",
        mainTitle: "مدرسونا المحترفون",
        pageDescription: "تعلم من فنانين موهوبين واكتشف قدراتك الإبداعية.",
        teacherName1: "سارة أحمد",
        teacherJob1: "مدرسة الرسم بالقلم الرصاص",
        teacherDesc1: "متخصصة في الرسم بالقلم الرصاص والرسم الواقعي.",
        teacherName2: "عمر حسن",
        teacherJob2: "مدرس الرسم بالألوان الزيتية",
        teacherDesc2: "يمتلك خبرة في الرسم الزيتي وتقنيات مزج الألوان.",
        teacherName3: "مريم علي",
        teacherJob3: "مدرسة الألوان المائية",
        teacherDesc3: "مهتمة بفن الألوان المائية والرسم الإبداعي.",
        teacherName4: "يوسف محمد",
        teacherJob4: "مدرس الفن الرقمي",
        teacherDesc4: "متخصص في الرسم الرقمي وتصميم الشخصيات.",

        footer: "© 2026 آرت كلاس. جميع الحقوق محفوظة.",
        footerText: "© 2026 آرت كلاس. جميع الحقوق محفوظة.",
        language: "English"
    }
};

// ===== Apply Language =====

function setLanguage(language) {
    const selectedLanguage = translations[language];

    if (!selectedLanguage) return;

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    // Translate elements using data-i18n
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");

        if (selectedLanguage[key] !== undefined) {
            element.textContent = selectedLanguage[key];
        }
    });

    // Translate elements using their IDs
    Object.keys(selectedLanguage).forEach(key => {
        const element = document.getElementById(key);

        if (element && key !== "language") {
            element.textContent = selectedLanguage[key];
        }
    });

    // Update language button
    const languageText = document.getElementById("languageText");

    if (languageText) {
        languageText.textContent =
            language === "en" ? "AR | EN" : "EN | AR";
    }

    const languageBtn = document.getElementById("languageBtn");

    if (languageBtn && !languageText) {
        languageBtn.textContent =
            "🌐 " + selectedLanguage.language;
    }

    localStorage.setItem("artClassLanguage", language);
}

// ===== Language Button =====

const languageBtn = document.getElementById("languageBtn");

if (languageBtn) {
    languageBtn.addEventListener("click", function () {
        const currentLanguage =
            localStorage.getItem("artClassLanguage") || "en";

        const newLanguage = currentLanguage === "en" ? "ar" : "en";

        setLanguage(newLanguage);
    });
}

// ===== Load Saved Language =====

const savedLanguage = localStorage.getItem("artClassLanguage") || "en";

setLanguage(savedLanguage);

// ===== Go To Booking =====

function goToBooking(courseName) {
    localStorage.setItem("selectedCourse", courseName);
    window.location.href = "booking.html";
}

function goToCourseDetails(courseId) {
    window.location.href =
        "course-details.html?course=" + encodeURIComponent(courseId);
}
