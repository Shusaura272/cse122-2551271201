'use strict';

// Interactive plan selection without removing the fixed .hot state on Pro
const planButtons = Array.from(document.querySelectorAll('.plan-btn'));
const planCards = Array.from(document.querySelectorAll('.plan'));
const statusEl = document.getElementById('plan-status');

const selectPlan = (selectedBtn) => {
  const selectedCard = selectedBtn.closest('.plan');
  planCards.forEach((card) => card.classList.toggle('is-selected', card === selectedCard));
  planButtons.forEach((btn) => {
    if (btn === selectedBtn) {
      btn.setAttribute('aria-current', 'true');
    } else {
      btn.removeAttribute('aria-current');
    }
  });
  if (statusEl) {
    statusEl.textContent = `Bạn đang chọn gói: ${selectedBtn.dataset.plan || ''}`;
  }
};

planButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    selectPlan(btn);
  });
});
