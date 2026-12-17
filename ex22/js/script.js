"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("theme-toggle");
  const statusText = document.getElementById("theme-status");
  const heading = document.getElementById("theme-heading");

  const STORAGE_KEY = "cse122_ex22_theme";
  const DARK_CLASS = "toi";

  const getSavedTheme = () => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "dark" || saved === "light" ? saved : null;
    } catch {
      return null;
    }
  };

  const saveTheme = (theme) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors in private browsing mode
    }
  };

  const applyTheme = (isDark) => {
    document.body.classList.toggle(DARK_CLASS, isDark);
    toggleBtn.setAttribute("aria-checked", String(isDark));
    heading.textContent = isDark ? "Chế độ Tối (Dark Mode)" : "Chế độ Tối / Sáng";
    statusText.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  };

  const handleToggleTheme = () => {
    const nextIsDark = !document.body.classList.contains(DARK_CLASS);
    applyTheme(nextIsDark);
    saveTheme(nextIsDark ? "dark" : "light");
  };

  // Default to Light mode per :root spec unless user saved Dark mode
  const initialIsDark = getSavedTheme() === "dark";
  applyTheme(initialIsDark);

  toggleBtn.addEventListener("click", handleToggleTheme);
});
