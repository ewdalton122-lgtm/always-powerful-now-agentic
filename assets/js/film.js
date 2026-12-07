/* Film: muted autoplay when scrolled into view + floating mini-player when scrolled past while playing. */
document.addEventListener('DOMContentLoaded', () => {
  const slot = document.querySelector('.film-slot'), box = document.querySelector('.film-box'), v = document.getElementById('film-video');
  if (!slot || !box || !v) return;
  const sound = box.querySelector('.film-sound'), bar = box.querySelector('.film-mini-bar');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let autoplayed = false, dismissed = false;
  const setSound = () => { sound.hidden = !v.muted && !v.paused; sound.innerHTML = v.muted ? '&#128264; Tap for sound' : '&#128266; Sound on'; };
  sound.addEventListener('click', e => { e.stopPropagation(); v.muted = false; if (v.paused) v.play(); setSound(); setTimeout(() => sound.hidden = true, 900); });
  v.addEventListener('volumechange', setSound); v.addEventListener('play', setSound);
  // autoplay once, muted, when 50% visible
  new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && e.intersectionRatio >= .5 && !autoplayed && !reduce) {
      autoplayed = true; v.muted = true; v.play().then(setSound).catch(() => {});
    }
    // dock / undock
    const playing = !v.paused && !v.ended;
    if (!e.isIntersecting && playing && !dismissed) box.classList.add('mini');
    if (e.isIntersecting) box.classList.remove('mini');
  }), { threshold: [0, .5] }).observe(slot);
  v.addEventListener('ended', () => box.classList.remove('mini'));
  bar.querySelector('[data-act=play]').addEventListener('click', e => { e.stopPropagation(); v.paused ? v.play() : v.pause(); e.currentTarget.innerHTML = v.paused ? '&#9654;' : '&#10073;&#10073;'; });
  bar.querySelector('[data-act=expand]').addEventListener('click', e => { e.stopPropagation(); document.dispatchEvent(new CustomEvent('theme:show', { detail: 'story' })); setTimeout(() => slot.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60); });
  bar.querySelector('[data-act=close]').addEventListener('click', e => { e.stopPropagation(); v.pause(); dismissed = true; box.classList.remove('mini'); });
  v.addEventListener('play', () => { dismissed = false; const b = bar.querySelector('[data-act=play]'); if (b) b.innerHTML = '&#10073;&#10073;'; });
  v.addEventListener('pause', () => { const b = bar.querySelector('[data-act=play]'); if (b) b.innerHTML = '&#9654;'; });
  // links that jump to the film start it with sound (user gesture)
  document.querySelectorAll('a[href="#film"]').forEach(a => a.addEventListener('click', () => { autoplayed = true; v.muted = false; v.play().catch(() => {}); setSound(); }));
});
