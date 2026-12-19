'use strict';

// Sync active navigation link, close mobile Bootstrap 6 drawer and show destination details
const navLinks = Array.from(document.querySelectorAll('.navbar .nav-link'));
const mobileDrawer = document.querySelector('dialog.drawer');
const detailLinks = Array.from(document.querySelectorAll('.destination-card a[data-detail]'));
const detailBox = document.getElementById('destination-detail');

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

detailLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (detailBox) {
      detailBox.textContent = link.dataset.detail || '';
    }
  });
});
