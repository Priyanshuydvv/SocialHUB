
/* ==============================
   1. SELECT HTML ELEMENTS
================================ */

const themeToggle = document.getElementById("theme-toggle");
const currentDate = document.getElementById("current-date");
const toast = document.getElementById("toast");


/* ==============================
   2. DISPLAY CURRENT DATE
================================ */

const today = new Date();

currentDate.textContent = today.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
});


/* ==============================
   3. DARK / LIGHT THEME
================================ */

const savedTheme = localStorage.getItem("socialhub-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    const isDark = document.body.classList.contains("dark-theme");

    localStorage.setItem(
        "socialhub-theme",
        isDark ? "dark" : "light"
    );

    themeToggle.innerHTML = isDark
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';

});


/* ==============================
   4. TOAST NOTIFICATION FUNCTION
================================ */

let toastTimer;

function showToast(message) {

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);

}


/* ==============================
   5. CREATE CONTENT BUTTONS
================================ */

const createButtons = [
    document.getElementById("create-post"),
    document.getElementById("content-create"),
    document.getElementById("start-content")
];

createButtons.forEach(button => {

    button.addEventListener("click", () => {
        showToast("Content creation workspace is coming soon!");
    });

});


/* ==============================
   6. CONNECT SOCIAL ACCOUNT
================================ */

document.getElementById("connect-account")
    .addEventListener("click", () => {

        showToast(
            "Account connection will be available after platform API integration."
        );

    });


/* ==============================
   7. ACCOUNT MANAGEMENT BUTTONS
================================ */

const manageButtons = document.querySelectorAll(".manage-button");

manageButtons.forEach(button => {

    if (button.id === "view-schedule") {
        return;
    }

    button.addEventListener("click", () => {
        showToast("Account management is part of the next development phase.");
    });

});


/* ==============================
   8. SCHEDULE BUTTON
================================ */

document.getElementById("view-schedule")
    .addEventListener("click", () => {

        showToast("Full scheduling calendar is coming soon!");

    });


/* ==============================
   9. HELP BUTTON
================================ */

document.getElementById("help-button")
    .addEventListener("click", () => {

        showToast(
            "SocialHub brings your social media workflow together."
        );

    });


/* ==============================
   10. NOTIFICATION BUTTON
================================ */

document.querySelector(".notification-button")
    .addEventListener("click", () => {

        showToast("You're all caught up!");

    });


/* ==============================
   11. SIDEBAR NAVIGATION
================================ */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


/* ==============================
   12. ANALYTICS PERIOD
================================ */

document.getElementById("analytics-period")
    .addEventListener("change", (event) => {

        showToast(
            "Selected period: " + event.target.value +
            ". Demo analytics are illustrative."
        );

    });


/* ==============================
   13. SETTINGS
================================ */

document.getElementById("settings-link")
    .addEventListener("click", () => {

        showToast("Workspace settings are coming soon.");

    });

