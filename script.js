const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.project')];
const status = document.getElementById('results-status');
filters.forEach(button => button.addEventListener('click', () => {
  const kind = button.dataset.filter;
  filters.forEach(item => {
    const selected = item === button;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  let count = 0;
  cards.forEach(card => {
    const visible = kind === 'all' || card.dataset.kind === kind;
    card.hidden = !visible;
    if (visible) count++;
  });
  status.textContent = kind === 'all' ? '' : count + (count === 1 ? ' project shown' : ' projects shown');
}));
