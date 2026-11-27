(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let hasPreference = false;
  try { hasPreference = ['light', 'dark'].includes(localStorage.getItem('vh-theme')); } catch { /* Use the system preference. */ }

  function updateTheme(theme) {
    root.dataset.theme = theme;
    toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    toggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#131311' : '#FCFAF5';
  }

  updateTheme(root.dataset.theme);
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    hasPreference = true;
    updateTheme(theme);
    try { localStorage.setItem('vh-theme', theme); } catch { /* Keep the preference for this visit. */ }
  });
  systemTheme.addEventListener('change', event => {
    if (!hasPreference) updateTheme(event.matches ? 'dark' : 'light');
  });

  document.getElementById('year').textContent = new Intl.DateTimeFormat('en-CA', { year: 'numeric', timeZone: 'America/Toronto' }).format(new Date());

  // The shorter sections can share the viewport. Follow their position in order.
  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  let pending = false;
  function updateNavigation() {
    pending = false;
    let current = links[0];
    for (const link of links) {
      if (document.querySelector(link.hash).getBoundingClientRect().top <= innerHeight * 0.2) current = link;
    }
    if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) current = links.at(-1);
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  function scheduleNavigation() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(updateNavigation);
    }
  }
  addEventListener('scroll', scheduleNavigation, { passive: true });
  addEventListener('resize', scheduleNavigation);
  updateNavigation();
})();
