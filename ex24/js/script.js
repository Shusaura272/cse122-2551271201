'use strict';

// Interactive plan selection highlight across the 3 pricing cards
const planButtons = Array.from(document.querySelectorAll('a.plan-btn'));
const planCards = Array.from(document.querySelectorAll('article.plan'));

const selectPlan = (selectedBtn) => {
  const selectedCard = selectedBtn.closest('article.plan');
  planCards.forEach((card) => card.classList.toggle('hot', card === selectedCard));
  planButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn === selectedBtn));
  });
};

planButtons.forEach((btn) => {
  btn.addEventListener('click', (event) => {
    event.preventDefault();
    selectPlan(btn);
  });
});
