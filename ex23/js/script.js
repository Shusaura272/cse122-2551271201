'use strict';

// Keyboard arrow navigation across the 6 hover-zoom gallery tiles
const tiles = Array.from(document.querySelectorAll('figure.photo-tile'));

const moveFocus = (currentIndex, step) => {
  const nextIndex = (currentIndex + step + tiles.length) % tiles.length;
  tiles[nextIndex].focus();
};

tiles.forEach((tile, index) => {
  tile.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveFocus(index, 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveFocus(index, -1);
    }
  });
});
