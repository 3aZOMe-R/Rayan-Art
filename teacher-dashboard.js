
// ======================================
// ArtClass - Teacher Dashboard
// Tasks & Student Submissions
// ======================================

// ===== Storage Keys =====
const TASKS_KEY = "artClassTasks";
const SUBMISSIONS_KEY = "artClassSubmissions";

// ===== Elements =====
const languageBtn = document.getElementById("languageBtn");
const taskForm = document.getElementById("taskForm");
const teacherNameElement = document.getElementById("teacherName");

let currentLanguage =
    localStorage.getItem("artClassLanguage") || "en";

const API_BASE = "backend-php/api";
let teacherBookings = [];

async function verifyTeacherSession() {
    try {
        const res = await fetch(`${API_BASE}/auth_me.php`, { credentials: "same-origin" });
        if (!res.ok) {
            window.location.replace("login.html?next=teacher-dashboard.html");
            return false;
        }
        const data = await res.json();
        if (!data.user || data.user.role !== "teacher") {
            window.location.replace("login.html");
            return false;
        }
        localStorage.setItem("artClassCurrentUser", JSON.stringify(data.user));
        if (teacherNameElement) teacherNameElement.textContent = data.user.name || "Teacher";
        return true;
    } catch {
        window.location.replace("login.html");
        return false;
    }
}

async function loadTeacherBookings() {
    try {
        const res = await fetch(`${API_BASE}/bookings.php`, { credentials: "same-origin" });
        if (!res.ok) return;
        const data = await res.json();
        teacherBookings = Array.isArray(data.bookings) ? data.bookings : [];

        const tbody = document.getElementById("studentsTable");
        if (tbody) {
            if (!teacherBookings.length) {
                tbody.innerHTML = `<tr><td colspan="3">${currentLanguage === "ar" ? "لا توجد بيانات للطلاب حتى الآن." : "No student data available yet."}</td></tr>`;
            } else {
                tbody.innerHTML = teacherBookings.map(b => `
                    <tr>
                        <td>${escapeHTML(b.name || "—")}<br><small>${escapeHTML(b.email || "")}</small></td>
                        <td>${escapeHTML(currentLanguage === "ar" && b.course_ar ? b.course_ar : (b.course || "—"))}</td>
                        <td>${escapeHTML(b.status || "Pending Review")}</td>
                    </tr>
                `).join("");
            }
        }
        updateStats();
    } catch (err) {
        console.error("Failed to load teacher bookings:", err);
    }
}

// ===== Storage Helpers =====

function getTasks() {
    try {
        let tasks = JSON.parse(localStorage.getItem(TASKS_KEY));

        if (!Array.isArray(tasks)) {
            tasks = JSON.parse(
                localStorage.getItem("teacherTasks")
            ) || [];

            localStorage.setItem(
                TASKS_KEY,
                JSON.stringify(tasks)
            );
        }

        return tasks;
    } catch {
        return [];
    }
}

function saveTasks(tasks) {
    localStorage.setItem(
        TASKS_KEY,
        JSON.stringify(tasks)
    );
}

function getSubmissions() {
    try {
        const submissions = JSON.parse(
            localStorage.getItem(SUBMISSIONS_KEY)
        );

        return Array.isArray(submissions) ? submissions : [];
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

// ===== Translations =====

const translations = {
    en: {
        task: "Task",
        course: "Course",
        instructions: "Instructions",
        dueDate: "Due Date",
        action: "Action",
        delete: "Delete",

        noTasks: "No tasks created yet.",

        student: "Student",
        file: "Submitted File",
        date: "Submission Date",
        status: "Status",

        review: "Mark as Reviewed",
        reviewed: "Reviewed",
        submitted: "Submitted",

        noSubmissions: "No student submissions yet.",

        taskAdded: "Task added successfully!",
        fillFields: "Please fill in all fields.",

        deleteConfirm: "Are you sure you want to delete this task?",

        openFile: "Open File",
        noFile: "File not available."
    },

    ar: {
        task: "التكليف",
        course: "الكورس",
        instructions: "التعليمات",
        dueDate: "تاريخ التسليم",
        action: "الإجراء",
        delete: "حذف",

        noTasks: "لا توجد تكليفات حتى الآن.",

        student: "الطالب",
        file: "الملف المرسل",
        date: "تاريخ التسليم",
        status: "الحالة",

        review: "تمت المراجعة",
        reviewed: "تمت المراجعة",
        submitted: "تم التسليم",

        noSubmissions: "لا توجد تسليمات من الطلاب حتى الآن.",

        taskAdded: "تم إضافة التكليف بنجاح!",
        fillFields: "من فضلك املأ جميع البيانات.",

        deleteConfirm: "هل أنت متأكد من حذف هذا التكليف؟",

        openFile: "فتح الملف",
        noFile: "الملف غير متاح."
    }
};

function t(key) {
    return translations[currentLanguage][key] || key;
}

// ===== Language System =====

function setLanguage(lang) {

    currentLanguage = lang;

    document.documentElement.lang = lang;

    document.documentElement.dir =
        lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-en][data-ar]")
        .forEach(element => {

            if (element.classList.contains("nav-link")) {

                const spans = element.querySelectorAll("span");

                if (spans.length > 1) {
                    spans[spans.length - 1].textContent =
                        element.getAttribute(`data-${lang}`);
                }

            } else {

                element.textContent =
                    element.getAttribute(`data-${lang}`);
            }
        });

    document.querySelectorAll("[data-placeholder-en][data-placeholder-ar]")
        .forEach(element => {
            element.placeholder =
                element.getAttribute(`data-placeholder-${lang}`);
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
    renderSubmissions();
}

// ===== Language Button =====

if (languageBtn) {

    languageBtn.addEventListener("click", () => {

        setLanguage(
            currentLanguage === "ar" ? "en" : "ar"
        );

    });

}

// ===== Create New Task =====

if (taskForm) {

    taskForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const title =
            document.getElementById("taskTitle").value.trim();

        const course =
            document.getElementById("taskCourse").value.trim();

        const instructions =
            document.getElementById("taskInstructions").value.trim();

        const dueDate =
            document.getElementById("taskDueDate").value;

        if (!title || !course || !instructions || !dueDate) {

            alert(t("fillFields"));
            return;

        }

        const tasks = getTasks();

        const newTask = {

            id: Date.now().toString(),

            title: title,

            course: course,

            instructions: instructions,

            dueDate: dueDate,

            createdAt: new Date().toISOString()

        };

        tasks.push(newTask);

        saveTasks(tasks);

        taskForm.reset();

        renderTasks();

        alert(t("taskAdded"));

    });

}

function updateStats() {
    const tasks = getTasks();
    const submissions = getSubmissions();

    const studentEmails = new Set([
        ...submissions.map(s => String(s.studentEmail || "").toLowerCase()).filter(Boolean),
        ...teacherBookings.map(b => String(b.email || "").toLowerCase()).filter(Boolean)
    ]);

    const studentCountEl = document.getElementById("studentCount");
    const taskCountEl = document.getElementById("taskCount");
    const submissionCountEl = document.getElementById("submissionCount");

    if (studentCountEl) studentCountEl.textContent = studentEmails.size;
    if (taskCountEl) taskCountEl.textContent = tasks.length;
    if (submissionCountEl) submissionCountEl.textContent = submissions.length;
}

// ===== Render Teacher Tasks =====

function renderTasks() {
    updateStats();

    const table = document.getElementById("tasksTable");

    if (!table) return;

    // يدعم وجود tbody داخل table أو كون العنصر نفسه tbody
    const tbody = table.tagName === "TBODY"
        ? table
        : table.querySelector("tbody");

    if (!tbody) return;

    const tasks = getTasks();

    tbody.innerHTML = "";

    if (tasks.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="5">${t("noTasks")}</td>
            </tr>
        `;

        return;
    }

    tasks.forEach(task => {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${escapeHTML(task.title)}</td>

            <td>${escapeHTML(task.course)}</td>

            <td>${escapeHTML(task.instructions)}</td>

            <td>${escapeHTML(task.dueDate)}</td>

            <td>

                <button
                    type="button"
                    class="delete-task-btn"
                    data-task-id="${escapeHTML(task.id)}">

                    ${t("delete")}

                </button>

            </td>

        `;

        tbody.appendChild(row);

    });

}

// ===== Delete Task =====

document.addEventListener("click", function(event) {

    const button = event.target.closest(".delete-task-btn");

    if (!button) return;

    if (!confirm(t("deleteConfirm"))) return;

    const taskId = button.dataset.taskId;

    const updatedTasks = getTasks().filter(
        task => String(task.id) !== String(taskId)
    );

    saveTasks(updatedTasks);

    renderTasks();

});

// ===== Render Student Submissions =====

function renderSubmissions() {
    updateStats();

    const table = document.getElementById("submissionsTable");

    if (!table) return;

    const tbody = table.tagName === "TBODY"
        ? table
        : table.querySelector("tbody");

    if (!tbody) return;

    const submissions = getSubmissions();

    tbody.innerHTML = "";

    if (submissions.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="5">
                    ${t("noSubmissions")}
                </td>
            </tr>
        `;

        return;
    }

    submissions.forEach(submission => {

        const row = document.createElement("tr");

        const statusText =
            submission.status === "Reviewed"
                ? t("reviewed")
                : t("submitted");

        const fileLink = submission.fileData

            ? `
                <a
                    href="${escapeHTML(submission.fileData)}"
                    target="_blank"
                    rel="noopener noreferrer">

                    ${escapeHTML(submission.fileName || t("file"))}

                </a>

                <br>

                <a
                    href="${escapeHTML(submission.fileData)}"
                    download="${escapeHTML(submission.fileName || "student-work")}">

                    ${t("openFile")}

                </a>
            `

            : t("noFile");

        row.innerHTML = `

            <td>
                ${escapeHTML(submission.studentName || "-")}
            </td>

            <td>
                ${escapeHTML(submission.taskTitle || "-")}
            </td>

            <td>
                ${fileLink}
            </td>

            <td>
                ${escapeHTML(submission.submittedAt || "-")}
            </td>

            <td>

                <span class="submission-status">
                    ${statusText}
                </span>

                ${
                    submission.status === "Reviewed"
                        ? ""
                        : `
                            <button
                                type="button"
                                class="review-submission-btn"
                                data-submission-id="${escapeHTML(submission.id)}">

                                ${t("review")}

                            </button>
                        `
                }

            </td>

        `;

        tbody.appendChild(row);

    });

}

// ===== Mark Submission as Reviewed =====

document.addEventListener("click", function(event) {

    const button = event.target.closest(
        ".review-submission-btn"
    );

    if (!button) return;

    const submissionId = button.dataset.submissionId;

    const submissions = getSubmissions();

    const submission = submissions.find(
        item => String(item.id) === String(submissionId)
    );

    if (!submission) return;

    submission.status = "Reviewed";

    saveSubmissions(submissions);

    renderSubmissions();

});

// ===== Automatic Updates Between Tabs =====

// عندما يرسل الطالب تكليفاً من تبويب آخر
window.addEventListener("storage", function(event) {

    if (
        event.key === SUBMISSIONS_KEY ||
        event.key === TASKS_KEY
    ) {

        renderTasks();

        renderSubmissions();

    }

});

// ===== Initialize Dashboard =====
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
        try {
            await fetch(`${API_BASE}/auth_logout.php`, { method: "POST", credentials: "same-origin" });
        } catch (_) {}
        localStorage.removeItem("artClassCurrentUser");
        window.location.replace("login.html");
    });
}

(async () => {
    const ok = await verifyTeacherSession();
    if (!ok) return;
    setLanguage(currentLanguage);
    renderTasks();
    renderSubmissions();
    await loadTeacherBookings();
})();
