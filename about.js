// =======================================
// ArtClass - About & Contact (i18n + PHP API + LocalStorage Fallback)
// =======================================

"use strict";

const API_BASE = "backend-php/api";
const MESSAGES_KEY = "artClassMessages";
const LANGUAGE_KEY = "artClassLanguage";

const translations = {
    en: {
        home: "Home",
        courses: "Courses",
        teachers: "Teachers",
        booking: "Booking",
        aboutContact: "About & Contact",
        login: "Login / Register",
        myBookings: "My Bookings",

        smallTitle: "GET TO KNOW US",
        heading: "About ArtClass",
        intro: "A creative space where art meets passion. Learn, explore, and express yourself through art.",

        whoLabel: "OUR STORY",
        whoTitle: "Who We Are",
        whoText: "ArtClass is an online platform that helps people discover their artistic talents and learn different art techniques in a fun and creative environment.",

        valuesLabel: "WHAT DRIVES US",
        valuesTitle: "Our Values",
        missionTitle: "Our Mission",
        missionText: "Our mission is to make learning art easy, enjoyable, and accessible to everyone.",

        visionTitle: "Our Vision",
        visionText: "We aim to build a creative community where everyone can develop their skills and express their imagination.",

        goalTitle: "Our Goal",
        goalText: "We provide different art courses and learning opportunities for beginners and experienced artists.",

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
        formTitle: "\u2708\ufe0f Send Us a Message",

        namePlaceholder: "Your Name",
        emailPlaceholder: "Your Email",
        subjectPlaceholder: "Select a Subject",
        subjectCourses: "Courses",
        subjectBooking: "Booking",
        subjectSupport: "Technical Support",
        subjectOther: "Other",
        messagePlaceholder: "Your Message...",
        sendMessage: "\u2708\ufe0f Send Message",
        sendingMessage: "Sending...",

        successMessage: "Your message has been received successfully!",
        savedLocallyMessage: "Message saved locally; it will sync once the server is available.",
        sendFailed: "Failed to send message. Please check your inputs.",

        footer: "© 2026 ArtClass. All Rights Reserved."
    },

    ar: {
        home: "الرئيسية",
        courses: "الكورسات",
        teachers: "المدرسون",
        booking: "الحجز",
        aboutContact: "من نحن وتواصل معنا",
        login: "تسجيل الدخول / إنشاء حساب",
        myBookings: "حجوزاتي",

        smallTitle: "تعرف علينا",
        heading: "عن ArtClass",
        intro: "مساحة إبداعية يلتقي فيها الفن بالشغف. تعلم واكتشف وعبر عن نفسك من خلال الفن.",

        whoLabel: "قصتنا",
        whoTitle: "من نحن؟",
        whoText: "ArtClass منصة تعليمية تساعد الأشخاص على اكتشاف مواهبهم الفنية وتعلم تقنيات فنية مختلفة في بيئة ممتعة وإبداعية.",

        valuesLabel: "ما الذي يميزنا؟",
        valuesTitle: "قيمنا",
        missionTitle: "رسالتنا",
        missionText: "رسالتنا هي جعل تعلم الفن سهلًا وممتعًا ومتاحًا للجميع.",

        visionTitle: "رؤيتنا",
        visionText: "نسعى لبناء مجتمع إبداعي يستطيع فيه الجميع تطوير مهاراتهم والتعبير عن خيالهم.",

        goalTitle: "هدفنا",
        goalText: "نوفر مجموعة متنوعة من الكورسات الفنية وفرص التعلم للمبتدئين وأصحاب الخبرة.",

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
        formTitle: "\u2708\ufe0f أرسل لنا رسالة",

        namePlaceholder: "الاسم",
        emailPlaceholder: "البريد الإلكتروني",
        subjectPlaceholder: "اختر موضوع الرسالة",
        subjectCourses: "الكورسات",
        subjectBooking: "الحجز",
        subjectSupport: "الدعم الفني",
        subjectOther: "أخرى",
        messagePlaceholder: "اكتب رسالتك هنا...",
        sendMessage: "\u2708\ufe0f إرسال الرسالة",
        sendingMessage: "جاري الإرسال...",

        successMessage: "تم استلام رسالتك بنجاح!",
        savedLocallyMessage: "تم حفظ رسالتك مؤقتًا وسيتم مزامنتها عند توفر السيرفر.",
        sendFailed: "تعذر إرسال الرسالة، راجع البيانات المدخلة.",

        footer: "© 2026 ArtClass. جميع الحقوق محفوظة."
    }
};

let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || "en";
if (!translations[currentLanguage]) {
    currentLanguage = "en";
}

function setLanguage(language) {
    const lang = translations[language] ? language : "en";
    currentLanguage = lang;
    const dict = translations[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (dict[key] !== undefined) {
            element.textContent = dict[key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.getAttribute("data-i18n-placeholder");
        if (dict[key] !== undefined) {
            element.placeholder = dict[key];
        }
    });

    const languageText = document.getElementById("languageText");
    if (languageText) {
        languageText.textContent = lang === "en" ? "AR | EN" : "EN | AR";
    }

    localStorage.setItem(LANGUAGE_KEY, lang);
}

setLanguage(currentLanguage);

const languageBtn = document.getElementById("languageBtn");
if (languageBtn) {
    languageBtn.addEventListener("click", () => {
        setLanguage(currentLanguage === "en" ? "ar" : "en");
    });
}

// ===== Contact Form =====

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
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
                        data.error ||
                        (currentLanguage === "ar"
                            ? "تعذر إرسال الرسالة، راجع البيانات المدخلة."
                            : "Failed to send message. Please check your inputs.");
                }
                return;
            }

            if (formMessage) {
                formMessage.textContent =
                    translations[currentLanguage].successMessage;
            }

            contactForm.reset();

        } catch (error) {
            console.error("Contact form error:", error);

            if (formMessage) {
                formMessage.textContent =
                    currentLanguage === "ar"
                        ? "تعذر الاتصال بالسيرفر، تأكد من تشغيل Apache وMySQL."
                        : "Could not connect to server. Make sure Apache and MySQL are running.";
            }
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = translations[currentLanguage].sendMessage;
            }
        }
    });
}