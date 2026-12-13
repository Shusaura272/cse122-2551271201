"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("theme-toggle");
    const statusText = document.getElementById("theme-status");

    const STORAGE_KEY = "cse122_ex22_theme";
    const DARK_CLASS = "dark-theme";
    const LIGHT_CLASS = "light-theme";
    const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    /**
     * Reads saved user theme preference from localStorage safely.
     * @returns {"dark"|"light"|null}
     */
    function getSavedTheme() {
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY);
            if (saved === "dark" || saved === "light") {
                return saved;
            }
        } catch {
            // Ignore storage access errors in private browsing mode
        }
        return null;
    }

    /**
     * Saves user theme preference to localStorage safely.
     * @param {"dark"|"light"} theme
     */
    function saveTheme(theme) {
        try {
            window.localStorage.setItem(STORAGE_KEY, theme);
        } catch {
            // Ignore storage quota or access errors
        }
    }

    /**
     * Applies either dark or light theme classes, ARIA state, and status text.
     * @param {boolean} isDark
     */
    function applyTheme(isDark) {
        document.body.classList.toggle(DARK_CLASS, isDark);
        document.body.classList.toggle(LIGHT_CLASS, !isDark);

        toggleBtn.setAttribute("aria-checked", String(isDark));
        statusText.textContent = isDark
            ? "Đây là giao diện ở chế độ TỐI (đang bật)."
            : "Đây là giao diện ở chế độ SÁNG (đang bật).";
    }

    /**
     * Toggles between Dark and Light mode and persists the selection.
     */
    function handleToggleTheme() {
        const nextIsDark = !document.body.classList.contains(DARK_CLASS);
        applyTheme(nextIsDark);
        saveTheme(nextIsDark ? "dark" : "light");
    }

    // Initialize from saved preference, or fall back to OS preference
    const savedTheme = getSavedTheme();
    const initialIsDark = savedTheme ? savedTheme === "dark" : darkMediaQuery.matches;
    applyTheme(initialIsDark);

    toggleBtn.addEventListener("click", handleToggleTheme);

    // Sync automatically with OS theme changes if the user has not chosen manually
    darkMediaQuery.addEventListener("change", (event) => {
        if (!getSavedTheme()) {
            applyTheme(event.matches);
        }
    });
});
