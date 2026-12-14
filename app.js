const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

function applyFilter(filter) {
  for (const card of cards) {
    const matches = filter === 'all' || card.dataset.category === filter;
    card.hidden = !matches;
  }
}

for (const btn of filterButtons) {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    for (const b of filterButtons) {
      const isActive = b === btn;
      b.classList.toggle('is-active', isActive);
      b.setAttribute('aria-pressed', String(isActive));
    }

    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(() => applyFilter(filter));
    } else {
      applyFilter(filter);
    }
  });
}
