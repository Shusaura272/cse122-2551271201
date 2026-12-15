'use strict';

// Sync active navigation link and auto-close mobile Bootstrap 6 drawer
const navLinks = Array.from(document.querySelectorAll('.navbar .nav-link, .drawer .nav-link'));
const mobileDrawer = document.querySelector('dialog.drawer');

const updateActiveNav = (targetHref) => {
  navLinks.forEach((link) => {
    const isMatch = link.getAttribute('href') === targetHref;
    link.classList.toggle('active', isMatch);
    if (isMatch) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    updateActiveNav(link.getAttribute('href'));
    if (mobileDrawer && mobileDrawer.open) {
      mobileDrawer.close();
    }
  });
});
