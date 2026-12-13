"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const previewImage = document.getElementById("preview-image");
    const controlsBar = document.getElementById("controls-bar");
    const effectButtons = Array.from(controlsBar.querySelectorAll("button.effect-btn"));

    const VALID_EFFECTS = new Set(effectButtons.map((btn) => btn.dataset.effect));

    /**
     * Applies the chosen CSS3/SVG filter effect class to the preview image
     * and updates active button visual and ARIA states.
     * @param {string} effectName
     */
    function applyEffect(effectName) {
        if (!VALID_EFFECTS.has(effectName)) {
            return;
        }

        previewImage.className = `preview-image effect-${effectName}`;

        effectButtons.forEach((btn) => {
            const isSelected = btn.dataset.effect === effectName;
            btn.classList.toggle("is-active", isSelected);
            btn.setAttribute("aria-pressed", String(isSelected));
        });
    }

    controlsBar.addEventListener("click", (event) => {
        const button = event.target.closest("button.effect-btn");
        if (!button) {
            return;
        }
        applyEffect(button.dataset.effect);
    });

    controlsBar.addEventListener("keydown", (event) => {
        const currentIndex = effectButtons.indexOf(document.activeElement);
        if (currentIndex === -1) {
            return;
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            const nextBtn = effectButtons[(currentIndex + 1) % effectButtons.length];
            nextBtn.focus();
            applyEffect(nextBtn.dataset.effect);
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            const prevBtn = effectButtons[(currentIndex - 1 + effectButtons.length) % effectButtons.length];
            prevBtn.focus();
            applyEffect(prevBtn.dataset.effect);
        }
    });

    // Default active effect per specification: Gray (grayscale(1))
    applyEffect("gray");
});
