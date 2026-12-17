'use strict';

// Keyboard navigation across the 3-column hover-zoom gallery grid
const tiles = Array.from(document.querySelectorAll('.photo-tile'));
const GRID_COLUMNS = 3;

const moveFocus = (currentIndex, step) => {
  const nextIndex = (currentIndex + step + tiles.length) % tiles.length;
  tiles[nextIndex].focus();
};

const keySteps = {
  ArrowRight: 1,
  ArrowLeft: -1,
  ArrowDown: GRID_COLUMNS,
  ArrowUp: -GRID_COLUMNS
};

tiles.forEach((tile, index) => {
  tile.addEventListener('keydown', (event) => {
    const step = keySteps[event.key];
    if (step !== undefined) {
      event.preventDefault();
      moveFocus(index, step);
    }
  });
});
