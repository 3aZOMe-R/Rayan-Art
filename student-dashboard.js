// ======================================
// ArtClass - Student Dashboard
// ======================================

// ===== Storage Keys =====
const TASKS_KEY = "artClassTasks";
const SUBMISSIONS_KEY = "artClassSubmissions";
const CURRENT_USER_KEY = "artClassCurrentUser";

// ===== Elements =====
const languageBtn = document.getElementById("languageBtn");
const studentNameElement = document.getElementById("studentName");

let currentLanguage =
    localStorage.getItem("artClassLanguage") || "en";

// ===== Current Student (PHP Session) =====
const API_BASE = "backend-php/api";
let currentStudent = {};
let studentName = "Student";
let studentEmail = "";

async function verifyStudentSession() {
    try {
        const res = await fetch(`${API_BASE}/auth_me.php`, { credentials: "same-origin" });
        if (!res.ok) {
            window.location.replace("login.html?next=student-dashboard.html");
            return false;
        }
        const data = await res.json();
        if (!data.user || data.user.role !== "student") {
            window.location.replace("login.html");
            return false;
        }
        currentStudent = data.user;
        studentName = currentStudent.name || "Student";
        studentEmail = (currentStudent.email || "").toLowerCase();
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentStudent));
        if (studentNameElement) studentNameElement.textContent = studentName;
        return true;
    } catch {
        window.location.replace("login.html");
        return false;
    }
}

async function loadStudentBookings() {
    try {
        const res = await fetch(`${API_BASE}/bookings.php`, { credentials: "same-origin" });
        if (!res.ok) return;
        const data = await res.json();
        const bookings = Array.isArray(data.bookings) ? data.bookings : [];

        const enrolledEl = document.querySelector(".stats-container .stat-card:nth-child(1) h2");
        if (enrolledEl) enrolledEl.textContent = bookings.length;

        const grid = document.querySelector("#courses .courses-grid");
        if (grid) {
            if (!bookings.length) {
                grid.innerHTML = `<p class="empty-state-msg">${currentLanguage === "ar" ? "لا توجد كورسات محجوزة حتى الآن." : "No booked courses yet."}</p>`;
            } else {
                grid.innerHTML = bookings.map(b => `
                    <div class="course-card">
                        <div class="course-icon">🎨</div>
                        <h4>${escapeHTML(currentLanguage === "ar" && b.course_ar ? b.course_ar : (b.course || "Course"))}</h4>
                        <p>${escapeHTML(b.status || "Pending Review")}</p>
                        <div class="progress-info"><span>${b.amount != null ? escapeHTML(b.amount) + " EGP" : ""}</span><span>${escapeHTML(b.booking_date || "")}</span></div>
                    </div>
                `).join("");
            }
        }
    } catch (err) {
        console.error("Failed to load student bookings:", err);
    }
}

// ===== Storage Helpers =====
function getTasks() {
    try {
        return JSON.parse(localStorage.getItem(TASKS_KEY)) || [];
    } catch {
        return [];
    }
}

function getSubmissions() {
    try {
        return JSON.parse(localStorage.getItem(SUBMISSIONS_KEY)) || [];
    } catch {
        return [];
    }
}

function saveSubmissions(submissions) {
    localStorage.setItem(
        SUBMISSIONS_KEY,
        JSON.stringify(submissions)
    );
}

// ===== Safe Text =====
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[char];
    });
}

// ===== Language System =====
const taskTranslations = {
    en: {
        task: "Task",
        course: "Course",
        instructions: "Instructions",
        dueDate: "Due Date",
        status: "Status",
        action: "Submit Work",
        chooseFile: "Choose File",
        submit: "Upload Submission",
        submitted: "Submitted",
        pending: "Not Submitted",
        noTasks: "No tasks assigned yet.",
        noFile: "Please choose a file first.",
        fileTooLarge: "File size must not exceed 1 MB.",
        uploadSuccess: "Your work was submitted successfully.",
        uploadError: "Could not save the file. Please try a smaller file.",
        fileName: "Selected file"
    },

    ar: {
        task: "التكليف",
        course: "الكورس",
        instructions: "التعليمات",
        dueDate: "تاريخ التسليم",
        status: "الحالة",
        action: "تسليم العمل",
        chooseFile: "اختر ملفًا",
        submit: "إرسال التكليف",
        submitted: "تم التسليم",
        pending: "لم يتم التسليم",
        noTasks: "لا توجد تكليفات حتى الآن.",
        noFile: "من فضلك اختر ملفًا أولاً.",
        fileTooLarge: "حجم الملف يجب ألا يزيد عن 1 ميجابايت.",
        uploadSuccess: "تم إرسال عملك بنجاح.",
        uploadError: "تعذر حفظ الملف. جرّب ملفًا أصغر.",
        fileName: "الملف المختار"
    }
};

function setLanguage(lang) {
    currentLanguage = lang;

    document.documentElement.lang = lang;
    document.documentElement.dir =
        lang === "ar" ? "rtl" : "ltr";

    // Translate page elements
    document.querySelectorAll("[data-en][data-ar]").forEach(element => {
        // Keep the icons inside sidebar links
        if (element.classList.contains("nav-link")) {
            const spans = element.querySelectorAll("span");

            if (spans.length > 1) {
                spans[spans.length - 1].textContent =
                    element.getAttribute(`data-${lang}`);
            }

            return;
        }

        element.textContent =
            element.getAttribute(`data-${lang}`);
    });

    if (languageBtn) {
        languageBtn.textContent =
            lang === "ar" ? "🌐 EN | AR" : "🌐 AR | EN";
    }

    const logoutButton = document.getElementById("logoutBtn");
    if (logoutButton) {
        logoutButton.textContent = lang === "ar" ? "🚪 تسجيل الخروج" : "🚪 Logout";
    }

    localStorage.setItem("artClassLanguage", lang);

    renderTasks();
}

// ===== Language Button =====
if (languageBtn) {
    languageBtn.addEventListener("click", function () {
        const newLanguage =
            currentLanguage === "ar" ? "en" : "ar";

        setLanguage(newLanguage);
    });
}

// ===== Render Tasks =====
function renderTasks() {
    const table = document.querySelector("#tasks table");

    if (!table) return;

    const t = taskTranslations[currentLanguage];

    // Update table headings
    const thead = table.querySelector("thead");

    if (thead) {
        thead.innerHTML = `
            <tr>
                <th>${t.task}</th>
                <th>${t.course}</th>
                <th>${t.instructions}</th>
                <th>${t.dueDate}</th>
                <th>${t.status}</th>
                <th>${t.action}</th>
            </tr>
        `;
    }

    const tbody = table.querySelector("tbody");

    if (!tbody) return;

    const tasks = getTasks();
    const submissions = getSubmissions();

    tbody.innerHTML = "";

    if (tasks.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-tasks">
                    ${t.noTasks}
                </td>
            </tr>
        `;

        updatePendingCount(0);
        return;
    }

    let pendingCount = 0;

    tasks.forEach(task => {
        const submission = submissions.find(item =>
            item.taskId === task.id &&
            (item.studentEmail || "").toLowerCase() === studentEmail
        );

        const isSubmitted = Boolean(submission);

        if (!isSubmitted) {
            pendingCount++;
        }

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(task.title)}</td>

            <td>${escapeHTML(task.course)}</td>

            <td>${escapeHTML(task.instructions || "-")}</td>

            <td>${escapeHTML(task.dueDate || "-")}</td>

            <td>
                <span class="status ${isSubmitted ? "completed" : "pending"}">
                    ${isSubmitted ? t.submitted : t.pending}
                </span>
            </td>

            <td>
                ${
                    isSubmitted
                    ? `<span class="submission-done">${t.submitted}</span>`
                    : `
                        <div class="task-upload">
                            <input
                                type="file"
                                id="file-${escapeHTML(task.id)}"
                                class="task-file-input"
                                accept="image/*,.pdf,.doc,.docx"
                            >

                            <button
                                type="button"
                                class="submit-task-btn"
                                data-task-id="${escapeHTML(task.id)}"
                            >
                                ${t.submit}
                            </button>
                        </div>
                    `
                }
            </td>
        `;

        tbody.appendChild(row);
    });

    updatePendingCount(pendingCount);

    // Attach submit events
    document.querySelectorAll(".submit-task-btn").forEach(button => {
        button.addEventListener("click", function () {
            submitTask(this.dataset.taskId);
        });
    });
}

// ===== Update Pending Tasks Number =====
function updatePendingCount(count) {
    const pendingNumber = document.querySelector(
        ".stats-container .stat-card:nth-child(3) h2"
    );

    if (pendingNumber) {
        pendingNumber.textContent = count;
    }
}

// ===== Submit Task =====
function submitTask(taskId) {
    const t = taskTranslations[currentLanguage];

    const fileInput = document.getElementById(`file-${taskId}`);

    if (!fileInput || !fileInput.files.length) {
        alert(t.noFile);
        return;
    }

    const file = fileInput.files[0];

    // Limit file size to 1 MB for localStorage demo
    if (file.size > 1024 * 1024) {
        alert(t.fileTooLarge);
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {
        try {
            const tasks = getTasks();

            const selectedTask = tasks.find(task =>
                String(task.id) === String(taskId)
            );

            if (!selectedTask) {
                alert(t.uploadError);
                return;
            }

            const submissions = getSubmissions();

            // Prevent duplicate submission for the same task
            const existingIndex = submissions.findIndex(item =>
                item.taskId === selectedTask.id &&
                (item.studentEmail || "").toLowerCase() === studentEmail
            );

            const newSubmission = {
                id: Date.now().toString(),
                taskId: selectedTask.id,
                taskTitle: selectedTask.title,
                course: selectedTask.course,
                studentName: studentName,
                studentEmail: studentEmail,
                fileName: file.name,
                fileData: reader.result,
                submittedAt: new Date().toLocaleString(),
                status: "Submitted"
            };

            if (existingIndex >= 0) {
                submissions[existingIndex] = newSubmission;
            } else {
                submissions.push(newSubmission);
            }

            saveSubmissions(submissions);

            alert(t.uploadSuccess);

            renderTasks();

        } catch (error) {
            console.error(error);
            alert(t.uploadError);
        }
    };

    reader.onerror = function () {
        alert(t.uploadError);
    };

    reader.readAsDataURL(file);
}

// ===== Initialize Dashboard =====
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

(async () => {
    const ok = await verifyStudentSession();
    if (!ok) return;
    setLanguage(currentLanguage);
    renderTasks();
    await loadStudentBookings();
})();