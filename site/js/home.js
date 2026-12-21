// Home page: solution filters and "Learn more" toggles.
(() => {
  const filters = document.querySelectorAll('[data-filter]');
  filters.forEach((button) => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach((b) => b.setAttribute('aria-pressed', b === button));
    document.querySelectorAll('.solution').forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
      if (!card.hidden) card.classList.add('visible');
    });
  }));

  document.querySelectorAll('.more').forEach((button) => button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? 'Show less' : 'Learn more';
    document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
  }));
})();
