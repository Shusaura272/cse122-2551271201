"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const clubForm = document.getElementById("frmClb");
    const fullNameInput = document.getElementById("hoTen");
    const studentIdInput = document.getElementById("maSv");
    const classNameSelect = document.getElementById("lop");
    const resultAlert = document.getElementById("ketQua");

    /**
     * Hides and clears the registration confirmation alert box.
     */
    function hideResultAlert() {
        resultAlert.textContent = "";
        resultAlert.classList.add("d-none");
    }

    /**
     * Displays the formatted registration confirmation message.
     * @param {string} message
     */
    function showResultAlert(message) {
        resultAlert.textContent = message;
        resultAlert.classList.remove("d-none");
    }

    /**
     * Reads the currently selected favorite skill radio button value.
     * @returns {string}
     */
    function getSelectedSkill() {
        const checkedRadio = clubForm.querySelector('input[name="kn"]:checked');
        return checkedRadio ? checkedRadio.value : "HTML5 / CSS3";
    }

    clubForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!clubForm.checkValidity()) {
            hideResultAlert();
            clubForm.reportValidity();
            return;
        }

        const fullName = fullNameInput.value.trim();
        const studentId = studentIdInput.value.trim();
        const className = classNameSelect.value;
        const skill = getSelectedSkill();

        const confirmationMessage =
            `Đăng ký thành công: ${fullName} (${studentId} - ${className}) | Kỹ năng: ${skill}`;
        showResultAlert(confirmationMessage);
    });

    clubForm.addEventListener("reset", () => {
        hideResultAlert();
    });
});
