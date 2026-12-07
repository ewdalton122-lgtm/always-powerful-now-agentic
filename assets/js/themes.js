/* Home theme tabs: one theme visible at a time, deep links (#theme-<id> and legacy section anchors), keyboard support. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const LEGACY = { film: 'story', pillars: 'story', 'now-easier': 'compare', compare: 'compare', architecture: 'architecture', 'talk-to-it': 'anywhere', voice: 'anywhere',
    agents: 'agents', build: 'build', included: 'proof', proof: 'proof', missions: 'try', start: 'try' };
  document.addEventListener('DOMContentLoaded', () => {
    const bar = $('#themes'); if (!bar) return;
    const tabs = $$('.th-tab', bar), panels = $$('.th-panel');
    function show(id, scroll) {
      const p = panels.find(x => x.dataset.theme === id); if (!p) return;
      tabs.forEach(t => { const on = t.dataset.theme === id; t.classList.toggle('on', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
      panels.forEach(x => x.hidden = x !== p);
      const tab = tabs.find(t => t.dataset.theme === id); if (tab) tab.scrollIntoView({ block: 'nearest', inline: 'center' });
      history.replaceState(null, '', '#theme-' + id);
      requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
      if (scroll) {
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
        const top = bar.getBoundingClientRect().top + scrollY - navH;
        if (Math.abs(scrollY - top) > 4) scrollTo({ top, behavior: 'smooth' });
      }
    }
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t.dataset.theme, true));
      t.addEventListener('keydown', e => {
        const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return;
        e.preventDefault(); const n = tabs[(i + k + tabs.length) % tabs.length]; n.focus(); show(n.dataset.theme, false);
      });
    });
    $$('[data-theme-next]').forEach(b => b.addEventListener('click', () => show(b.dataset.themeNext, true)));
    document.addEventListener('theme:show', e => show(e.detail, true));
    const fromHash = h => { h = (h || '').replace(/^#/, ''); if (!h) return null; if (h.startsWith('theme-')) return h.slice(6); return LEGACY[h] || null; };
    addEventListener('hashchange', () => { const id = fromHash(location.hash); if (id) show(id, true); });
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const id = fromHash(a.getAttribute('href')); if (id) { e.preventDefault(); show(id, true); }
    });
    const initial = fromHash(location.hash);
    show(initial || tabs[0].dataset.theme, false);
    if (initial) setTimeout(() => show(initial, true), 300);
  });
})();
