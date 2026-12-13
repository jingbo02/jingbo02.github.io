(() => {
  const news = document.getElementById('news-box');
  const toggle = document.getElementById('news-toggle');
  const totalNews = news.children.length;
  const expandLabel = `Show All ${totalNews} Updates ↓`;

  document.getElementById('news-count').textContent = `${totalNews} updates`;
  toggle.textContent = expandLabel;
  toggle.parentElement.hidden = false;
  toggle.addEventListener('click', () => {
    const expanded = news.classList.toggle('is-expanded');
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? 'Collapse News ↑' : expandLabel;
    if (!expanded) {
      news.scrollTop = 0;
      document.getElementById('news').scrollIntoView({ block: 'nearest' });
    }
  });

  // Keep highlights readable as plain words when scripting is unavailable.
  document.querySelectorAll('.rainbow-spotlight').forEach(label => {
    const word = label.textContent;
    label.setAttribute('aria-label', word);
    label.replaceChildren(...Array.from(word, (letter, index) => {
      const span = document.createElement('span');
      span.style.setProperty('--i', index);
      span.textContent = letter;
      return span;
    }));
  });

  const domains = [...document.querySelectorAll('[data-domain-filter]')];
  const roles = [...document.querySelectorAll('[data-role-filter]')];
  const cards = [...document.querySelectorAll('.pub-item')];
  const counter = document.getElementById('pub-count');
  const params = new URLSearchParams(location.search);
  const initialDomain = (params.get('domain') || 'all').toLowerCase();
  let domain = domains.find(btn => btn.dataset.domainFilter.toLowerCase() === initialDomain) || domains[0];
  let role = roles.find(btn => btn.dataset.roleFilter === params.get('role')) || roles[0];

  function filterPapers() {
    const subject = domain.dataset.domainFilter.toLowerCase();
    const leadOnly = role.dataset.roleFilter === 'lead';
    let shown = 0;
    for (const card of cards) {
      const topics = card.dataset.domain.toLowerCase().split(',').map(s => s.trim());
      const lead = ['first', 'cofirst'].includes(card.dataset.authorRole);
      card.hidden = (subject !== 'all' && !topics.includes(subject)) || (leadOnly && !lead);
      if (!card.hidden) shown++;
    }
    for (const button of [...domains, ...roles]) {
      const selected = button === domain || button === role;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
    document.querySelector('.pub-empty').hidden = shown !== 0;
    counter.textContent = `${shown} / ${cards.length}`;
  }

  // Keep shared links with ?domain=... working, including when filters are combined.
  const filters = document.querySelector('.filter-bar');
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-domain-filter')) domain = button;
    if (button.hasAttribute('data-role-filter')) role = button;
    filterPapers();
    if (location.protocol === 'file:') return;
    const url = new URL(location.href);
    for (const [key, value] of [['domain', domain.dataset.domainFilter], ['role', role.dataset.roleFilter]]) {
      if (value === 'all') url.searchParams.delete(key);
      else url.searchParams.set(key, value);
    }
    history.replaceState(null, '', url);
  });
  filterPapers();
})();
