"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const clockDisplay = document.getElementById("clock-display");
    const hourTensEl = document.getElementById("hour-tens");
    const hourOnesEl = document.getElementById("hour-ones");
    const minuteTensEl = document.getElementById("minute-tens");
    const minuteOnesEl = document.getElementById("minute-ones");
    const secondTensEl = document.getElementById("second-tens");
    const secondOnesEl = document.getElementById("second-ones");
    const greetingTextEl = document.getElementById("greeting-text");

    const DIGIT_IMAGE_PREFIX = "images/0";
    const DIGIT_IMAGE_EXT = ".gif";
    const COLON_IMAGE_PATH = "images/haicham.gif";

    /**
     * Preloads all 7-segment LED GIF assets to prevent flicker on digit updates.
     */
    function preloadLedAssets() {
        for (let digit = 0; digit <= 9; digit += 1) {
            const img = new Image();
            img.src = `${DIGIT_IMAGE_PREFIX}${digit}${DIGIT_IMAGE_EXT}`;
        }
        const colonImg = new Image();
        colonImg.src = COLON_IMAGE_PATH;
    }

    /**
     * Splits a two-digit number (0-59) into tens and ones digits.
     * @param {number} value
     * @returns {{ tens: number, ones: number }}
     */
    function splitTwoDigits(value) {
        return {
            tens: Math.floor(value / 10),
            ones: value % 10
        };
    }

    /**
     * Updates an individual LED digit <img> only when its digit changes.
     * @param {HTMLImageElement} imgElement
     * @param {number} digit
     */
    function setDigitImage(imgElement, digit) {
        const nextSrc = `${DIGIT_IMAGE_PREFIX}${digit}${DIGIT_IMAGE_EXT}`;
        if (imgElement.getAttribute("src") !== nextSrc) {
            imgElement.setAttribute("src", nextSrc);
            imgElement.setAttribute("alt", `Chữ số ${digit}`);
        }
    }

    /**
     * Returns a Vietnamese greeting matching the current system hour (0-23).
     * @param {number} hour
     * @returns {string}
     */
    function getGreetingByHour(hour) {
        if (hour < 12) {
            return "Chào buổi sáng";
        }
        if (hour < 18) {
            return "Chào buổi chiều";
        }
        return "Chào buổi tối";
    }

    /**
     * Reads current system time and updates all 6 LED digits and greeting.
     */
    function updateClock() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        const hourDigits = splitTwoDigits(hours);
        const minuteDigits = splitTwoDigits(minutes);
        const secondDigits = splitTwoDigits(seconds);

        setDigitImage(hourTensEl, hourDigits.tens);
        setDigitImage(hourOnesEl, hourDigits.ones);
        setDigitImage(minuteTensEl, minuteDigits.tens);
        setDigitImage(minuteOnesEl, minuteDigits.ones);
        setDigitImage(secondTensEl, secondDigits.tens);
        setDigitImage(secondOnesEl, secondDigits.ones);

        const formattedTime =
            `${hourDigits.tens}${hourDigits.ones}:` +
            `${minuteDigits.tens}${minuteDigits.ones}:` +
            `${secondDigits.tens}${secondDigits.ones}`;
        clockDisplay.setAttribute("aria-label", `Thời gian hiện tại ${formattedTime}`);

        const nextGreeting = getGreetingByHour(hours);
        if (greetingTextEl.textContent !== nextGreeting) {
            greetingTextEl.textContent = nextGreeting;
        }
    }

    preloadLedAssets();
    updateClock();

    const timerId = window.setInterval(updateClock, 1000);
    window.addEventListener("beforeunload", () => {
        window.clearInterval(timerId);
    });
});
