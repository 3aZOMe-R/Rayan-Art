
// ======================================
// ArtClass - Course Details
// ======================================

const courses = {

    // 1. Pencil Drawing
    pencil: {
        dbId: 1,
        image: "https://images.openai.com/static-rsc-4/mHsnAGYuLA-QJjcq7clhoM9FeSaOlDQFkTvhEVBniQXpg2v4g8o7ydxtDo38gOX-Smd_DmYRw6p27oWB05a8aTAuwZbM-Oo9URonIMf1DKrhIlKnuhaE_v3drJX_SGzk3ZgmltHyMiuUV8Wv_oUXqX767GHXRYfbNzwvidYgvz8?purpose=inline",

        en: {
            title: "Pencil Drawing",
            description: "Learn sketching and pencil shading techniques step by step.",
            level: "Beginner",
            duration: "4 Weeks",
            price: 900,
            learning: [
                "Basic drawing techniques",
                "Light and shadow",
                "Pencil shading",
                "Drawing realistic objects"
            ],
            content: [
                "Introduction to pencil drawing",
                "Lines and shapes",
                "Light and shadow",
                "Final drawing project"
            ]
        },

        ar: {
            title: "الرسم بالقلم الرصاص",
            description: "تعلم الرسم والتظليل بالقلم الرصاص خطوة بخطوة.",
            level: "مبتدئ",
            duration: "4 أسابيع",
            price: 900,
            learning: [
                "أساسيات الرسم",
                "النور والظل",
                "التظليل بالقلم الرصاص",
                "رسم الأشياء بشكل واقعي"
            ],
            content: [
                "مقدمة في الرسم بالقلم الرصاص",
                "الخطوط والأشكال",
                "النور والظل",
                "مشروع الرسم النهائي"
            ]
        }
    },

    // 2. Watercolor
    watercolor: {
        dbId: 2,
        image: "https://i.etsystatic.com/44867985/r/il/cc3ac3/6783597162/il_fullxfull.6783597162_lxtq.jpg",

        en: {
            title: "Watercolor",
            description: "Discover the beauty of watercolor painting and learn different techniques.",
            level: "Beginner",
            duration: "4 Weeks",
            price: 1000,
            learning: [
                "Watercolor basics",
                "Color mixing",
                "Brush techniques",
                "Watercolor effects"
            ],
            content: [
                "Introduction to watercolor",
                "Colors and materials",
                "Water and brush control",
                "Final watercolor project"
            ]
        },

        ar: {
            title: "الرسم بالألوان المائية",
            description: "اكتشف جمال الألوان المائية وتعلم تقنيات مختلفة للرسم بها.",
            level: "مبتدئ",
            duration: "4 أسابيع",
            price: 1000,
            learning: [
                "أساسيات الألوان المائية",
                "خلط الألوان",
                "استخدام الفرش",
                "تأثيرات الألوان المائية"
            ],
            content: [
                "مقدمة في الألوان المائية",
                "الألوان والخامات",
                "التحكم في الماء والفرشاة",
                "مشروع الألوان المائية النهائي"
            ]
        }
    },

    // 3. Oil Painting
    oil: {
        dbId: 3,
        image: "https://rangfira.com/images/originals/original-5.jpg",

        en: {
            title: "Oil Painting",
            description: "Learn traditional oil painting techniques and create beautiful artwork.",
            level: "Intermediate",
            duration: "6 Weeks",
            price: 1400,
            learning: [
                "Oil painting basics",
                "Color mixing",
                "Brush techniques",
                "Painting textures"
            ],
            content: [
                "Introduction to oil painting",
                "Materials and colors",
                "Layers and brush techniques",
                "Final oil painting project"
            ]
        },

        ar: {
            title: "الرسم بالألوان الزيتية",
            description: "تعلم تقنيات الرسم بالألوان الزيتية وأنشئ أعمالًا فنية جميلة.",
            level: "متوسط",
            duration: "6 أسابيع",
            price: 1400,
            learning: [
                "أساسيات الرسم الزيتي",
                "خلط الألوان",
                "تقنيات استخدام الفرش",
                "رسم الملامس والتفاصيل"
            ],
            content: [
                "مقدمة في الرسم الزيتي",
                "الأدوات والألوان",
                "الطبقات وتقنيات الفرشاة",
                "مشروع الرسم الزيتي النهائي"
            ]
        }
    },

    // 4. Acrylic Painting
    acrylic: {
        dbId: 4,
        image: "https://images.openai.com/static-rsc-4/21kR1mc9Rmu65mrZVFBitQtEYBX8VxZ6rMIULL1Ify8mR6f2XHjSWexkfcTgpmLbJgu_oY2Ge5O0S_4KO5dXtMcdcOMbUMU4eiBz5ukfBtlYOyNbweNtvdjoNUos8HmwkQiAR8xvrGOL220CXKIvzAmJOPwUPIocSU1OYxjSzMI?purpose=inline",

        en: {
            title: "Acrylic Painting",
            description: "Create colorful paintings using acrylic colors and learn painting techniques.",
            level: "Beginner",
            duration: "5 Weeks",
            price: 1100,
            learning: [
                "Acrylic painting basics",
                "Color mixing",
                "Brush techniques",
                "Creating colorful artwork"
            ],
            content: [
                "Introduction to acrylic painting",
                "Materials and colors",
                "Painting techniques",
                "Final acrylic artwork"
            ]
        },

        ar: {
            title: "الرسم بألوان الأكريليك",
            description: "أنشئ لوحات ملونة باستخدام ألوان الأكريليك وتعلم تقنيات الرسم.",
            level: "مبتدئ",
            duration: "5 أسابيع",
            price: 1100,
            learning: [
                "أساسيات ألوان الأكريليك",
                "خلط الألوان",
                "تقنيات استخدام الفرش",
                "إنشاء لوحات ملونة"
            ],
            content: [
                "مقدمة في الرسم بالأكريليك",
                "الأدوات والألوان",
                "تقنيات الرسم",
                "العمل الفني النهائي"
            ]
        }
    },

    // 5. Anime Drawing
    anime: {
        dbId: 5,
        image: "https://images.openai.com/static-rsc-4/eOw-9PiaDYfDRGtGhrGns5YozGV6FTdDGhKLd046VEgy3KfI4ca0eWNzEhdO2Hpie5y4573Ek1mcS05g-qUE9MnHvA4qM2-JAqbb1Y0_aJWF4CMWQk5cxm_hjuWBCkwbU4JU62CwwYAR7N_G4HCLoLkBBdn2Q5KgpCclxFIn1GM?purpose=inline",

        en: {
            title: "Anime Drawing",
            description: "Learn how to draw anime characters and develop your character design skills.",
            level: "Beginner",
            duration: "5 Weeks",
            price: 1000,
            learning: [
                "Anime face proportions",
                "Drawing eyes and expressions",
                "Hair and hairstyles",
                "Character design"
            ],
            content: [
                "Introduction to anime drawing",
                "Face and eyes",
                "Expressions and hairstyles",
                "Final character project"
            ]
        },

        ar: {
            title: "رسم الأنمي",
            description: "تعلم رسم شخصيات الأنمي وطوّر مهاراتك في تصميم الشخصيات.",
            level: "مبتدئ",
            duration: "5 أسابيع",
            price: 1000,
            learning: [
                "نسب وجه الأنمي",
                "رسم العيون والتعبيرات",
                "الشعر وتسريحاته",
                "تصميم الشخصيات"
            ],
            content: [
                "مقدمة في رسم الأنمي",
                "الوجه والعيون",
                "التعبيرات وتسريحات الشعر",
                "مشروع تصميم الشخصية النهائي"
            ]
        }
    },

    // 6. Digital Art
    digital: {
        dbId: 6,
        image: "https://images.openai.com/static-rsc-4/MCtRBTFEuDNXtsmpP68YuMIDwrNRVQLoyYgR69Hqc7C0lgclKvZ79mLurr5Twmpj7ODKLISNnpljxBlaQ7jAN1ZGKv30-X15GgqeVI-itPrf8ZntySVlvGUFohY6jjF54tfdtKWOHlCg1YbvfsS1JfwKd9atvQclIiJ0oKjCZx4?purpose=inline",

        en: {
            title: "Digital Art",
            description: "Explore digital art and learn how to create artwork using digital tools.",
            level: "Beginner",
            duration: "5 Weeks",
            price: 1200,
            learning: [
                "Digital drawing basics",
                "Using digital brushes",
                "Colors and layers",
                "Creating digital artwork"
            ],
            content: [
                "Introduction to digital art",
                "Digital tools",
                "Drawing and coloring",
                "Final digital artwork"
            ]
        },

        ar: {
            title: "الفن الرقمي",
            description: "اكتشف الفن الرقمي وتعلم إنشاء أعمال فنية باستخدام الأدوات الرقمية.",
            level: "مبتدئ",
            duration: "5 أسابيع",
            price: 1200,
            learning: [
                "أساسيات الرسم الرقمي",
                "استخدام الفرش الرقمية",
                "الألوان والطبقات",
                "إنشاء أعمال فنية رقمية"
            ],
            content: [
                "مقدمة في الفن الرقمي",
                "الأدوات الرقمية",
                "الرسم والتلوين",
                "العمل الفني الرقمي النهائي"
            ]
        }
    }
};


// ======================================
// Get Selected Course
// ======================================

const params = new URLSearchParams(window.location.search);
const courseId = params.get("course") || "pencil";
const selectedCourse = courses[courseId];


// ======================================
// Page Elements
// ======================================

const courseImage = document.getElementById("courseImage");
const courseTitle = document.getElementById("courseTitle");
const courseDescription = document.getElementById("courseDescription");
const courseLevel = document.getElementById("courseLevel");
const courseDuration = document.getElementById("courseDuration");
const coursePrice = document.getElementById("coursePrice");

const courseLearning = document.getElementById("courseLearning");
const courseContent = document.getElementById("courseContent");

const languageBtn = document.getElementById("languageBtn");
const bookingBtn = document.getElementById("bookingBtn");


// ======================================
// Page Translations
// ======================================

const pageTranslations = {
    en: {
        back: "Back to Courses",
        duration: "Duration",
        price: "Price",
        learn: "What You Will Learn",
        content: "Course Content",
        booking: "Book Now",
        language: "العربية"
    },

    ar: {
        back: "العودة للكورسات",
        duration: "المدة",
        price: "السعر",
        learn: "ماذا ستتعلم؟",
        content: "محتوى الكورس",
        booking: "احجز الآن",
        language: "English"
    }
};


// ======================================
// Display List
// ======================================

function displayList(element, items) {

    if (!element) return;

    element.innerHTML = "";

    items.forEach(function(item) {

        const li = document.createElement("li");
        li.textContent = item;

        element.appendChild(li);
    });
}


// ======================================
// Display Course
// ======================================

function displayCourse(language) {

    if (!selectedCourse) {
        document.querySelector(".details-container").innerHTML =
            "<h2>Course not found</h2>";
        return;
    }

    const data = selectedCourse[language];
    const labels = pageTranslations[language];

    document.documentElement.lang = language;
    document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

    courseImage.src = selectedCourse.image;
    courseImage.alt = data.title;

    courseTitle.textContent = data.title;
    courseDescription.textContent = data.description;
    courseLevel.textContent = data.level;
    courseDuration.textContent = data.duration;

    // Display Course Price
    coursePrice.textContent = data.price + " EGP";

    document.getElementById("backLink").textContent = labels.back;
    document.getElementById("durationLabel").textContent = labels.duration;
    document.getElementById("priceLabel").textContent = labels.price;
    document.getElementById("learnTitle").textContent = labels.learn;
    document.getElementById("contentTitle").textContent = labels.content;

    bookingBtn.textContent = labels.booking;
    languageBtn.textContent = labels.language;

    displayList(courseLearning, data.learning);
    displayList(courseContent, data.content);

    localStorage.setItem("artClassLanguage", language);
}


// ======================================
// Language Button
// ======================================

let currentLanguage =
    localStorage.getItem("artClassLanguage") || "en";

if (currentLanguage !== "ar" && currentLanguage !== "en") {
    currentLanguage = "en";
}

displayCourse(currentLanguage);

if (languageBtn) {
    languageBtn.addEventListener("click", function() {

        currentLanguage = currentLanguage === "en" ? "ar" : "en";

        displayCourse(currentLanguage);
    });
}


// ======================================
// Booking Button - Go to Confirm Page
// ======================================

if (bookingBtn) {

    bookingBtn.addEventListener("click", function() {

        if (!selectedCourse) return;

        const bookingData = {
            id: selectedCourse.dbId,
            Course_ID: selectedCourse.dbId,
            slug: courseId,
            name: selectedCourse.en.title,
            ar: selectedCourse.ar.title,
            price: selectedCourse.en.price
        };

        // Save selected course
        localStorage.setItem(
            "selectedCourse",
            JSON.stringify(bookingData)
        );

        // Go to Confirm Page
        window.location.href = "confirm.html";
    });
}
