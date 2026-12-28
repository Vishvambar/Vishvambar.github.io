(() => {
  const filters = Array.from(document.querySelectorAll('.filter'));
  if (!filters.length) return;
  const projects = Array.from(document.querySelectorAll('#work .project'));
  const status = document.getElementById('filter-status');
  const more = document.getElementById('more-heading');
  const groups = Array.from(document.querySelectorAll('.feature-grid, .more-grid'));
  const known = new Set(filters.map(b => b.dataset.filter));
  function apply(match, updateURL) {
    if (!known.has(match)) match = 'all';
    filters.forEach(button => {
      const active = button.dataset.filter === match;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    let count = 0;
    projects.forEach(project => {
      const show = match === 'all' || project.dataset.tags.split(/\s+/).includes(match);
      project.hidden = !show;
      if (show) count++;
    });
    groups.forEach(group => { const n = group.querySelectorAll('.project:not([hidden])').length; group.hidden = n === 0; group.dataset.visibleCount = String(n); });
    if (more) more.hidden = !document.querySelector('#more-projects .project:not([hidden])');
    for (const [id, group] of [['recent-heading', '.recent-grid'], ['flagship-heading', '.original-grid']]) {
      const heading = document.getElementById(id);
      if (heading) heading.hidden = !document.querySelector(group + ' .project:not([hidden])');
    }
    if (status) status.textContent = count + (count === 1 ? ' project' : ' projects') + ' displayed';
    if (updateURL) {
      const url = new URL(location.href);
      if (match === 'all') url.searchParams.delete('track'); else url.searchParams.set('track', match);
      history.replaceState(null, '', url.href);
    }
  }
  filters.forEach(button => button.addEventListener('click', () => apply(button.dataset.filter, true)));
  apply(new URL(location.href).searchParams.get('track') || 'all', false);
})();
