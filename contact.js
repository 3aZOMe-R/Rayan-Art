
// ===== Language System =====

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

        contactWelcome: "GET IN TOUCH",
        contactTitle: "Contact Us",
        contactDescription: "We'd love to hear from you! Send us a message and we'll get back to you soon.",

        phoneTitle: "Phone Support",
        phoneText: "Contact number will be added soon",
        emailTitle: "Email Support",
        emailText: "Email address will be added soon",
        locationTitle: "Our Platform",
        locationText: "Learn and create with ArtClass online.",

        creativeMessage: "Let's Create Together!",
        formTitle: "✈️ Send Us a Message",

        namePlaceholder: "Your Name",
        emailPlaceholder: "Your Email",
        subjectPlaceholder: "Select a Subject",
        subjectCourses: "Courses",
        subjectBooking: "Booking",
        subjectSupport: "Technical Support",
        subjectOther: "Other",
        messagePlaceholder: "Your Message...",
        sendMessage: "✈️ Send Message",

        sendingMessage: "Sending...",
        successMessage: "Your message has been received successfully!",
        sendFailed: "Failed to send message. Please check your inputs.",
        serverError: "Could not connect to server. Make sure Apache and MySQL are running.",
        footer: "© 2026 ArtClass. All Rights Reserved."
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

        contactWelcome: "ابقَ على تواصل معنا",
        contactTitle: "تواصل معنا",
        contactDescription: "يسعدنا التواصل معك! أرسل لنا رسالتك وسنرد عليك في أقرب وقت.",

        phoneTitle: "الدعم عبر الهاتف",
        phoneText: "سيتم إضافة رقم التواصل قريبًا",
        emailTitle: "الدعم عبر البريد الإلكتروني",
        emailText: "سيتم إضافة البريد الإلكتروني قريبًا",
        locationTitle: "منصتنا",
        locationText: "تعلم وأبدع مع ArtClass عبر الإنترنت.",

        creativeMessage: "لنبدع معًا!",
        formTitle: "✈️ أرسل لنا رسالة",

        namePlaceholder: "الاسم",
        emailPlaceholder: "البريد الإلكتروني",
        subjectPlaceholder: "اختر موضوع الرسالة",
        subjectCourses: "الكورسات",
        subjectBooking: "الحجز",
        subjectSupport: "الدعم الفني",
        subjectOther: "أخرى",
        messagePlaceholder: "اكتب رسالتك هنا...",
        sendMessage: "✈️ إرسال الرسالة",

        sendingMessage: "جاري الإرسال...",
        successMessage: "تم استلام رسالتك بنجاح!",
        sendFailed: "تعذر إرسال الرسالة، راجع البيانات المدخلة.",
        serverError: "تعذر الاتصال بالسيرفر، تأكد من تشغيل Apache وMySQL.",
        footer: "© 2026 ArtClass. جميع الحقوق محفوظة."
    }
};


// ===== Apply Language =====

function setLanguage(lang) {

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");

        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.getAttribute("data-i18n-placeholder");

        if (translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });

    const languageText = document.getElementById("languageText");

    if (languageText) {
        languageText.textContent = lang === "en" ? "AR | EN" : "EN | AR";
    }

    localStorage.setItem("artClassLanguage", lang);
}


// ===== Load Saved Language =====

let currentLanguage = localStorage.getItem("artClassLanguage") || "en";

setLanguage(currentLanguage);


// ===== Language Button =====

const languageBtn = document.getElementById("languageBtn");

if (languageBtn) {
    languageBtn.addEventListener("click", () => {

        currentLanguage = currentLanguage === "en" ? "ar" : "en";

        setLanguage(currentLanguage);

    });
}


// ===== Contact Form =====

const API_BASE = "backend-php/api";
const MESSAGES_KEY = "artClassMessages";
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const formMessage = document.getElementById("formMessage");
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        const payload = {
            Sender_Name: document.getElementById("contactName")?.value.trim() || "",
            Message_Text: document.getElementById("contactMessage")?.value.trim() || ""
        };

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = translations[currentLanguage].sendingMessage;
        }

        try {
            const response = await fetch(`${API_BASE}/messages.php`, {
                method: "POST",
                credentials: "same-origin",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (!response.ok) {
                if (formMessage) {
                    formMessage.textContent =
                        data.error || translations[currentLanguage].sendFailed;
                }
                return;
            }

            if (formMessage) {
                formMessage.textContent = translations[currentLanguage].successMessage;
            }

            contactForm.reset();
        } catch (error) {
            console.error("Contact form error:", error);
            if (formMessage) {
                formMessage.textContent = translations[currentLanguage].serverError;
            }
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = translations[currentLanguage].sendMessage;
            }
        }

    });

}
