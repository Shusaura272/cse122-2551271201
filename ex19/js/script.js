'use strict';

// Interactive highlight focus for Mui Ne featured landmarks
const highlights = Array.from(document.querySelectorAll('strong.highlight-place'));

const focusHighlight = (target) => {
  highlights
    .filter((el) => el !== target)
    .forEach((el) => {
      el.style.textDecoration = 'none';
      el.setAttribute('aria-pressed', 'false');
    });
  const active = target.getAttribute('aria-pressed') === 'true';
  target.setAttribute('aria-pressed', String(!active));
  target.style.textDecoration = !active ? 'underline' : 'none';
};

highlights.forEach((el) => {
  el.tabIndex = 0;
  el.setAttribute('role', 'button');
  el.setAttribute('aria-pressed', 'false');
  el.addEventListener('click', () => focusHighlight(el));
  el.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      focusHighlight(el);
    }
  });
});
