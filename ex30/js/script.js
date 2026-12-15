'use strict';

// Interactive sidebar navigation state for CSE.TLU Admin Dashboard
const sidebarLinks = Array.from(document.querySelectorAll('.sidebar .nav-link'));
const activeClasses = ['active', 'bg-primary', 'rounded'];
const inactiveClasses = ['fg-opacity-50'];

const activateLink = (selectedLink) => {
  sidebarLinks.forEach((link) => {
    const isCurrent = link === selectedLink;
    activeClasses.forEach((cls) => link.classList.toggle(cls, isCurrent));
    inactiveClasses.forEach((cls) => link.classList.toggle(cls, !isCurrent));
    if (isCurrent) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

sidebarLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    activateLink(link);
  });
});
