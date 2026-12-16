/* Shared menu behaviour: mobile toggle, closing after a choice, and the bar height for sticky sub-menus. */
(function () {
  const nav = document.getElementById('nav');
  const btn = document.getElementById('navToggle');
  if (!nav || !btn) return;
  const setOpen = (open) => { nav.classList.toggle('mobile-open', open); btn.setAttribute('aria-expanded', String(open)); };
  btn.addEventListener('click', () => setOpen(!nav.classList.contains('mobile-open')));
  nav.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
    setOpen(false);
    const item = a.closest('.nav-item');
    if (item) { item.classList.add('closed'); a.blur(); }
  }));
  nav.querySelectorAll('.nav-item').forEach(i => {
    const reopen = () => i.classList.remove('closed');
    i.addEventListener('mouseenter', reopen);
    i.addEventListener('focusin', reopen);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (nav.classList.contains('mobile-open')) { setOpen(false); btn.focus(); }
    const item = document.activeElement.closest && document.activeElement.closest('.nav-item');
    if (item) item.classList.add('closed');
  });
  const measure = () => document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
  measure();
  window.addEventListener('load', measure);
  window.addEventListener('resize', measure);
})();
