(function () {
    var root = document.documentElement;
    var button = document.getElementById("themeToggle");
    var icon = document.getElementById("themeIcon");
    var label = document.getElementById("themeLabel");
    var preferenceKey = "portfolio-theme";
    var systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    var savedTheme = localStorage.getItem(preferenceKey);

    if (savedTheme === "light" || savedTheme === "dark") {
        root.dataset.theme = savedTheme;
    } else {
        root.removeAttribute("data-theme");
    }

    function currentTheme() {
        return root.dataset.theme || (systemTheme.matches ? "dark" : "light");
    }

    function updateButton() {
        var dark = currentTheme() === "dark";
        icon.textContent = dark ? "☀" : "☾";
        label.textContent = dark ? "Light" : "Dark";
        button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
        button.setAttribute("aria-pressed", String(dark));
    }

    button.addEventListener("click", function () {
        var nextTheme = currentTheme() === "dark" ? "light" : "dark";
        root.dataset.theme = nextTheme;
        localStorage.setItem(preferenceKey, nextTheme);
        updateButton();
    });

    systemTheme.addEventListener("change", function () {
        if (!localStorage.getItem(preferenceKey)) {
            updateButton();
        }
    });

    updateButton();
})();
