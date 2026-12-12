
// =================================
// 1. LIGHT / DARK MODE
// =================================

// Find the theme button
const themeToggle = document.getElementById("themeToggle");

// Check which theme was saved previously
const savedTheme = localStorage.getItem("websiteTheme");

// Apply the saved theme
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// Update the button icon
function updateThemeButton() {

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "☀️";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeToggle.textContent = "🌙";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }
}

// Set the correct icon when the page loads
updateThemeButton();

// Change theme when button is clicked
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    // Save the selected theme
    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("websiteTheme", "dark");

    } else {

        localStorage.setItem("websiteTheme", "light");

    }

    updateThemeButton();

});

// =================================
// 2. SHARE WEBSITE BUTTON
// =================================

const shareButton = document.getElementById("shareButton");

shareButton.addEventListener("click", async function () {

    const shareData = {
        title: "SocialHub",
        text: "Connect with us on all our social media platforms!",
        url: window.location.href
    };

    try {

        // Open the device's sharing menu when available
        if (navigator.share) {

            await navigator.share(shareData);

        } else {

            // Otherwise copy the website link
            await navigator.clipboard.writeText(
                window.location.href
            );

            alert("Website link copied successfully!");

        }

    } catch (error) {

        // Sharing was cancelled or failed
        if (error.name !== "AbortError") {
            alert("Unable to share the link. Please try again.");
        }

    }

});

// =================================
// 3. AUTOMATIC COPYRIGHT YEAR
// =================================

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();