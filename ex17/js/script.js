"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const formEl = document.getElementById("register-form");
    const fullNameEl = document.getElementById("full-name");
    const emailEl = document.getElementById("email");
    const passwordEl = document.getElementById("password");
    const confirmPasswordEl = document.getElementById("confirm-password");

    const fullNameFeedbackEl = document.getElementById("full-name-feedback");
    const emailFeedbackEl = document.getElementById("email-feedback");
    const passwordFeedbackEl = document.getElementById("password-feedback");
    const confirmPasswordFeedbackEl = document.getElementById("confirm-password-feedback");
    const formStatusEl = document.getElementById("form-status");

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    /**
     * Validates full name (non-empty, at least 2 trimmed characters).
     * @param {string} value
     * @returns {{ valid: boolean, message: string }}
     */
    function validateFullName(value) {
        const trimmed = value.trim();
        if (!trimmed) {
            return { valid: false, message: "Họ và tên không được để trống" };
        }
        if (trimmed.length < 2) {
            return { valid: false, message: "Họ và tên phải có ít nhất 2 ký tự" };
        }
        return { valid: true, message: "Hợp lệ" };
    }

    /**
     * Validates email format using RegExp with specific diagnostic messages.
     * @param {string} value
     * @returns {{ valid: boolean, message: string }}
     */
    function validateEmail(value) {
        const trimmed = value.trim();
        if (!trimmed) {
            return { valid: false, message: "Email không được để trống" };
        }
        if (!trimmed.includes("@")) {
            return { valid: false, message: "Email không hợp lệ (thiếu ký tự @)" };
        }
        const parts = trimmed.split("@");
        if (parts.length !== 2 || !parts[1] || !parts[1].includes(".")) {
            return { valid: false, message: "Email không hợp lệ (thiếu tên miền)" };
        }
        if (!EMAIL_REGEX.test(trimmed)) {
            return { valid: false, message: "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)" };
        }
        return { valid: true, message: "Hợp lệ" };
    }

    /**
     * Validates password length (at least 6 characters).
     * @param {string} value
     * @returns {{ valid: boolean, message: string }}
     */
    function validatePassword(value) {
        if (!value) {
            return { valid: false, message: "Mật khẩu không được để trống" };
        }
        if (value.length < 6) {
            return { valid: false, message: "Mật khẩu phải có ít nhất 6 ký tự" };
        }
        return { valid: true, message: "Hợp lệ" };
    }

    /**
     * Validates that confirm password is non-empty and matches password exactly.
     * @param {string} value
     * @param {string} passwordValue
     * @returns {{ valid: boolean, message: string }}
     */
    function validateConfirmPassword(value, passwordValue) {
        if (!value) {
            return { valid: false, message: "Vui lòng xác nhận mật khẩu" };
        }
        if (value !== passwordValue) {
            return { valid: false, message: "Mật khẩu xác nhận không khớp" };
        }
        return { valid: true, message: "Hợp lệ" };
    }

    /**
     * Updates input border/background, ARIA state, and inline feedback message.
     * @param {HTMLInputElement} inputEl
     * @param {HTMLElement} feedbackEl
     * @param {{ valid: boolean, message: string }} result
     * @returns {boolean}
     */
    function applyFieldState(inputEl, feedbackEl, result) {
        inputEl.classList.toggle("is-valid", result.valid);
        inputEl.classList.toggle("is-error", !result.valid);
        inputEl.setAttribute("aria-invalid", String(!result.valid));

        feedbackEl.classList.toggle("is-valid", result.valid);
        feedbackEl.classList.toggle("is-error", !result.valid);
        feedbackEl.textContent = result.valid
            ? `✓ ${result.message}`
            : `✗ ${result.message}`;

        return result.valid;
    }

    /**
     * Clears the form-level success banner when the user edits any input.
     */
    function clearFormStatus() {
        if (formStatusEl.textContent) {
            formStatusEl.textContent = "";
        }
    }

    function checkFullName() {
        return applyFieldState(fullNameEl, fullNameFeedbackEl, validateFullName(fullNameEl.value));
    }

    function checkEmail() {
        return applyFieldState(emailEl, emailFeedbackEl, validateEmail(emailEl.value));
    }

    function checkPassword() {
        const isPasswordOk = applyFieldState(
            passwordEl,
            passwordFeedbackEl,
            validatePassword(passwordEl.value)
        );
        if (confirmPasswordEl.value.length > 0 || confirmPasswordEl.classList.contains("is-error")) {
            checkConfirmPassword();
        }
        return isPasswordOk;
    }

    function checkConfirmPassword() {
        return applyFieldState(
            confirmPasswordEl,
            confirmPasswordFeedbackEl,
            validateConfirmPassword(confirmPasswordEl.value, passwordEl.value)
        );
    }

    const fieldValidators = [
        { input: fullNameEl, check: checkFullName },
        { input: emailEl, check: checkEmail },
        { input: passwordEl, check: checkPassword },
        { input: confirmPasswordEl, check: checkConfirmPassword }
    ];

    fieldValidators.forEach(({ input, check }) => {
        input.addEventListener("input", () => {
            clearFormStatus();
            check();
        });
        input.addEventListener("blur", check);
    });

    formEl.addEventListener("submit", (event) => {
        event.preventDefault();

        let firstInvalidInput = null;
        let allValid = true;

        fieldValidators.forEach(({ input, check }) => {
            const isFieldValid = check();
            if (!isFieldValid) {
                allValid = false;
                if (!firstInvalidInput) {
                    firstInvalidInput = input;
                }
            }
        });

        if (!allValid) {
            clearFormStatus();
            if (firstInvalidInput) {
                firstInvalidInput.focus();
            }
            return;
        }

        formStatusEl.textContent = `✓ Đăng ký tài khoản thành công cho ${fullNameEl.value.trim()}!`;
    });
});
