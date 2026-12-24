// =======================================
// ArtClass - My Bookings Page
// =======================================

"use strict";

document.addEventListener("DOMContentLoaded", function () {
    const API_BASE = "backend-php/api";

    const bookingsContainer = document.getElementById("bookingsContainer");
    const emptyMessage = document.getElementById("emptyMessage");
    const languageBtn = document.getElementById("languageBtn");
    const languageText = document.getElementById("languageText");
    const adminLink = document.querySelector(".admin-link");

    const translations = {
        en: {
            home: "Home",
            courses: "Courses",
            booking: "Booking",
            myBookings: "My Bookings",
            adminDashboard: "Admin Dashboard",
            pageTitle: "My Bookings",
            pageDescription: "Here you can view all your booked courses.",
            emptyMessage: "You don't have any bookings yet.",
            price: "Amount",
            name: "Student Name",
            phone: "Phone",
            email: "Email",
            bookingNumber: "Booking Number",
            paymentMethod: "Payment Method",
            paymentDate: "Payment Date",
            paymentStatus: "Payment Status",
            verified: "Verified",
            rejected: "Rejected",
            payOnArrival: "Pay on Arrival",
            pendingReview: "Pending Review",
            status: "Booking Status",
            cash: "Cash",
            bankTransfer: "Bank Transfer",
            wallet: "Electronic Wallet",
            confirmed: "Confirmed",
            pending: "Pending Review",
            cancelled: "Cancelled",
            notAvailable: "Not available",
            unknownCourse: "Unknown Course",
            proof: "Payment Receipt",
            noProof: "No receipt uploaded",
            delete: "Delete Booking",
            confirmDelete: "Are you sure you want to delete this booking?",
            deleteError: "Could not delete booking on server."
        },
        ar: {
            home: "الرئيسية",
            courses: "الكورسات",
            booking: "الحجز",
            myBookings: "حجوزاتي",
            adminDashboard: "لوحة تحكم الأدمن",
            pageTitle: "حجوزاتي",
            pageDescription: "هنا يمكنك مشاهدة جميع الكورسات التي قمت بحجزها.",
            emptyMessage: "ليس لديك أي حجوزات حتى الآن.",
            price: "المبلغ",
            name: "اسم الطالب",
            phone: "رقم الهاتف",
            email: "البريد الإلكتروني",
            bookingNumber: "رقم الحجز",
            paymentMethod: "طريقة الدفع",
            paymentDate: "تاريخ الدفع",
            paymentStatus: "حالة الدفع",
            verified: "تم التحقق",
            rejected: "مرفوض",
            payOnArrival: "الدفع عند الحضور",
            pendingReview: "قيد المراجعة",
            status: "حالة الحجز",
            cash: "نقدًا",
            bankTransfer: "تحويل بنكي",
            wallet: "محفظة إلكترونية",
            confirmed: "تم التأكيد",
            pending: "قيد المراجعة",
            cancelled: "ملغي",
            notAvailable: "غير متاح",
            unknownCourse: "كورس غير معروف",
            proof: "إثبات الدفع",
            noProof: "لم يتم رفع إيصال",
            delete: "حذف الحجز",
            confirmDelete: "هل أنت متأكد أنك تريد حذف هذا الحجز؟",
            deleteError: "تعذر حذف الحجز من السيرفر."
        }
    };

    let currentLanguage = localStorage.getItem("artClassLanguage") || "en";
    if (!translations[currentLanguage]) currentLanguage = "en";

    let bookings = [];

    async function ensureAuthenticated() {
        try {
            const res = await fetch(`${API_BASE}/auth_me.php`, { credentials: "same-origin" });
            if (!res.ok) {
                window.location.replace("login.html?next=my-bookings.html");
                return null;
            }
            const data = await res.json();
            if (adminLink) {
                adminLink.style.display = data.user?.role === "admin" ? "" : "none";
            }
            return data.user || null;
        } catch {
            return null;
        }
    }

    async function loadBookingsFromServer() {
        const user = await ensureAuthenticated();
        if (!user) return;

        try {
            const response = await fetch(`${API_BASE}/bookings.php`, {
                credentials: "same-origin"
            });

            if (response.status === 401) {
                window.location.replace("login.html?next=my-bookings.html");
                return;
            }

            const data = await response.json();
            if (response.ok && Array.isArray(data.bookings)) {
                bookings = data.bookings.map(item => ({
                    ...item,
                    paymentMethod: item.payment_method || "",
                    paymentDate: item.payment_date || item.booking_date || "",
                    paymentProof: item.payment_proof || "",
                    paymentStatus: item.payment_status || ""
                }));
                displayBookings();
            }
        } catch (error) {
            console.error("Could not load bookings from PHP API:", error);
            bookings = [];
            displayBookings();
        }
    }

    function setLanguage(language) {
        currentLanguage = translations[language] ? language : "en";
        localStorage.setItem("artClassLanguage", currentLanguage);

        document.documentElement.lang = currentLanguage;
        document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

        document.querySelectorAll("[data-i18n]").forEach(function (element) {
            const key = element.getAttribute("data-i18n");
            if (translations[currentLanguage][key]) {
                element.textContent = translations[currentLanguage][key];
            }
        });

        if (languageText) {
            languageText.textContent = currentLanguage === "en" ? "AR | EN" : "EN | AR";
        }

        document.title = currentLanguage === "ar"
            ? "ArtClass - حجوزاتي"
            : "ArtClass - My Bookings";

        displayBookings();
    }

    async function deleteBooking(index) {
        const t = translations[currentLanguage];
        if (!window.confirm(t.confirmDelete)) return;

        const target = bookings[index];
        if (!target || !target.id) return;

        try {
            const res = await fetch(`${API_BASE}/bookings.php?id=${encodeURIComponent(target.id)}`, {
                method: "DELETE",
                credentials: "same-origin"
            });

            if (!res.ok) {
                alert(t.deleteError);
                return;
            }

            bookings.splice(index, 1);
            displayBookings();
        } catch (err) {
            console.error("Could not delete booking:", err);
            alert(t.deleteError);
        }
    }

    function displayBookings() {
        if (!bookingsContainer || !emptyMessage) return;

        const t = translations[currentLanguage];
        bookingsContainer.innerHTML = "";

        if (bookings.length === 0) {
            emptyMessage.style.display = "block";
            return;
        }

        emptyMessage.style.display = "none";

        bookings.forEach(function (booking, index) {
            const card = document.createElement("div");
            card.className = "booking-card";

            const addLine = (label, value) => {
                const p = document.createElement("p");
                p.textContent = `${label}: ${value}`;
                card.appendChild(p);
            };

            addLine(t.bookingNumber, booking.id || index + 1);

            const title = document.createElement("h3");
            title.textContent = (currentLanguage === "ar" && booking.course_ar)
                ? booking.course_ar
                : (booking.course || t.unknownCourse);
            card.appendChild(title);

            const amount = booking.amount ?? booking.price;
            addLine(t.price, amount != null ? `${amount} EGP` : t.notAvailable);
            addLine(t.name, booking.name || t.notAvailable);
            addLine(t.phone, booking.phone || t.notAvailable);
            addLine(t.email, booking.email || t.notAvailable);

            const rawMethod = booking.paymentMethod || booking.payment_method || "";
            const methodText = rawMethod === "Cash"
                ? t.cash
                : rawMethod === "Bank Transfer"
                    ? t.bankTransfer
                    : rawMethod === "Electronic Wallet"
                        ? t.wallet
                        : (rawMethod || t.notAvailable);
            addLine(t.paymentMethod, methodText);
            addLine(t.paymentDate, booking.paymentDate || booking.booking_date || t.notAvailable);

            if (booking.paymentStatus) {
                const rawPayStatus = String(booking.paymentStatus).toLowerCase();
                const payStatusText = rawPayStatus === "verified"
                    ? t.verified
                    : rawPayStatus === "rejected"
                        ? t.rejected
                        : rawPayStatus === "pay on arrival"
                            ? t.payOnArrival
                            : rawPayStatus === "pending review"
                                ? t.pendingReview
                                : booking.paymentStatus;
                addLine(t.paymentStatus, payStatusText);
            }

            const proofSection = document.createElement("div");
            proofSection.className = "booking-proof";

            const proofTitle = document.createElement("h4");
            proofTitle.textContent = t.proof;
            proofSection.appendChild(proofTitle);

            if (booking.paymentProof) {
                const proofImage = document.createElement("img");
                proofImage.src = booking.paymentProof;
                proofImage.alt = t.proof;
                proofImage.className = "booking-proof-image";
                proofSection.appendChild(proofImage);
            } else {
                const noProof = document.createElement("p");
                noProof.textContent = t.noProof;
                proofSection.appendChild(noProof);
            }
            card.appendChild(proofSection);

            const rawStatus = String(booking.status || "").toLowerCase();
            const statusText = rawStatus === "confirmed"
                ? t.confirmed
                : rawStatus === "cancelled"
                    ? t.cancelled
                    : t.pending;
            addLine(t.status, statusText);

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "🗑️ " + t.delete;
            deleteButton.addEventListener("click", function () {
                deleteBooking(index);
            });
            card.appendChild(deleteButton);

            bookingsContainer.appendChild(card);
        });
    }

    if (languageBtn) {
        languageBtn.addEventListener("click", function () {
            setLanguage(currentLanguage === "en" ? "ar" : "en");
        });
    }

    setLanguage(currentLanguage);
    loadBookingsFromServer();
});
