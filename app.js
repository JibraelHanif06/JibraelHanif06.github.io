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
  document.addEventListener('keydown', evt => { if (evt.key === 'Escape') closeMenu(); });

  // Readable signal visual: modes toggle authentic concepts, not fake live measurements.
  const signalPath = $('#signalPath'); const signalNumber = $('#scopeNumber'); const signalUnits = $('#scopeUnits'); const caption = $('#signalCaption');
  const modes = {
    nfc:{num:'13.56', unit:'MHz / NFC', label:'13.56 MHz · My physical NFC business-card project', path:'M198 238h12q4-24 9 0t9 0t9 0t9 0t9 0t9 0t9 0t9 0t9 0t9 0t9 0t9 0h8'},
    ac:{num:'60.00', unit:'Hz / AC', label:'60 Hz · A familiar power-system frequency in the U.S.', path:'M197 238C209 201 224 201 237 238S263 275 275 238S298 201 311 238'},
    digital:{num:'0101', unit:'BINARY / LOGIC', label:'Logic levels · A nod to embedded C and digital systems', path:'M197 256H215V215H232V256H249V215H266V256H283V215H311'}
  };
  const setSignal = (name) => { const v=modes[name]; if (!v) return; signalPath?.setAttribute('d',v.path); signalNumber.textContent=v.num; signalUnits.textContent=v.unit; caption.textContent=v.label; $$('.signal-choice').forEach(b => { const is=b.dataset.signal === name; b.classList.toggle('is-active',is); b.setAttribute('aria-pressed',String(is)); }); };
  $$('.signal-choice').forEach(b => b.addEventListener('click', () => setSignal(b.dataset.signal)));
  setSignal('nfc');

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
  copy?.addEventListener('click', async () => { try { await navigator.clipboard.writeText('jibrael.hanif@stonybrook.edu'); copy.textContent = 'COPIED'; status.textContent = 'EMAIL COPIED ✓'; window.setTimeout(() => {copy.textContent='COPY';status.textContent='TAP / CLICK / CONNECT';},2300); } catch (_) { status.textContent = 'SELECT THE ADDRESS TO COPY'; }});
  const year = $('#year'); if (year) year.textContent = String(new Date().getFullYear());
})();
