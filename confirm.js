// ======================================
// ArtClass - Confirm Booking & Payment
// ======================================

const API_BASE = "backend-php/api";
const WALLET_NUMBER = {
    en: "Vodafone Cash / InstaPay: 01000000000 (Replace with studio wallet)",
    ar: "فودافون كاش / إنستاباي: 01000000000 (استبدله برقم المحفظة)"
};
const BANK_ACCOUNT_DETAILS = {
    en: "Bank transfer details will be provided upon confirmation.",
    ar: "سيتم تزويدك ببيانات الحساب البنكي عند تأكيد الطلب."
};

// ===== Course Details =====
const courseName = document.getElementById("courseName");
const coursePrice = document.getElementById("coursePrice");

let selectedCourse = null;

try {
    const savedCourse = localStorage.getItem("selectedCourse");

    if (savedCourse) {
        selectedCourse = JSON.parse(savedCourse);

        if (typeof selectedCourse === "string") {
            selectedCourse = { name: selectedCourse };
        }
    }
} catch {
    const savedCourse = localStorage.getItem("selectedCourse");

    if (savedCourse) {
        selectedCourse = { name: savedCourse };
    }
}

if (!selectedCourse) {
    const sessionCourse = sessionStorage.getItem("selectedCourse");
    const sessionPrice = Number(sessionStorage.getItem("selectedPrice") || 0);
    if (sessionCourse) {
        selectedCourse = {
            name: sessionCourse,
            price: sessionPrice || ""
        };
    }
}

// ===== Elements =====
const languageBtn = document.getElementById("languageBtn");
const languageText = document.getElementById("languageText");

const paymentMethod = document.getElementById("paymentMethod");

const bankDetails = document.getElementById("bankDetails");
const walletDetails = document.getElementById("walletDetails");
const proofDetails = document.getElementById("proofDetails");

const walletNumber = document.getElementById("walletNumber");
const paymentProof = document.getElementById("paymentProof");

const paymentDate = document.getElementById("paymentDate");
const confirmForm = document.getElementById("confirmForm");
const message = document.getElementById("message");
const confirmBtn = document.getElementById("confirmBtn");

let currentLanguage = localStorage.getItem("artClassLanguage") || "en";
let bookingCompleted = false;
let currentUser = null;

// ===== Translations =====
const translations = {
    en: {
        homeBtn: "← Back to Home",
        pageTitle: "Confirm Your Booking",
        pageDescription: "Please review your course details and enter your information.",
        summaryTitle: "Your Course",
        courseLabel: "Course:",
        priceLabel: "Amount:",
        nameLabel: "Full Name",
        namePlaceholder: "Enter your full name",
        phoneLabel: "Phone Number",
        phonePlaceholder: "Enter your phone number",
        emailLabel: "Email Address",
        emailPlaceholder: "Enter your email",
        paymentLabel: "Payment Method",
        paymentPlaceholder: "Select Payment Method",
        cashOption: "Cash",
        bankOption: "Bank Transfer",
        walletOption: "Electronic Wallet",
        bankTitle: "Bank Account Details",
        walletTitle: "Wallet Number",
        proofLabel: "Upload Transfer Screenshot",
        proofHint: "Upload a clear image of your transfer receipt.",
        dateLabel: "Payment Date",
        confirmBtn: "Confirm Booking",
        submittingBtn: "Submitting...",
        confirmedBtn: "Booking Submitted",
        noCourse: "No course selected",
        notAvailable: "Not available",
        completeFieldsError: "Please complete all required fields.",
        proofError: "Please upload your transfer receipt.",
        imageError: "Please upload an image file.",
        sizeError: "Image size must not exceed 1 MB.",
        serverError: "Could not submit booking to server. Please check your inputs.",
        loginRequired: "Please log in as a student before confirming your booking.",
        loginLinkText: "Go to Login",
        successMessage: "Your booking has been submitted successfully. Payment is pending review.",
        cashMessage: "Your booking has been submitted successfully. Payment will be collected in cash on arrival."
    },

    ar: {
        homeBtn: "← العودة للرئيسية",
        pageTitle: "تأكيد الحجز",
        pageDescription: "راجع تفاصيل الكورس وأدخل بياناتك لإتمام الحجز.",
        summaryTitle: "الكورس الخاص بك",
        courseLabel: "الكورس:",
        priceLabel: "المبلغ:",
        nameLabel: "الاسم بالكامل",
        namePlaceholder: "أدخل اسمك بالكامل",
        phoneLabel: "رقم الهاتف",
        phonePlaceholder: "أدخل رقم هاتفك",
        emailLabel: "البريد الإلكتروني",
        emailPlaceholder: "أدخل بريدك الإلكتروني",
        paymentLabel: "طريقة الدفع",
        paymentPlaceholder: "اختر طريقة الدفع",
        cashOption: "نقدًا",
        bankOption: "تحويل بنكي",
        walletOption: "محفظة إلكترونية",
        bankTitle: "بيانات الحساب البنكي",
        walletTitle: "رقم المحفظة",
        proofLabel: "ارفع صورة إيصال التحويل",
        proofHint: "ارفع صورة واضحة لإيصال التحويل.",
        dateLabel: "تاريخ الدفع",
        confirmBtn: "تأكيد الحجز",
        submittingBtn: "جاري الإرسال...",
        confirmedBtn: "تم إرسال الحجز",
        noCourse: "لم يتم اختيار كورس",
        notAvailable: "غير متاح",
        completeFieldsError: "من فضلك أكمل جميع البيانات المطلوبة.",
        proofError: "من فضلك ارفع صورة إيصال التحويل.",
        imageError: "من فضلك ارفع صورة فقط.",
        sizeError: "حجم الصورة يجب ألا يتجاوز 1 ميجابايت.",
        serverError: "تعذر حفظ الحجز على السيرفر، راجع البيانات المدخلة.",
        loginRequired: "من فضلك سجل دخولك كطالب أولاً قبل تأكيد الحجز.",
        loginLinkText: "تسجيل الدخول",
        successMessage: "تم إرسال الحجز بنجاح، والدفع في انتظار المراجعة.",
        cashMessage: "تم إرسال الحجز بنجاح، وسيتم الدفع نقدًا عند الحضور."
    }
};

// ===== Course Display =====
function displayCourseDetails() {
    if (!selectedCourse) {
        if (courseName) courseName.textContent = translations[currentLanguage].noCourse;
        if (coursePrice) coursePrice.textContent = translations[currentLanguage].notAvailable;
        return;
    }

    const displayName =
        (currentLanguage === "ar" && selectedCourse.ar) ||
        selectedCourse.name ||
        selectedCourse.course ||
        selectedCourse.courseName ||
        selectedCourse;

    const price =
        selectedCourse.price ||
        selectedCourse.amount ||
        "";

    if (courseName) courseName.textContent = displayName;

    if (coursePrice) {
        coursePrice.textContent = price
            ? price + " EGP"
            : translations[currentLanguage].notAvailable;
    }
}

// ===== Language =====
function setLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;
    localStorage.setItem("artClassLanguage", language);

    const t = translations[language];

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };

    const setPlaceholder = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.placeholder = value;
    };

    [
        "homeBtn",
        "pageTitle",
        "pageDescription",
        "summaryTitle",
        "courseLabel",
        "priceLabel",
        "nameLabel",
        "phoneLabel",
        "emailLabel",
        "paymentLabel",
        "paymentPlaceholder",
        "cashOption",
        "bankOption",
        "walletOption",
        "bankTitle",
        "walletTitle",
        "proofLabel",
        "proofHint",
        "dateLabel"
    ].forEach(id => {
        if (t[id]) setText(id, t[id]);
    });

    setPlaceholder("customerName", t.namePlaceholder);
    setPlaceholder("customerPhone", t.phonePlaceholder);
    setPlaceholder("customerEmail", t.emailPlaceholder);

    if (languageText) {
        languageText.textContent = language === "en" ? "AR | EN" : "EN | AR";
    }

    if (confirmBtn) {
        confirmBtn.textContent = bookingCompleted
            ? t.confirmedBtn
            : t.confirmBtn;
    }

    if (walletNumber) {
        walletNumber.textContent = WALLET_NUMBER[language] || WALLET_NUMBER.en;
    }

    const bankAccountInfo = document.getElementById("bankAccountInfo");
    if (bankAccountInfo) {
        bankAccountInfo.textContent =
            BANK_ACCOUNT_DETAILS[language] || BANK_ACCOUNT_DETAILS.en;
    }

    displayCourseDetails();
}

if (languageBtn) {
    languageBtn.addEventListener("click", () => {
        setLanguage(currentLanguage === "en" ? "ar" : "en");
    });
}

// ===== Payment Method Details =====
function updatePaymentDetails() {
    if (!paymentMethod) return;

    const method = paymentMethod.value;

    const isBank = method === "Bank Transfer";
    const isWallet = method === "Electronic Wallet";

    if (bankDetails) bankDetails.hidden = !isBank;
    if (walletDetails) walletDetails.hidden = !isWallet;
    if (proofDetails) proofDetails.hidden = !(isBank || isWallet);

    if (paymentProof) {
        paymentProof.required = isBank || isWallet;
        paymentProof.value = "";
    }

    if (walletNumber) {
        walletNumber.textContent =
            WALLET_NUMBER[currentLanguage] || WALLET_NUMBER.en;
    }

    const bankAccountInfo = document.getElementById("bankAccountInfo");
    if (bankAccountInfo) {
        bankAccountInfo.textContent =
            BANK_ACCOUNT_DETAILS[currentLanguage] || BANK_ACCOUNT_DETAILS.en;
    }
}

if (paymentMethod) {
    paymentMethod.addEventListener("change", updatePaymentDetails);
}

// ===== Today's Date =====
if (paymentDate) {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    paymentDate.value = `${year}-${month}-${day}`;
}

// ===== Messages =====
function showMessage(text, success = false) {
    if (!message) return;

    message.textContent = text;
    message.style.color = success ? "#16a34a" : "#dc2626";
    message.style.padding = "15px";
    message.style.background = success ? "#dcfce7" : "#fee2e2";
    message.style.borderRadius = "12px";
}

// ===== Convert Image To Base64 =====
function readFileAsBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("File reading failed"));

        reader.readAsDataURL(file);
    });
}

function saveBookingLocally(bookingObj) {
    let bookings = JSON.parse(localStorage.getItem("myBookings")) || [];
    if (!Array.isArray(bookings)) {
        bookings = [];
    }
    bookings.unshift(bookingObj);
    localStorage.setItem("myBookings", JSON.stringify(bookings));
}

// ===== Check Active Session =====
async function loadCurrentUser() {
    try {
        const res = await fetch(`${API_BASE}/auth_me.php`, { credentials: "same-origin" });
        if (!res.ok) {
            currentUser = null;
            if (message) {
                const t = translations[currentLanguage];
                message.className = "auth-login-prompt";
                message.innerHTML = `${t.loginRequired} <a href="login.html?next=confirm.html">${t.loginLinkText}</a>`;
            }
            return;
        }
        const data = await res.json();
        currentUser = data.user || null;
        if (currentUser) {
            localStorage.setItem("artClassCurrentUser", JSON.stringify(currentUser));
            const nameInput = document.getElementById("customerName");
            const emailInput = document.getElementById("customerEmail");
            if (nameInput && !nameInput.value && currentUser.name) nameInput.value = currentUser.name;
            if (emailInput && !emailInput.value && currentUser.email) emailInput.value = currentUser.email;
        }
    } catch {
        currentUser = null;
    }
}

// ===== Submit Booking =====
if (confirmForm) {
    confirmForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (bookingCompleted) return;

        const t = translations[currentLanguage];

        if (!currentUser) {
            showMessage(t.loginRequired);
            setTimeout(() => {
                window.location.href = "login.html?next=confirm.html";
            }, 900);
            return;
        }

        if (!selectedCourse) {
            showMessage(t.noCourse);
            return;
        }

        const customerName =
            document.getElementById("customerName")?.value.trim() || "";

        const customerPhone =
            document.getElementById("customerPhone")?.value.trim() || "";

        const customerEmail =
            document.getElementById("customerEmail")?.value.trim() || "";

        const selectedPaymentMethod = paymentMethod?.value || "";
        const selectedPaymentDate = paymentDate?.value || "";

        if (
            !customerName ||
            !customerPhone ||
            !customerEmail ||
            !selectedPaymentMethod ||
            !selectedPaymentDate
        ) {
            showMessage(t.completeFieldsError);
            return;
        }

        let proofData = "";

        const requiresProof =
            selectedPaymentMethod === "Bank Transfer" ||
            selectedPaymentMethod === "Electronic Wallet";

        // ===== Validate Payment Screenshot =====
        if (requiresProof) {
            const file = paymentProof?.files?.[0];

            if (!file) {
                showMessage(t.proofError);
                return;
            }

            if (!file.type.startsWith("image/")) {
                showMessage(t.imageError);
                return;
            }

            if (file.size > 1024 * 1024) {
                showMessage(t.sizeError);
                return;
            }

            try {
                proofData = await readFileAsBase64(file);
            } catch {
                showMessage(t.imageError);
                return;
            }
        }

        const courseNameValue =
            selectedCourse.name ||
            selectedCourse.course ||
            selectedCourse.courseName ||
            selectedCourse;

        const numericCourseId = Number(
            selectedCourse.Course_ID ||
            selectedCourse.id ||
            sessionStorage.getItem("selectedCourseId") ||
            0
        );

        const isCash = selectedPaymentMethod === "Cash";

        const apiPayload = {
            Course_ID: Number.isInteger(numericCourseId) && numericCourseId > 0 ? numericCourseId : 0,
            Student_ID: Number(currentUser.id) || 0,
            name: customerName,
            email: customerEmail,
            phone: customerPhone,
            course: courseNameValue,
            paymentMethod: selectedPaymentMethod,
            paymentDate: selectedPaymentDate,
            paymentProof: proofData
        };

        if (confirmBtn) {
            confirmBtn.disabled = true;
            confirmBtn.textContent = t.submittingBtn;
        }

        try {
            const response = await fetch(`${API_BASE}/bookings.php`, {
                method: "POST",
                credentials: "same-origin",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(apiPayload)
            });

            let data = {};
            try {
                data = await response.json();
            } catch {
                data = {};
            }

            if (response.status === 401) {
                showMessage(t.loginRequired);
                if (confirmBtn) {
                    confirmBtn.disabled = false;
                    confirmBtn.textContent = t.confirmBtn;
                }
                setTimeout(() => {
                    window.location.href = "login.html?next=confirm.html";
                }, 900);
                return;
            }

            if (!response.ok) {
                showMessage(data.error || t.serverError);
                if (confirmBtn) {
                    confirmBtn.disabled = false;
                    confirmBtn.textContent = t.confirmBtn;
                }
                return;
            }

            const savedBooking = data.booking || {};
            const finalBooking = {
                ...savedBooking,
                amount: savedBooking.amount ?? selectedCourse.price ?? 0,
                price: savedBooking.amount ?? selectedCourse.price ?? 0,
                paymentMethod: savedBooking.payment_method || selectedPaymentMethod,
                paymentDate: savedBooking.payment_date || savedBooking.booking_date || selectedPaymentDate,
                paymentProof: savedBooking.payment_proof || "",
                status: savedBooking.status || "Pending Review"
            };

            saveBookingLocally(finalBooking);
            bookingCompleted = true;

            showMessage(
                isCash ? t.cashMessage : t.successMessage,
                true
            );

            if (confirmBtn) {
                confirmBtn.disabled = true;
                confirmBtn.textContent = t.confirmedBtn;
            }
        } catch (networkError) {
            console.error("Bookings API error:", networkError);
            showMessage(t.serverError);
            if (confirmBtn) {
                confirmBtn.disabled = false;
                confirmBtn.textContent = t.confirmBtn;
            }
        }
    });
}

// ===== Initial Load =====
setLanguage(currentLanguage);
updatePaymentDetails();
loadCurrentUser();