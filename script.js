
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // PASSWORD VISIBILITY
    // =========================

    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");
    const eyeIcon = document.getElementById("eyeIcon");

    togglePassword.addEventListener("click", () => {

        const isPassword = passwordInput.type === "password";

        passwordInput.type = isPassword ? "text" : "password";

        eyeIcon.textContent = isPassword ? "◎" : "◉";

        togglePassword.setAttribute(
            "aria-label",
            isPassword ? "Hide password" : "Show password"
        );

    });


    // =========================
    // THEME SWITCHING
    // =========================

    const themeToggle = document.getElementById("themeToggle");

    const themes = [
        "system",
        "light",
        "dark",
        "true-dark",
        "light-blue",
        "dark-blue"
    ];

    let currentTheme = localStorage.getItem("tutaTheme") || "system";


    function applyTheme(theme) {

        document.body.classList.remove(
            "dark-mode",
            "true-dark",
            "light-blue",
            "dark-blue"
        );

        if (theme === "system") {

            if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
                document.body.classList.add("dark-mode");
            }

        } else if (theme === "dark") {

            document.body.classList.add("dark-mode");

        } else if (theme !== "light") {

            document.body.classList.add(theme);

        }

        themeToggle.textContent =
            "Theme: " + theme.replace("-", " ").replace(/\b\w/g, letter => letter.toUpperCase());

        localStorage.setItem("tutaTheme", theme);

    }


    applyTheme(currentTheme);


    themeToggle.addEventListener("click", () => {

        const currentIndex = themes.indexOf(currentTheme);

        currentTheme = themes[(currentIndex + 1) % themes.length];

        applyTheme(currentTheme);

    });


    // Update system theme when the device setting changes
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

    systemTheme.addEventListener("change", () => {

        if (currentTheme === "system") {
            applyTheme("system");
        }

    });


    // =========================
    // LOGIN FORM
    // =========================

    const loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!loginForm.checkValidity()) {
            loginForm.reportValidity();
            return;
        }

        alert("This is a frontend demonstration. No account was created or authenticated.");

    });


    // =========================
    // PLACEHOLDER LINKS
    // =========================

    const signupLink = document.getElementById("signupLink");
    const recoveryLink = document.getElementById("recoveryLink");

    signupLink.addEventListener("click", (event) => {
        event.preventDefault();
        alert("Sign-up is not available in this frontend demonstration.");
    });

    recoveryLink.addEventListener("click", (event) => {
        event.preventDefault();
        alert("Account recovery is not available in this frontend demonstration.");
    });

});
