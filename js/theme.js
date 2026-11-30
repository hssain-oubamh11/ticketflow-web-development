function updateThemeButton(isDark) {
    const themeButton = document.getElementById("theme-toggle");
    if (isDark) {
        themeButton.textContent = "\u2600\uFE0F Mode Clair";
    } else {
        themeButton.textContent = "\u{1F319} Mode Sombre";
    }
}

// 2. Basculer entre les deux thèmes
function toggleTheme() {
    const isDark = document.body.classList.toggle("dark-mode");
    updateThemeButton(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");

}

// 3. Charger le thème enregistré
function loadTheme() {
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme === "dark";
    document.body.classList.toggle("dark-mode", isDark);
    updateThemeButton(isDark);
}

//4. Initialisation
document.addEventListener("DOMContentLoaded", function () {
    loadTheme();
    const themeButton = document.getElementById("theme-toggle");
    themeButton.addEventListener("click", toggleTheme);
});