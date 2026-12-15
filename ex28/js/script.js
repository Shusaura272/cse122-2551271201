'use strict';

// WAI-ARIA keyboard arrow navigation between Bootstrap 6 nav-pill tabs
const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));

const focusTabByOffset = (currentIndex, offset) => {
  const nextIndex = (currentIndex + offset + tabButtons.length) % tabButtons.length;
  tabButtons[nextIndex].focus();
  tabButtons[nextIndex].click();
};

tabButtons.forEach((btn, index) => {
  btn.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusTabByOffset(index, 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusTabByOffset(index, -1);
    }
  });
});
