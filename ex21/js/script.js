'use strict';

// Sync active state across sidebar portal navigation links
const menuLinks = Array.from(document.querySelectorAll('a.menu-link'));

const setActiveMenu = (selectedLink) => {
  menuLinks.forEach((link) => {
    const isCurrent = link === selectedLink;
    link.classList.toggle('is-active', isCurrent);
    if (isCurrent) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

menuLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    setActiveMenu(link);
  });
});
