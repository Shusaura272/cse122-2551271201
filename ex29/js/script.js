const pagination = document.getElementById('results-pagination');
const TOTAL_PAGES = 3;
let currentPage = 1;

const updatePagination = (nextPage) => {
  if (!pagination) return;
  currentPage = Math.max(1, Math.min(TOTAL_PAGES, nextPage));

  pagination.querySelectorAll('.page-item').forEach((item) => {
    const pageKey = item.dataset.page;
    const link = item.querySelector('.page-link');
    if (!link) return;

    if (pageKey === 'prev' || pageKey === 'next') {
      const isDisabled = pageKey === 'prev' ? currentPage === 1 : currentPage === TOTAL_PAGES;
      item.classList.toggle('disabled', isDisabled);
      link.setAttribute('aria-disabled', String(isDisabled));
      link.tabIndex = isDisabled ? -1 : 0;
      return;
    }

    const isActive = Number(pageKey) === currentPage;
    item.classList.toggle('active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

if (pagination) {
  updatePagination(1);
  pagination.addEventListener('click', (event) => {
    const link = event.target.closest('.page-link');
    if (!link) return;
    event.preventDefault();
    const item = link.closest('.page-item');
    if (!item || item.classList.contains('disabled')) return;

    const pageKey = item.dataset.page;
    if (pageKey === 'prev') updatePagination(currentPage - 1);
    else if (pageKey === 'next') updatePagination(currentPage + 1);
    else updatePagination(Number(pageKey));
  });
}
