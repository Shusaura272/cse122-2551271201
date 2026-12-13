"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const calendarResult = document.getElementById("calendar-result");
    const displayYear = document.getElementById("display-year");
    const displayMonth = document.getElementById("display-month");
    const displayDay = document.getElementById("display-day");
    const displayWeekday = document.getElementById("display-weekday");
    const greetingText = document.getElementById("greeting-text");
    const calendarForm = document.getElementById("calendar-form");
    const inputDay = document.getElementById("input-day");
    const inputMonth = document.getElementById("input-month");
    const inputYear = document.getElementById("input-year");
    const errorMessage = document.getElementById("error-message");

    const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long"
    });

    /**
     * Returns a Vietnamese greeting based on the current hour (0-23).
     * @param {number} hour
     * @returns {string}
     */
    function getGreetingByHour(hour) {
        if (hour < 12) {
            return "Chào buổi sáng!";
        }
        if (hour < 18) {
            return "Chào buổi chiều!";
        }
        return "Chào buổi tối!";
    }

    /**
     * Updates the greeting element using the user's current system clock.
     */
    function updateGreeting() {
        const currentHour = new Date().getHours();
        greetingText.textContent = getGreetingByHour(currentHour);
    }

    /**
     * Validates that day, month, and year form a real calendar date
     * (rejecting overflow dates such as 30/02 or 31/04).
     * @param {number} day
     * @param {number} month
     * @param {number} year
     * @returns {Date|null}
     */
    function createValidDate(day, month, year) {
        if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
            return null;
        }
        if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
            return null;
        }

        const date = new Date(year, month - 1, day);
        const isExactMatch =
            date.getFullYear() === year &&
            date.getMonth() === month - 1 &&
            date.getDate() === day;

        return isExactMatch ? date : null;
    }

    /**
     * Formats the weekday name in Vietnamese with a capitalized first letter.
     * @param {Date} date
     * @returns {string}
     */
    function formatVietnameseWeekday(date) {
        const rawWeekday = weekdayFormatter.format(date);
        return rawWeekday.charAt(0).toUpperCase() + rawWeekday.slice(1);
    }

    const dateInputs = [inputDay, inputMonth, inputYear];

    /**
     * Toggles invalid visual and ARIA state on all date inputs.
     * @param {boolean} isInvalid
     */
    function setInputsInvalid(isInvalid) {
        dateInputs.forEach((input) => {
            input.classList.toggle("is-invalid", isInvalid);
            input.setAttribute("aria-invalid", String(isInvalid));
        });
    }

    /**
     * Displays a validation error message below the form.
     * @param {string} message
     */
    function showError(message) {
        errorMessage.textContent = message;
        setInputsInvalid(true);
    }

    /**
     * Clears any active validation error message.
     */
    function clearError() {
        errorMessage.textContent = "";
        setInputsInvalid(false);
    }

    /**
     * Renders the bloc calendar sheet for a valid Date object.
     * @param {Date} date
     * @param {boolean} animate
     */
    function renderCalendarSheet(date, animate = true) {
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();

        displayYear.textContent = String(year);
        displayMonth.textContent = `Tháng ${month}`;
        displayDay.textContent = String(day);
        displayWeekday.textContent = formatVietnameseWeekday(date);

        if (animate) {
            calendarResult.classList.remove("is-updating");
            void calendarResult.offsetWidth;
            calendarResult.classList.add("is-updating");
        }
    }

    /**
     * Handles form submission without reloading the page.
     * @param {SubmitEvent} event
     */
    function handleFormSubmit(event) {
        event.preventDefault();

        const day = Number(inputDay.value.trim());
        const month = Number(inputMonth.value.trim());
        const year = Number(inputYear.value.trim());

        if (!inputDay.value.trim() || !inputMonth.value.trim() || !inputYear.value.trim()) {
            showError("Vui lòng nhập đầy đủ Ngày, Tháng và Năm.");
            return;
        }

        const validDate = createValidDate(day, month, year);
        if (!validDate) {
            showError("Ngày không hợp lệ (ví dụ: tháng 2 không có ngày 30). Vui lòng kiểm tra lại!");
            return;
        }

        clearError();
        renderCalendarSheet(validDate, true);
        updateGreeting();
    }

    /**
     * Initializes the app with the current date and real-time greeting.
     */
    function initCalendarApp() {
        const today = new Date();
        inputDay.value = String(today.getDate());
        inputMonth.value = String(today.getMonth() + 1);
        inputYear.value = String(today.getFullYear());

        renderCalendarSheet(today, false);
        updateGreeting();
    }

    dateInputs.forEach((input) => {
        input.addEventListener("input", clearError);
    });
    calendarForm.addEventListener("submit", handleFormSubmit);
    initCalendarApp();

    // Auto-refresh greeting every minute in case the user crosses 12:00 or 18:00
    const greetingTimerId = window.setInterval(updateGreeting, 60000);
    window.addEventListener("beforeunload", () => {
        window.clearInterval(greetingTimerId);
    });
});
