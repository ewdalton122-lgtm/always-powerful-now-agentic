/* Reusable classic ↔ agentic compare slider.
   Markup: <div class="cmp" data-classic="img" data-agentic="img" data-lc="label" data-la="label"></div> */
(function () {
  function build(el) {
    if (el.dataset.ready) return; el.dataset.ready = 1;
    const lc = el.dataset.lc || 'The classic way: still here', la = el.dataset.la || 'The agentic way';
    el.innerHTML = `<img class="cmp-a" src="${el.dataset.classic}" alt="${lc}" loading="lazy">
      <div class="cmp-b"><img src="${el.dataset.agentic}" alt="${la}" loading="lazy"></div>
      <span class="cmp-lab l">${lc}</span><span class="cmp-lab r">${la}</span>
      <div class="cmp-h" role="slider" tabindex="0" aria-label="Compare the classic and agentic way" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><span>&#8596;</span></div>`;
    const h = el.querySelector('.cmp-h'); let drag = false;
    const set = p => { p = Math.max(2, Math.min(98, p)); el.style.setProperty('--pos', p + '%'); h.setAttribute('aria-valuenow', Math.round(p)); };
    const from = e => { const r = el.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
    el.addEventListener('pointerdown', e => { drag = true; from(e); el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => drag && from(e));
    el.addEventListener('pointerup', () => drag = false);
    el.addEventListener('pointercancel', () => drag = false);
    h.addEventListener('keydown', e => { const v = +h.getAttribute('aria-valuenow'); if (e.key === 'ArrowLeft') { set(v - 5); e.preventDefault(); } if (e.key === 'ArrowRight') { set(v + 5); e.preventDefault(); } });
    set(50);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { sweep(); io.disconnect(); } }, { threshold: .5 });
      io.observe(el);
    }
    el.sweep = sweep;
    function sweep() { let t = 0; const a = setInterval(() => { t += .04; set(50 + Math.sin(t * 3) * 32 * Math.max(0, 1 - t / 2)); if (t > 2) { clearInterval(a); set(50); } }, 30); }
  }
  window.SFCompare = { init(root) { (root || document).querySelectorAll('.cmp').forEach(build); }, build };
  document.addEventListener('DOMContentLoaded', () => {
    window.SFCompare.init();
    // tabbed compare blocks
    document.querySelectorAll('.cmp-tabs').forEach(block => {
      const btns = block.querySelectorAll('[data-cmp-tab]'), panes = block.querySelectorAll('[data-cmp-pane]');
      btns.forEach(b => b.addEventListener('click', () => {
        btns.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
        panes.forEach(p => { const on = p.dataset.cmpPane === b.dataset.cmpTab; p.hidden = !on; if (on) { const c = p.querySelector('.cmp'); c && c.sweep && c.sweep(); } });
      }));
    });
  });
})();
