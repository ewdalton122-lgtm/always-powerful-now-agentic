/* The single site bar: Explore menu, plus the tour's "seen" ticks on every page. Home-page step switching lives in themes.js. */
(function () {
  const KEY = 'tour-seen';
  const seen = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  window.Tour = {
    /* centre a step in the tour strip without scrolling the page */
    center(a) { const j = a.closest('.journey'); if (j && j.scrollWidth > j.clientWidth) j.scrollLeft = a.offsetLeft - (j.clientWidth - a.offsetWidth) / 2; },
    mark(id) { const s = seen(); if (!s.includes(id)) { s.push(id); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} } paint(); }
  };
  function paint() { const s = seen(); document.querySelectorAll('.journey [data-step]').forEach(a => a.classList.toggle('done', s.includes(a.dataset.step) && !a.classList.contains('on'))); }
  document.addEventListener('DOMContentLoaded', () => {
    paint();
    const here = document.querySelector('.journey a.here, .journey a.on'); if (here) Tour.center(here);
    const btn = document.querySelector('.ex-btn'), panel = document.getElementById('ex-panel'); if (!btn || !panel) return;
    const set = open => { panel.hidden = !open; btn.setAttribute('aria-expanded', open); };
    btn.addEventListener('click', e => { e.stopPropagation(); set(panel.hidden); if (!panel.hidden) { const f = panel.querySelector('a'); if (f) f.focus({ preventScroll: true }); } });
    document.addEventListener('click', e => { if (!panel.hidden && !e.target.closest('.explore')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { set(false); btn.focus(); } });
  });
})();
