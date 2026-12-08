/* Home tour: the numbered steps in the site bar show one theme at a time. Deep links (#theme-<id> and legacy section anchors), Back/Next, arrow keys. */
(function () {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const LEGACY = { film: 'story', pillars: 'story', 'now-easier': 'compare', compare: 'compare', architecture: 'architecture', build: 'architecture',
    'talk-to-it': 'anywhere', voice: 'anywhere', agents: 'agents', included: 'proof', proof: 'proof', missions: 'try', start: 'try' };
  const RENAMED = { build: 'architecture' };
  document.addEventListener('DOMContentLoaded', () => {
    const panels = $$('.th-panel'); if (!panels.length) return;
    const steps = $$('.journey [data-step]'), prog = document.querySelector('.j-prog span');
    const navH = () => parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
    function show(id, scroll, opts = {}) {
      id = RENAMED[id] || id;
      const p = panels.find(x => x.dataset.theme === id); if (!p) return;
      panels.forEach(x => x.hidden = x !== p);
      const i = panels.indexOf(p);
      steps.forEach(a => { const on = a.dataset.step === id; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); });
      if (prog) prog.style.width = ((i + 1) / panels.length * 100) + '%';
      if (window.Tour) Tour.mark(id);
      const cur = steps.find(a => a.dataset.step === id); if (cur && window.Tour) Tour.center(cur);
      history.replaceState(null, '', (opts.clean ? location.pathname + location.search : '#theme-' + id));
      requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
      if (scroll) { const top = p.getBoundingClientRect().top + scrollY - navH(); if (Math.abs(scrollY - top) > 4) scrollTo({ top, behavior: 'smooth' }); }
    }
    steps.forEach((a, i) => {
      a.addEventListener('click', e => { e.preventDefault(); show(a.dataset.step, true); });
      a.addEventListener('keydown', e => {
        const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return;
        e.preventDefault(); const n = steps[(i + k + steps.length) % steps.length]; n.focus(); show(n.dataset.step, false);
      });
    });
    $$('[data-theme-next]').forEach(b => b.addEventListener('click', () => show(b.dataset.themeNext, true)));
    document.addEventListener('theme:show', e => show(e.detail, true));
    const fromHash = h => { h = (h || '').replace(/^#/, ''); if (!h) return null; if (h.startsWith('theme-')) return h.slice(6); return LEGACY[h] || null; };
    addEventListener('hashchange', () => { const id = fromHash(location.hash); if (id) show(id, true); });
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a || a.closest('.journey')) return;
      const id = fromHash(a.getAttribute('href')); if (id) { e.preventDefault(); show(id, true); }
    });
    // Opening the site (no deep link) always starts at the very top, on the hero.
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const initial = fromHash(location.hash);
    show(initial || panels[0].dataset.theme, false, { clean: !initial });
    if (initial) setTimeout(() => show(initial, true), 300); else scrollTo(0, 0);
    // The Salesforce logo = back to the beginning: first step, top of the page, film paused.
    const home = document.querySelector('.nav .brand');
    if (home) home.addEventListener('click', e => {
      e.preventDefault();
      const v = document.querySelector('#film video'); if (v && !v.paused) v.pause();
      show(panels[0].dataset.theme, false, { clean: true });
      scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();
