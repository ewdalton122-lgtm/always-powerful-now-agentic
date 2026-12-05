/* Editions page: bundle animation, what-replaced-what, explorer, Flex Credits estimator, outcome simulator, first 90 days, ecosystem.
   Data: data/editions.json (no prices by design). */
(function () {
  const P = { tick: '<path d="M5 12.5l4.2 4.2L19 7"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', play: '<path d="M7 4l13 8-13 8z"/>', redo: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
    crm: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v16"/>', ai: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>', slack: '<path d="M9 3v8M15 13v8M3 15h8M13 9h8"/><circle cx="9" cy="15" r="2"/><circle cx="15" cy="9" r="2"/>', tableau: '<path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6v3M18 15v3M4.5 7.5h3M16.5 16.5h3"/>',
    security: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>', success: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>', credits: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9.5c0-1.4 1.3-2 3-2s3 .7 3 2-1.5 1.8-3 2.3-3 1-3 2.3 1.3 2 3 2 3-.6 3-2"/>',
    agents: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', apps: '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>', partners: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.2 2.2 3.6 5"/>',
    person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-3.5 3.8-5 7-5s6 1.5 7 5"/>', ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>' };
  const ic = (n, s = 18, sw = 1.9) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.ai}</svg>`;
  const fmt = n => n >= 1e6 ? parseFloat((n / 1e6).toFixed(2)) + ' million' : n.toLocaleString('en-US');
  const W = ms => new Promise(r => setTimeout(r, ms));
  const onView = (el, fn, m = '-20% 0px -35% 0px') => { let done = false; new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !done) { done = true; fn(); } }), { rootMargin: m }).observe(el); };

  /* ---------- 1. bundle it ---------- */
  function bundle(root, D) {
    root.innerHTML = `<div class="eb"><div class="eb-l"><span class="pill-classic">The classic way</span><h3>An edition, plus add-ons</h3>
        <div class="eb-stack">${D.bundle.map((b, i) => `<div class="eb-chip" data-k="${b.k}" style="--i:${i}"><span class="eb-ic">${ic(b.k, 17)}</span><div><b>${b.name}</b><small>${b.line}</small></div><em>${i ? 'Separate purchase' : 'Base edition'}</em></div>`).join('')}</div>
        <div class="eb-count"><b data-n>${D.bundle.length}</b> <span data-nt>things to buy, renew and manage</span></div></div>
      <div class="eb-mid"><button type="button" class="btn btn-primary eb-go">${ic('play', 15)} Bundle it</button></div>
      <div class="eb-r"><span class="pill-agentic">The new way</span><h3>One edition</h3>
        <div class="eb-card"><div class="eb-ch"><b>Core</b><span>Advanced and Max include it all, and more</span></div><div class="eb-rows">${D.bundle.map(b => `<div class="eb-row" data-k="${b.k}"><span class="eb-ck">${ic('tick', 13, 3)}</span><b>${b.name}</b><small>${b.line}</small></div>`).join('')}</div>
          <div class="eb-done">${ic('tick', 15, 3)} One edition. Everything included.</div></div></div></div>`;
    const go = root.querySelector('.eb-go'); let busy = false;
    async function play() {
      if (busy) return; busy = true; go.disabled = true;
      root.querySelector('.eb').classList.remove('done'); root.querySelectorAll('.eb-chip').forEach(c => c.classList.remove('gone')); root.querySelectorAll('.eb-row').forEach(r => r.classList.remove('in'));
      root.querySelector('[data-n]').textContent = D.bundle.length; root.querySelector('[data-nt]').textContent = 'things to buy, renew and manage'; await W(300);
      const chips = [...root.querySelectorAll('.eb-chip')];
      for (let i = 0; i < chips.length; i++) {
        const c = chips[i], row = root.querySelector(`.eb-row[data-k="${c.dataset.k}"]`);
        const a = c.getBoundingClientRect(), b = row.getBoundingClientRect();
        const ghost = c.cloneNode(true); ghost.classList.add('eb-ghost'); Object.assign(ghost.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' }); document.body.appendChild(ghost);
        c.classList.add('gone');
        const dx = b.left - a.left, dy = b.top - a.top;
        ghost.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${dx * .5}px,${dy * .5 - 40}px) scale(1.04)`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.92)`, opacity: .2 }], { duration: 620, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => { ghost.remove(); row.classList.add('in'); };
        root.querySelector('[data-n]').textContent = Math.max(1, D.bundle.length - i - 1);
        await W(300);
      }
      await W(500); root.querySelector('[data-n]').textContent = '1'; root.querySelector('[data-nt]').textContent = 'edition to buy, renew and manage'; root.querySelector('.eb').classList.add('done');
      go.innerHTML = `${ic('redo', 15)} Play again`; go.disabled = false; busy = false;
    }
    go.onclick = play; onView(root, play);
  }

  /* ---------- 2. what replaced what ---------- */
  function replaced(root, D) {
    root.innerHTML = `<div class="er">${D.replaces.map((r, i) => `<div class="er-row" style="--i:${i}"><span class="er-from">${r.from}</span><span class="er-arr"><i></i>${ic('arrow', 18, 2.4)}</span><span class="er-to"><b>${r.to}</b><small>${['Everything you know, plus AI, Slack, Tableau Next and Premier Success', 'Core, plus stronger security, more AI capacity and more data', 'The complete platform, with the most AI capacity'][i]}</small></span></div>`).join('')}</div>
      <div class="er-notes"><div>${ic('person', 16)}<span><b>Small team?</b> ${D.smallTeams}</span></div><div>${ic('security', 16)}<span><b>Already a customer?</b> Existing pricing on legacy editions stays the same, and Agentforce 1 customers can move to Max at no extra cost.</span></div></div>`;
    onView(root, () => root.querySelector('.er').classList.add('go'));
  }

  /* ---------- 3. explorer ---------- */
  function explorer(root, D) {
    let cloud = (location.hash.match(/(sales|service)/) || [])[1] || 'sales', hl = false;
    const want = (location.hash.match(/(core|advanced|max)/) || [])[1];
    root.innerHTML = `<div class="ex-bar"><div class="ex-tabs" role="tablist">${Object.entries(D.clouds).map(([k, c]) => `<button type="button" role="tab" data-c="${k}">${c.label}</button>`).join('')}</div>
      <label class="ex-hl"><input type="checkbox"><span class="ex-sw"><i></i></span>Highlight what used to be an add-on</label></div>
      <div class="ex-every"><span class="kicker">Included in every edition</span><div class="ex-ev">${D.everyEdition.map(e => `<a class="ex-e add" href="${e.link}"><span class="eb-ic">${ic(e.k, 16)}</span><div><b>${e.name}</b><small>${e.line}</small><em>${e.linkT} →</em></div><i class="ex-was">Used to be an add-on</i></a>`).join('')}</div></div>
      <div class="ex-cols"></div>`;
    const cols = root.querySelector('.ex-cols');
    const draw = () => {
      root.querySelectorAll('[data-c]').forEach(b => b.classList.toggle('on', b.dataset.c === cloud));
      const C = D.clouds[cloud];
      cols.innerHTML = ['core', 'advanced', 'max'].map((t, i) => { const T = C[t]; return `<div class="ex-col ${t}${want === t ? ' want' : ''}" id="${cloud}-${t}" style="--i:${i}"><div class="ex-h"><span class="ex-rep">Replaces ${T.replaces}</span><h3>${T.name}</h3><p>${T.head}</p></div>
        <div class="ex-cr"><span>${ic('credits', 15)}</span><div><b>${fmt(T.credits)} Flex Credits</b><small>a year · about ${fmt(Math.round(T.credits / D.credits.perAction))} agent actions</small></div></div>
        <ul class="ex-adds">${T.adds.map(a => `<li class="${a.wasAddon ? 'add' : ''}"><span class="eb-ck">${ic('tick', 12, 3)}</span><div><b>${a.name}</b><small>${a.line}</small></div><i class="ex-was">Used to be an add-on</i></li>`).join('')}</ul>
        <div class="ex-firm"><span class="kicker">For a services firm</span><p>${T.firm}</p></div>${T.future ? `<p class="ex-fut">${ic('ai', 13)} ${T.future}</p>` : ''}</div>`; }).join('');
      root.classList.toggle('hl', hl);
    };
    root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { cloud = b.dataset.c; draw(); });
    root.querySelector('.ex-hl input').onchange = e => { hl = e.target.checked; root.classList.toggle('hl', hl); };
    draw();
    if (want) setTimeout(() => document.getElementById(`${cloud}-${want}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 400);
  }

  /* ---------- 4. Flex Credits + outcomes ---------- */
  function credits(root, D) {
    const C = D.clouds.sales, tiers = ['core', 'advanced', 'max'];
    root.innerHTML = `<div class="ec"><div class="ec-card glass"><span class="kicker">Estimator</span><h3>How far do included credits go?</h3>
        <p class="ec-p">${D.credits.note}</p>
        <label class="ec-sl"><span>Agent actions per month</span><b data-v></b><input type="range" min="0" max="100" value="38"></label>
        <div class="ec-ex"><span>That’s about</span><b data-ex></b></div>
        <div class="ec-bars">${tiers.map(t => `<div class="ec-bar" data-t="${t}"><span>${C[t].name}</span><div><i></i></div><b></b></div>`).join('')}</div>
        <p class="ec-foot">Included credits are per org, per year, and don’t roll over. Need more? Your Salesforce team can add capacity.</p></div>
      <div class="ec-card glass"><span class="kicker">Pay per outcome</span><h3>With the Help Agent, you pay only when it resolves the issue.</h3>
        <p class="ec-p">Run 24 client conversations through the Help Agent. Resolved ones count; anything handed to a person doesn’t.</p>
        <div class="ec-grid">${Array.from({ length: 24 }, () => '<i></i>').join('')}</div>
        <div class="ec-tally"><span class="r"><b data-r>0</b> resolved, so they count</span><span class="h"><b data-h>0</b> handed to a person, not counted</span></div>
        <button type="button" class="btn btn-glow btn-sm ec-go">${ic('play', 13)} Run the conversations</button>
        <p class="ec-foot">Help Agent is included in Advanced and Max Service editions.</p></div></div>`;
    const sl = root.querySelector('input[type=range]');
    const val = () => { const p = +sl.value / 100; return Math.round(Math.pow(10, 1.7 + p * 3) / 50) * 50; };
    const upd = () => { const a = val(), yr = a * 12 * D.credits.perAction; root.querySelector('[data-v]').textContent = a.toLocaleString('en-US');
      root.querySelector('[data-ex]').textContent = `${(a * 12).toLocaleString('en-US')} actions, or ${fmt(yr)} credits a year`;
      tiers.forEach(t => { const inc = C[t].credits, pct = yr / inc, row = root.querySelector(`.ec-bar[data-t="${t}"]`); row.querySelector('i').style.width = Math.min(100, pct * 100) + '%'; row.classList.toggle('over', pct > 1);
        row.querySelector('b').textContent = pct > 1 ? 'Add capacity' : `${Math.round(pct * 100)}% of ${fmt(inc)}`; }); };
    sl.oninput = upd; upd();
    const go = root.querySelector('.ec-go'), dots = [...root.querySelectorAll('.ec-grid i')];
    const OUT = [1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1];
    async function sim() { go.disabled = true; dots.forEach(d => d.className = ''); let r = 0, h = 0; root.querySelector('[data-r]').textContent = 0; root.querySelector('[data-h]').textContent = 0;
      for (let i = 0; i < dots.length; i++) { dots[i].className = 'run'; await W(150); dots[i].className = OUT[i] ? 'res' : 'hand'; OUT[i] ? r++ : h++; root.querySelector('[data-r]').textContent = r; root.querySelector('[data-h]').textContent = h; }
      go.innerHTML = `${ic('redo', 13)} Run again`; go.disabled = false; }
    go.onclick = sim; onView(root.querySelector('.ec-grid'), sim);
  }

  /* ---------- 5. first 90 days ---------- */
  function ninety(root, D) {
    const S = D.success; let cur = 0;
    root.innerHTML = `<div class="en"><div class="en-line">${S.stages.map((s, i) => `<button type="button" class="en-st" data-i="${i}"><span class="en-dot">${i + 1}</span><small>${s.days}</small><b>${s.title}</b></button>`).join('')}<i class="en-track"><i></i></i></div>
      <div class="en-panel"></div>
      <div class="en-inc"><span class="kicker">What Premier Success includes</span><div class="en-chips">${S.includes.map(x => `<span>${ic('tick', 12, 3)} ${x}</span>`).join('')}</div><p class="ec-foot lite">Premier Success is included with Core, Advanced and Max. Example timeline; every rollout is different.</p></div></div>`;
    const panel = root.querySelector('.en-panel');
    const set = i => { cur = i; root.querySelectorAll('.en-st').forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('past', k < i); }); root.querySelector('.en-track i').style.width = (i / (S.stages.length - 1) * 100) + '%';
      const s = S.stages[i]; panel.innerHTML = `<div class="en-in"><div><span class="kicker">${s.days}</span><h3>${s.title}</h3><ul>${s.items.map(x => `<li>${ic('tick', 14, 3)}<span>${x}</span></li>`).join('')}</ul></div><a class="btn btn-primary btn-sm" href="mission.html?id=${s.mission}">Try it: ${s.missionT} →</a></div>`; };
    root.querySelectorAll('.en-st').forEach(b => b.onclick = () => { clearInterval(tour); set(+b.dataset.i); });
    set(0); let tour = null; onView(root, () => { let k = 0; tour = setInterval(() => { k++; if (k >= S.stages.length) return clearInterval(tour); set(k); }, 3200); });
  }

  /* ---------- 6. ecosystem + sources ---------- */
  function eco(root, D) {
    root.innerHTML = `<div class="ee">${D.ecosystem.map((e, i) => `<div class="ee-c glass" style="--i:${i}"><span class="ee-ic">${ic(e.k, 22)}</span><h3>${e.name}</h3><p>${e.line}</p></div>`).join('')}</div>
      <div class="row mt24" style="justify-content:center"><a class="btn btn-ghost btn-sm" href="https://appexchange.salesforce.com/learn/agentexchange-explained" target="_blank" rel="noopener">AgentExchange explained ${ic('ext', 13)}</a><a class="btn btn-ghost btn-sm" href="cbs.html">For services firms →</a></div>`;
  }
  function sources(root, D) {
    root.innerHTML = `<div class="es"><div><span class="kicker">Good to know</span><ul>${D.notes.map(n => `<li>${n}</li>`).join('')}</ul></div><div><span class="kicker">Sources, as of ${D.asOf}</span><ul>${D.sources.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label}</a></li>`).join('')}</ul></div></div>`;
  }

  async function boot() {
    document.querySelectorAll('[data-inc]').forEach(el => onView(el, () => el.classList.add('in'), '-15% 0px -30% 0px'));
    if (!document.querySelector('[data-bundle],[data-explorer]')) return;
    let D; try { D = await fetch('data/editions.json', { cache: 'no-cache' }).then(r => r.json()); } catch (e) { return; }
    const M = { '[data-bundle]': bundle, '[data-replaced]': replaced, '[data-explorer]': explorer, '[data-credits]': credits, '[data-ninety]': ninety, '[data-eco]': eco, '[data-ed-sources]': sources };
    Object.entries(M).forEach(([sel, fn]) => document.querySelectorAll(sel).forEach(el => fn(el, D)));
  }
  window.SFEditions = { load: () => fetch('data/editions.json', { cache: 'no-cache' }).then(r => r.json()) };
  document.addEventListener('DOMContentLoaded', boot);
})();
