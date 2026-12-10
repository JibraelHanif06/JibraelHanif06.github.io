(() => {
  document.documentElement.classList.add('js-ready');
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Theme is optional: site defaults to dark and respects a saved visitor choice.
  const themeToggle = $('#themeToggle');
  let theme = 'dark';
  try { theme = localStorage.getItem('jh-site-theme') === 'light' ? 'light' : 'dark'; } catch (_) {}
  const applyTheme = (value) => {
    document.body.dataset.theme = value;
    themeToggle?.setAttribute('aria-label', value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', value === 'dark' ? '#071117' : '#eff7f6');
  };
  applyTheme(theme);
  themeToggle?.addEventListener('click', () => {
    theme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem('jh-site-theme', theme); } catch (_) {}
  });

  // Compact mobile nav.
  const menu = $('#menuToggle'); const nav = $('#primaryNav');
  const closeMenu = () => { nav?.classList.remove('is-open'); menu?.setAttribute('aria-expanded','false'); menu?.setAttribute('aria-label','Open menu'); };
  menu?.addEventListener('click', () => { const open = !nav?.classList.contains('is-open'); nav?.classList.toggle('is-open', open); menu?.setAttribute('aria-expanded', String(open)); menu?.setAttribute('aria-label',open ? 'Close menu':'Open menu'); });
  $$('#primaryNav a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', evt => { if (evt.key === 'Escape' && nav?.classList.contains('is-open')) { closeMenu(); menu?.focus(); } });

  // Scroll indicator, throttled to animation frames.
  const bar = $('#scrollBar'); let scheduled = false;
  const updateScroll = () => { const max = document.documentElement.scrollHeight - innerHeight; const pct = max > 0 ? Math.min(100, Math.max(0, 100 * scrollY / max)) : 0; if (bar) bar.style.width = `${pct}%`; scheduled = false; };
  window.addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); } }, {passive:true});
  window.addEventListener('resize', updateScroll, {passive:true}); updateScroll();

  // Reveal content; fallback to visible if IntersectionObserver unavailable.
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }); }, {threshold:.05,rootMargin:'0px 0px 50px 0px'});
    $$('.reveal').forEach(el=>observer.observe(el));
  } else { $$('.reveal').forEach(el=>el.classList.add('visible')); }

  // Copy email only on user action; contact link still works without clipboard access.
  const copy = $('#copyEmail'); const status = $('#copyStatus');
  copy?.addEventListener('click', async () => { try { await navigator.clipboard.writeText('jibrael.hanif@stonybrook.edu'); copy.textContent = 'COPIED'; status.textContent = 'EMAIL COPIED'; window.setTimeout(() => {copy.textContent='COPY';status.textContent='EMAIL / PHONE / GITHUB / LINKEDIN';},2300); } catch (_) { status.textContent = 'SELECT THE ADDRESS TO COPY'; }});
  const year = $('#year'); if (year) year.textContent = String(new Date().getFullYear());
})();
