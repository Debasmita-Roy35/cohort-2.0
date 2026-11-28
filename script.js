const searchInput = document.getElementById('searchInput');
const cards = [...document.querySelectorAll('.project-card')];
const projectCount = document.getElementById('projectCount');
const emptyState = document.getElementById('emptyState');

function filterProjects() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;

  cards.forEach((card) => {
    const searchable = `${card.dataset.title} ${card.dataset.tags}`.toLowerCase();
    const matches = searchable.includes(query);
    card.classList.toggle('filtered-out', !matches);
    if (matches) visible += 1;
  });

  projectCount.textContent = visible;
  emptyState.hidden = visible !== 0;
}

searchInput.addEventListener('input', filterProjects);

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput.focus();
  }

  if (event.key === 'Escape' && document.activeElement === searchInput) {
    searchInput.value = '';
    searchInput.blur();
    filterProjects();
  }
});
