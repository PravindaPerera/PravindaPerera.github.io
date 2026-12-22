document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('site-nav');
  const toggle = document.querySelector('.menu-toggle');
  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  const setActive = (id) => {
    links.forEach(link => {
      const isActive = link.hash === '#' + id;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const closeMenu = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  links.forEach(link => link.addEventListener('click', () => {
    setActive(link.hash.slice(1));
    closeMenu();
  }));
  window.addEventListener('resize', () => { if (window.innerWidth > 860) closeMenu(); });
  const updateNav = () => {
    let active = sections[0];
    const offset = window.innerWidth <= 860 ? 90 : 95;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) active = section;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10) active = sections[sections.length - 1];
    if (active) setActive(active.id);
  };
  let pending = false;
  window.addEventListener('scroll', () => {
    if (!pending) {
      pending = true;
      window.requestAnimationFrame(() => { updateNav(); pending = false; });
    }
  }, {passive: true});
  updateNav();
});

document.addEventListener('DOMContentLoaded', () => {
  const filters = document.querySelector('.publication-filters');
  if (!filters) return;
  const buttons = Array.from(filters.querySelectorAll('button[data-filter]'));
  const groups = Array.from(document.querySelectorAll('.publication-group'));
  const status = document.getElementById('publication-status');
  filters.hidden = false;
  const apply = (category) => {
    let count = 0;
    groups.forEach(group => {
      const visible = category === 'all' || group.dataset.category === category;
      group.hidden = !visible;
      if (visible) count += group.querySelectorAll('.publication').length;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    if (status) status.textContent = 'Showing ' + count + ' publications.';
  };
  buttons.forEach(button => button.addEventListener('click', () => {
    const isActive = button.getAttribute('aria-pressed') === 'true';
    const category = button.dataset.filter;
    apply(isActive && category !== 'all' ? 'all' : category);
  }));
});
