/* Mission engine v2: classic way ↔ agentic way, on real Salesforce screens.
   Data: data/missions/<id>.json. Steps: { img|html, title, body, why?, hotspot:{x,y,w,h} %, type? } */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const TICK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const fmt = s => { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const STATUS = { ga: 'Generally available', beta: 'Beta', preview: 'Public preview', pilot: 'Pilot', soon: 'Coming' };
  const cmpHTML = (c, cls = '') => `<div class="cmp ${cls}" data-classic="${c.classic}" data-agentic="${c.agentic}" data-lc="${c.lc}" data-la="${c.la}"></div>${c.illustrative ? '<p class="source mt8">Illustrative recreation.</p>' : ''}`;

  async function boot() {
    const root = $('#mission'); if (!root) return;
    const id = new URLSearchParams(location.search).get('id') || 'setup';
    let M, index;
    try {
      [M, index] = await Promise.all([
        fetch(`data/missions/${id}.json`, { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json(); }),
        fetch('data/missions/index.json', { cache: 'no-cache' }).then(r => r.json())]);
    } catch (e) { root.innerHTML = '<div class="m-error wrap">We couldn\'t find that mission. <a href="missions.html">See all missions</a></div>'; return; }
    document.title = `${M.title} | Always powerful. Now agentic.`;
    render(root, M, index);
  }

  function render(root, M, index) {
    const order = index.missions.map(m => m.id);
    const nextId = order[(order.indexOf(M.id) + 1) % order.length];
    const nextMeta = index.missions.find(m => m.id === nextId);
    const group = (index.groups || []).find(g => g.id === M.group) || { title: '' };
    const total = M.steps.length, isVoice = M.kind === 'voice';
    let step = -1, clicks = 0, t0 = 0, timer = null, elapsed = 0, typing = null;

    root.innerHTML = `
      <div class="m-top"><div class="wrap m-top-in">
        <a class="m-back" href="missions.html" aria-label="All missions">&larr; Missions</a>
        <div class="m-title"><span class="kicker">${group.title} &middot; Mission ${M.n} of ${order.length}</span><b>${M.title}</b></div>
        <div class="m-clocks" aria-live="polite">
          <div class="clk classic"><span>The classic way</span><b>${M.classic.measure.short}</b></div>
          <div class="clk now"><span>The agentic way</span><b><i class="t">00:00</i></b></div>
        </div></div><div class="m-bar"><i style="width:0%"></i></div></div>
      <div class="m-stage-wrap"><div class="m-stage">
        <div class="m-browser"><div class="m-chrome"><span></span><span></span><span></span><em>${M.chrome || 'your-firm.my.salesforce.com'}</em></div>
          <div class="m-screen"><div class="m-zoom"><img class="m-img" alt=""><div class="m-html" hidden></div><div class="m-hot" role="button" tabindex="0" aria-label="Next step"><i></i></div><div class="m-typed" hidden></div><span class="m-cur" hidden><svg viewBox="0 0 24 24" width="26" height="26"><path d="M4 2l15 9.5-6.6 1.4L16 21l-3 1.4-3.6-8L4 18z" fill="#0B1A3A" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></span></div>
            <div class="m-work" aria-hidden="true"><span class="m-work-bar"></span><span class="m-work-pill"><img src="assets/brand/agentforce_icon.png" alt="">Agentforce is working<i></i><i></i><i></i></span></div><div class="m-toasts" aria-live="polite"></div></div></div>
        <aside class="m-guide m-chat">
          <div class="m-guide-head"><img src="assets/brand/astro.png" alt="Astro" class="m-astro"><div><span class="kicker">Step <b class="sn">1</b> of ${total}</span><h3 class="m-step-title"></h3></div></div>
          <p class="m-step-body"></p><div class="m-why"></div>
          <div class="m-convo" aria-live="polite"><div class="mc-lbl">Your conversation with Agentforce</div></div>
          <div class="m-guide-foot"><button class="btn btn-outline btn-sm m-prev" type="button">Back</button><button class="btn btn-primary btn-sm m-next" type="button">Do it for me</button></div>
        </aside></div></div>
      <div class="m-overlay m-intro"></div><div class="m-overlay m-result" hidden></div>`;

    const convo = $('.m-convo', root), work = $('.m-work', root), toasts = $('.m-toasts', root), cur = $('.m-cur', root);
    let busy = false; const W = ms => new Promise(r => setTimeout(r, ms));
    const img = $('.m-img', root), hot = $('.m-hot', root), typed = $('.m-typed', root), zoom = $('.m-zoom', root), htmlBox = $('.m-html', root), bar = $('.m-bar i', root);
    M.steps.forEach(s => { if (s.img) { const i = new Image(); i.src = s.img; } });

    if (isVoice) {
      $('.m-stage', root).outerHTML = `<div class="v-wrap"><div class="v-scene" id="vscene"></div>
        <aside class="m-guide" aria-live="polite"><div class="m-guide-head"><img src="assets/brand/astro.png" alt="Astro" class="m-astro"><div><span class="kicker">Hands-free</span><h3 class="m-step-title">Tap the mic and talk</h3></div></div>
        <p class="m-step-body">Pick a persona, then tap the microphone. Use your own voice (Chrome and Edge) or let us play the scripted version.</p>
        <div class="m-why"><span class="badge preview">Why it matters</span><p>Notes get captured the moment a visit ends.</p></div>
        <p class="hint">Interactive recreation of Agentforce Voice: Field Voice in the Salesforce mobile app.</p></aside></div>`;
    }

    const intro = $('.m-intro', root);
    intro.innerHTML = `<div class="m-card dark"><div class="grid-bg"></div>
      <div class="m-card-nav"><button class="m-backbtn" type="button" data-back>&larr; Back</button><a class="m-allbtn" href="missions.html">All missions</a><button class="m-x" type="button" data-back aria-label="Close and go back">&times;</button></div>
      <span class="kicker">What you've always had</span>
      <blockquote>${M.classic.statement}</blockquote>
      <div class="m-intro-cmp">${cmpHTML(M.cmp)}</div>
      <div class="m-classic-row"><span class="pill-classic">The classic way</span> <b>${M.classic.measure.big}</b> ${M.classic.measure.label}<span class="source"> &middot; ${M.classic.measure.note}</span></div>
      <div class="m-mission"><span class="kicker">The agentic way: your mission</span><p>${M.mission}</p></div>
      <div class="row"><button class="btn btn-glow m-start" type="button">Start the clock &rarr;</button><span class="small muted">${isVoice ? 'Interactive voice demo' : total + ' steps'} &middot; about ${M.minutes || 2} minutes &middot; drag the slider to compare</span></div></div>`;
    window.SFCompare && window.SFCompare.init(intro);
    const goBack = () => { if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) history.back(); else location.href = 'missions.html'; };
    intro.querySelectorAll('[data-back]').forEach(b => b.onclick = goBack);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.contains(intro)) goBack(); });
    $('.m-start', intro).onclick = () => { intro.classList.add('out'); setTimeout(() => intro.remove(), 450); start(); };

    function start() {
      t0 = performance.now(); timer = setInterval(tick, 250);
      if (isVoice) { window.SFVoice.mount($('#vscene', root), { click: () => clicks++, progress: p => bar.style.width = (p * 100) + '%', done: () => setTimeout(finish, 1200) }); return; }
      go(0);
      if (M.hello) { busy = true; setTimeout(async () => { const th = thinking(); await W(650); th.remove(); await streamAF(M.hello); busy = false; }, 450); }
    }
    function tick() { elapsed = (performance.now() - t0) / 1000; $('.clk.now .t', root).textContent = fmt(elapsed); }

    function go(i) {
      if (typing) { clearInterval(typing); typing = null; }
      if (i >= total) return finish();
      step = Math.max(0, i); const s = M.steps[step];
      bar.style.width = `${(step / total) * 100}%`;
      $('.sn', root).textContent = step + 1;
      $('.m-step-title', root).innerHTML = s.title;
      $('.m-step-body', root).innerHTML = s.body || '';
      $('.m-why', root).innerHTML = s.why ? `<span class="badge preview">Why it matters</span><p>${s.why}</p>` : '';
      $('.m-prev', root).disabled = step === 0;
      $('.m-next', root).textContent = s.type ? 'Type it for me' : (step === total - 1 ? 'Finish' : 'Do it for me');
      img.classList.add('swap');
      const apply = () => {
        if (s.html) { img.hidden = true; htmlBox.hidden = false; htmlBox.innerHTML = window.SFConcept[s.html](); }
        else { img.hidden = false; htmlBox.hidden = true; htmlBox.innerHTML = ''; img.src = s.img; img.alt = s.alt || s.title.replace(/<[^>]+>/g, ''); }
        img.classList.remove('swap'); zoom.classList.remove('kb'); zoom.style.transform = 'none';
        placeHot(s); typed.textContent = ''; typed.hidden = true; glide(s.hotspot);
        if (s.hotspot) { zoom.style.transformOrigin = `${s.hotspot.x + s.hotspot.w / 2}% ${s.hotspot.y + s.hotspot.h / 2}%`; requestAnimationFrame(() => requestAnimationFrame(() => zoom.classList.add('kb'))); }
      };
      setTimeout(apply, 180);
    }
    function placeHot(s) {
      const h = s.hotspot; if (!h) { hot.hidden = true; return; }
      hot.hidden = false; Object.assign(hot.style, { left: h.x + '%', top: h.y + '%', width: h.w + '%', height: h.h + '%' });
      hot.classList.remove('pulse'); void hot.offsetWidth; hot.classList.add('pulse');
      hot.setAttribute('aria-label', s.hotLabel || 'Click here to continue');
    }
    const esc = t => String(t).replace(/</g, '&lt;');
    function bub(who, html) { const d = document.createElement('div'); d.className = 'mc-b ' + who; d.innerHTML = (who.startsWith('af') ? '<img src="assets/brand/agentforce_icon.png" alt="">' : '') + `<div class="mc-t">${html}</div>`; convo.appendChild(d); convo.scrollTop = convo.scrollHeight; return d; }
    function thinking() { return bub('af think', '<span class="mc-dots"><i></i><i></i><i></i></span>'); }
    async function streamAF(text) { const d = bub('af', ''), t = d.querySelector('.mc-t'); const w = text.split(/(\s+)/); let a = ''; for (let k = 0; k < w.length; k++) { a += w[k]; if (k % 2 === 0) { t.innerHTML = a; convo.scrollTop = convo.scrollHeight; await W(32); } } t.innerHTML = text; convo.scrollTop = convo.scrollHeight; }
    async function typeMe(text, also) { const d = bub('me typing', ''), t = d.querySelector('.mc-t'); const per = Math.max(9, Math.min(30, 1500 / text.length)); for (let k = 1; k <= text.length; k++) { t.textContent = text.slice(0, k); if (also) also.textContent = text.slice(0, k); if (k % 3 === 0) convo.scrollTop = convo.scrollHeight; await W(per); } d.classList.remove('typing'); convo.scrollTop = convo.scrollHeight; }
    function chip(text) { const d = document.createElement('div'); d.className = 'mc-chip'; d.innerHTML = `<svg viewBox="0 0 24 24" width="13" height="13"><path d="M4 2l15 9.5-6.6 1.4L16 21l-3 1.4-3.6-8L4 18z" fill="currentColor"/></svg>${text}`; convo.appendChild(d); convo.scrollTop = convo.scrollHeight; }
    function toast(text) { const t = document.createElement('div'); t.className = 'm-toast'; t.innerHTML = `<span>${TICK}</span>${text}`; toasts.appendChild(t); setTimeout(() => t.classList.add('out'), 2600); setTimeout(() => t.remove(), 3200);
      const c = document.createElement('div'); c.className = 'mc-ok'; c.innerHTML = `<span>${TICK}</span>${text}`; convo.appendChild(c); convo.scrollTop = convo.scrollHeight; }
    function ripple(h) { if (!h) return; const r = document.createElement('i'); r.className = 'm-rip'; r.style.left = (h.x + h.w / 2) + '%'; r.style.top = (h.y + h.h / 2) + '%'; zoom.appendChild(r); setTimeout(() => r.remove(), 750); }
    function glide(h) { if (!h) { cur.hidden = true; return; } cur.hidden = false; cur.style.left = (h.x + h.w / 2 + 1.2) + '%'; cur.style.top = (h.y + h.h / 2 + 1.5) + '%'; }
    async function act() {
      const s = M.steps[step]; if (!s || busy) return; busy = true; clicks++;
      const last = step === total - 1;
      try {
        ripple(s.hotspot); hot.hidden = true; cur.classList.add('down'); setTimeout(() => cur.classList.remove('down'), 180);
        if (s.type) {
          const h = s.hotspot; typed.hidden = false; Object.assign(typed.style, { left: (h.x + 0.6) + '%', top: (h.y + 0.6) + '%', width: (h.w - 1.2) + '%' });
          await typeMe(s.type, typed); await W(380);
        } else if (s.you) { await W(120); await typeMe(s.you); await W(220); }
        else { const tt = String(s.title || '').replace(/<[^>]+>/g, ''); chip(s.chip || (/^send/i.test(tt) ? 'Sent' : /confirm/i.test(s.body || '') ? 'Confirmed' : 'You clicked')); await W(180); }
        if (s.af) {
          work.classList.add('on'); const th = thinking(); await W(950);
          if (!last) { go(step + 1); await W(460); }
          work.classList.remove('on'); th.remove(); await streamAF(s.af); if (s.ok) toast(s.ok);
          if (last) { await W(1700); go(total); }
        } else if (last) { if (s.ok) toast(s.ok); await W(500); go(total); }
        else { work.classList.add('on', 'quick'); await W(320); work.classList.remove('on', 'quick'); go(step + 1); }
      } finally { busy = false; }
    }
    hot.addEventListener('click', act);
    hot.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    if ($('.m-next', root)) $('.m-next', root).onclick = act;
    if ($('.m-prev', root)) $('.m-prev', root).onclick = () => { if (busy || step < 1) return; chip('Went back a step'); go(step - 1); };
    document.addEventListener('keydown', e => { if (!$('.m-intro', root) && $('.m-result', root).hidden && !isVoice) { if (e.key === 'ArrowRight') act(); if (e.key === 'ArrowLeft' && step > 0) go(step - 1); } });

    function finish() {
      clearInterval(timer); tick(); bar.style.width = '100%';
      window.SFProgress && window.SFProgress.complete(M.id, { seconds: Math.round(elapsed), clicks });
      const res = $('.m-result', root);
      const meaning = (M.result.meaning || []).map(m => `<li><span class="tick">${TICK}</span><span>${m}</span></li>`).join('');
      const need = (M.result.need || []).map(n => `<li><b>${n.name}</b><span class="badge ${n.status}">${STATUS[n.status] || n.status}</span></li>`).join('');
      const src = (M.result.sources || []).map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join(' &middot; ');
      res.hidden = false;
      res.innerHTML = `<div class="m-card dark m-res"><div class="grid-bg"></div><div class="burst" aria-hidden="true"></div>
        <div class="m-card-nav"><a class="m-backbtn" href="missions.html">&larr; All missions</a><button class="m-x" type="button" data-close aria-label="Close">&times;</button></div>
        <div class="m-badge"><img src="assets/brand/agentforce_icon.png" alt=""><span>Badge earned</span><b>${M.badgeName || M.title}</b></div>
        <h2 class="h2">${M.result.headline}</h2>
        <div class="m-vs">
          <div><span class="pill-classic">The classic way</span><div class="stat-num classic">${M.classic.measure.big}</div><div class="muted">${M.classic.measure.label}</div></div>
          <div class="arrow">+</div>
          <div><span class="pill-agentic">The agentic way</span><div class="stat-num">${fmt(elapsed)}</div><div class="muted">${total ? 'One conversation &middot; ' + total + ' guided steps' : 'Hands-free &middot; ' + clicks + ' taps'}</div></div>
        </div>
        <p class="both"><span class="tick">${TICK}</span>${M.result.both || 'Both paths still work. Use whichever fits the moment.'}</p>
        <div class="grid g2 mt24">
          <div class="glass card-pad"><span class="kicker">What it means for a firm like yours</span><ul class="m-list">${meaning}</ul></div>
          <div class="glass card-pad"><span class="kicker">What you'd need</span><ul class="m-need">${need}</ul>${M.result.note ? `<p class="small muted mt16">${M.result.note}</p>` : ''}</div>
        </div>
        <div class="m-res-cmp mt24"><span class="kicker">Compare again</span>${cmpHTML(M.cmp, 'small')}</div>
        <div class="row mt32 m-res-cta">
          <a class="btn btn-glow" href="mission.html?id=${nextId}">Next mission: ${nextMeta.title} &rarr;</a>
          <a class="btn btn-ghost" href="contact.html">Talk to your Salesforce team</a>
          <button class="btn btn-ghost m-replay" type="button">Replay</button></div>
        ${src ? `<p class="source mt24">Sources: ${src}</p>` : ''}
        <p class="source">${M.kind ? 'Interactive recreation with fictional data; not a live product screen.' : 'Screens captured in a Salesforce demo org; data is fictional. Steps are condensed for this walkthrough.'}</p></div>`;
      $('.m-replay', res).onclick = () => location.reload();
      res.querySelector('[data-close]').onclick = () => { res.hidden = true; };
      window.SFCompare && window.SFCompare.init(res);
      window.SFBurst && window.SFBurst($('.burst', res));
    }
  }
  document.addEventListener('DOMContentLoaded', boot);
})();
