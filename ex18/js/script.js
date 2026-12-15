'use strict';

// Interactive dish bookmarking for the 2-column cuisine sidebar
const dishItems = Array.from(document.querySelectorAll('aside li'));

const toggleDishSelection = (item) => {
  const isSelected = item.dataset.selected === 'true';
  item.dataset.selected = String(!isSelected);
  item.style.fontWeight = !isSelected ? '700' : '';
  item.setAttribute('aria-pressed', String(!isSelected));
};

dishItems.forEach((item) => {
  item.tabIndex = 0;
  item.setAttribute('role', 'button');
  item.setAttribute('aria-pressed', 'false');
  item.addEventListener('click', () => toggleDishSelection(item));
  item.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleDishSelection(item);
    }
  });
});
