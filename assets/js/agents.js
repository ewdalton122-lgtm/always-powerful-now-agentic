/* Meet your agents: face cards that flip to a short, illustrative demo. [data-agents="page"] = full grid with filters; [data-agents="teaser"] = compact row for the home page. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  /* scroll only the demo's own scroll box, never the page */
  const into = el => { let p = el.parentElement; while (p && !p.classList.contains('agc-stage')) { if (p.scrollHeight > p.clientHeight + 2) { const t = el.offsetTop - p.offsetTop; if (t < p.scrollTop || t + el.offsetHeight > p.scrollTop + p.clientHeight) p.scrollTo({ top: Math.max(0, t - 8), behavior: 'smooth' }); return; } p = p.parentElement; } };
  const BADGE = {
    spark: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',
    headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
    box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    chat: '<path d="M4 5h16v11H8l-4 4z"/>',
    plug: '<path d="M9 2v6M15 2v6M7 8h10v4a5 5 0 0 1-10 0zM12 17v5"/>'
  };
  /* A friendly agent face: rounded head, antenna, eyes that blink, and a job badge. */
  function face(a, size = 120) {
    const id = 'g' + a.id + size;
    return `<svg class="mya-face" viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a.accent}"/><stop offset="1" stop-color="${a.color}"/></linearGradient></defs>
      <line x1="60" y1="14" x2="60" y2="26" stroke="${a.color}" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="11" r="6" fill="${a.accent}" stroke="${a.color}" stroke-width="3"/>
      <rect x="18" y="26" width="84" height="74" rx="30" fill="url(#${id})"/>
      <rect x="28" y="40" width="64" height="40" rx="18" fill="#fff" opacity=".96"/>
      <g class="mya-eyes"><ellipse cx="47" cy="58" rx="6" ry="7" fill="#0B1A3A"/><ellipse cx="73" cy="58" rx="6" ry="7" fill="#0B1A3A"/><circle cx="49" cy="55" r="2" fill="#fff"/><circle cx="75" cy="55" r="2" fill="#fff"/></g>
      <path d="M49 69q11 8 22 0" fill="none" stroke="#0B1A3A" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="36" cy="70" r="4" fill="${a.accent}" opacity=".8"/><circle cx="84" cy="70" r="4" fill="${a.accent}" opacity=".8"/>
      <g transform="translate(78 78)"><circle cx="14" cy="14" r="15" fill="#fff" stroke="${a.color}" stroke-width="3"/><g transform="translate(5 5) scale(.75)" fill="none" stroke="${a.color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${BADGE[a.badge] || BADGE.spark}</g></g>
    </svg>`;
  }

  /* ---------- demos ---------- */
  function bubble(box, who, text) {
    const el = document.createElement('div'); el.className = 'dm-msg ' + who; el.innerHTML = esc(text); box.appendChild(el);
    box.scrollTop = box.scrollHeight; return el;
  }
  async function typing(box, run) {
    const t = document.createElement('div'); t.className = 'dm-msg agent dm-typing'; t.innerHTML = '<i></i><i></i><i></i>'; box.appendChild(t); box.scrollTop = box.scrollHeight;
    await wait(850); t.remove(); return run.live;
  }
  async function playMsgs(box, msgs, run, opts = {}) {
    for (const m of msgs) {
      if (!run.live) return;
      const [who, ...rest] = m;
      if (who === 'agent') { if (!(await typing(box, run))) return; bubble(box, 'agent', rest[0]); await wait(900); }
      else if (who === 'user') { await wait(350); bubble(box, 'user', rest[0]); await wait(700); }
      else if (who === 'cards') {
        const row = document.createElement('div'); row.className = 'dm-cards';
        row.innerHTML = rest.map(x => { const [n, p, r] = x.split('|'); return `<div class="dm-card"><i></i><b>${esc(n)}</b><span>${esc(p)} · ★ ${esc(r)}</span></div>`; }).join('');
        box.appendChild(row); box.scrollTop = box.scrollHeight; await wait(1100);
      } else if (who === 'sys') { await wait(300); bubble(box, 'sys', (opts.sys || (s => s))(rest[0])); }
    }
  }
  const DEMO = {
    async chat(st, d, run) {
      st.innerHTML = `<div class="dm dm-${d.surface}"><div class="dm-bar"><span class="dm-dot"></span>${esc(d.title)}</div><div class="dm-body"></div></div>`;
      await playMsgs($('.dm-body', st), d.msgs, run);
    },
    async shop(st, d, run) {
      st.innerHTML = `<div class="dm dm-shop"><div class="dm-bar"><span class="dm-dot"></span>${esc(d.title)}</div><div class="dm-body"></div></div>`;
      await playMsgs($('.dm-body', st), d.msgs, run);
    },
    async anywhere(st, d, run) {
      st.innerHTML = `<div class="dm dm-any"><div class="dm-skins">${d.skins.map(([k, n], i) => `<button type="button" data-skin="${k}" class="${i ? '' : 'on'}">${esc(n)}</button>`).join('')}</div>
        <div class="dm-desk" data-k="${d.skins[0][0]}"><div class="dm-bar"><span class="dm-dot"></span><span class="dm-dname">${esc(d.skins[0][1])}</span> · Ticket #20431</div><div class="dm-body"></div></div>
        <p class="dm-note">Same Fin, same answers, whichever helpdesk you run.</p></div>`;
      const desk = $('.dm-desk', st), name = () => $('[data-skin].on', st).textContent;
      const setSkin = k => { $$('[data-skin]', st).forEach(b => b.classList.toggle('on', b.dataset.skin === k)); desk.dataset.k = k; $('.dm-dname', st).textContent = name(); const s = $('.dm-msg.sys', st); if (s) s.textContent = 'Resolved by Fin · handoff note added in ' + name(); };
      $$('[data-skin]', st).forEach(b => b.onclick = e => { e.stopPropagation(); run.manual = true; setSkin(b.dataset.skin); });
      await playMsgs($('.dm-body', st), d.msgs, run, { sys: s => s.replace('{skin}', name()) });
      for (let i = 1; run.live && !run.manual && i <= d.skins.length; i++) { await wait(1500); if (run.live && !run.manual) setSkin(d.skins[i % d.skins.length][0]); }
    },
    async timeline(st, d, run) {
      st.innerHTML = `<div class="dm dm-tl"><div class="dm-bar"><span class="dm-dot"></span>${esc(d.title)}</div><ol>${d.steps.map(([w, t, x]) => `<li><span class="tl-w">${esc(w)}</span><b>${esc(t)}</b><small>${esc(x)}</small></li>`).join('')}</ol><p class="dm-note">It remembers every touch between steps.</p></div>`;
      for (const li of $$('li', st)) { if (!run.live) return; li.classList.add('on'); into(li); await wait(1300); }
    },
    async flow(st, d, run) {
      st.innerHTML = `<div class="dm dm-flow"><div class="dm-bar"><span class="dm-dot"></span>${esc(d.title)}</div><div class="fl-steps">${d.steps.map(([t, x]) => `<div class="fl-s"><b>${esc(t)}</b><small>${esc(x)}</small></div>`).join('')}</div><div class="fl-log"><span>Audit record</span></div></div>`;
      const log = $('.fl-log', st); let k = 0;
      for (const s of $$('.fl-s', st)) { if (!run.live) return; s.classList.add('on'); into(s); const l = document.createElement('code'); l.textContent = `${String(9 + Math.floor(k / 2)).padStart(2, '0')}:${String(10 + k * 7).padStart(2, '0')}  ${s.querySelector('b').textContent.toLowerCase()} · ok`; log.appendChild(l); k++; await wait(1200); }
    },
    async info(st, d) {
      st.innerHTML = `<div class="dm dm-info"><div class="dm-bar"><span class="dm-dot"></span>${esc(d.title)}</div><ul>${d.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <p class="dm-note">${esc(d.note)}</p><div class="dm-links">${d.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)} &#8599;</a>`).join('')}</div></div>`;
    },
    async rekey(st, d, run) {
      st.innerHTML = `<div class="dm dm-rk"><div class="dm-bar"><span class="dm-dot"></span>${esc(d.title)}</div><div class="rk-two">
        <div class="rk-src"><span>Salesforce</span>${d.fields.map(([l, v]) => `<p><small>${esc(l)}</small><b>${esc(v)}</b></p>`).join('')}</div>
        <div class="rk-old"><span>Legacy billing (no API)</span>${d.fields.map(([l]) => `<p><small>${esc(l)}</small><em></em></p>`).join('')}<div class="rk-done">Saved ✓</div></div></div>
        <p class="dm-note">Learns the screens, re-keys deterministically, and heals itself when a screen changes.</p></div>`;
      const outs = $$('.rk-old em', st), srcs = $$('.rk-src p', st);
      for (let i = 0; i < d.fields.length; i++) {
        if (!run.live) return; srcs[i].classList.add('on'); into(outs[i]); const v = d.fields[i][1];
        for (let c = 1; c <= v.length; c++) { if (!run.live) return; outs[i].textContent = v.slice(0, c); await wait(28); }
        srcs[i].classList.remove('on'); await wait(250);
      }
      $('.rk-done', st).classList.add('on');
    }
  };

  /* ---------- page ---------- */
  function cardHTML(a) {
    return `<div class="agc" data-id="${a.id}" data-job="${a.job}" id="${a.id}" tabindex="0" role="button" aria-pressed="false" aria-label="${esc(a.name)}, ${esc(a.fn)}. ${esc(a.flip)}">
      <div class="agc-in">
        <div class="agc-front" style="--c:${a.color};--a:${a.accent}">
          <div class="agc-face">${face(a)}</div>
          <span class="badge ${a.status}">${esc(a.statusLabel)}</span>
          <h3>${esc(a.name)},<span class="agc-role">${esc(a.fn)}</span></h3>${a.plug ? `<span class="agc-plug">${esc(a.plug)}</span>` : ''}
          <p>${esc(a.line)}</p>
          <div class="agc-proof"><span>Proof</span>${esc(a.metric)}</div>
          <span class="agc-go">${esc(a.flip)} &#8635;</span>
        </div>
        <div class="agc-back" style="--c:${a.color};--a:${a.accent}">
          <div class="agc-bh">${face(a, 34)}<b>${esc(a.name)},</b><span>${esc(a.fn)}</span><button type="button" class="agc-x" aria-label="Flip back">&#8635;</button></div>
          <div class="agc-stage"></div>
          <div class="agc-facts"><p><span>Proof</span>${esc(a.metric)}</p><p><span>Works with</span>${esc(a.works)}</p></div>
          <div class="agc-foot">${a.demo.type === 'info' ? '<span></span>' : '<button type="button" class="agc-re">Replay</button>'}<span>${a.demo.type === 'info' ? 'In pilot' : 'Illustrative demo'} · <a href="${a.src[0][1]}" target="_blank" rel="noopener">Source</a></span></div>
        </div>
      </div></div>`;
  }
  function mountPage(root, D) {
    root.innerHTML = `<div class="agf" role="tablist">${D.jobs.map(([k, n], i) => `<button type="button" data-job="${k}" class="${i ? '' : 'on'}">${esc(n)}</button>`).join('')}</div>
      <div class="agg">${D.agents.map(cardHTML).join('')}</div>
      ${D.platform ? `<div class="agp"><span class="kicker">Also on the platform</span><div class="agp-g">${D.platform.map(t => `<a class="agp-t" href="${t.href}"><span class="badge ${t.status}">${esc(t.statusLabel)}</span><b>${esc(t.name)}</b><p>${esc(t.desc)}</p><small>${esc(t.detail)}</small><em>${esc(t.cta)} &rarr;</em></a>`).join('')}</div></div>` : ''}`;
    const runs = new Map();
    const start = card => {
      const a = D.agents.find(x => x.id === card.dataset.id); const prev = runs.get(card); if (prev) prev.live = false;
      const run = { live: true }; runs.set(card, run); DEMO[a.demo.type]($('.agc-stage', card), a.demo, run);
    };
    const flip = (card, on) => {
      card.classList.toggle('flipped', on); card.setAttribute('aria-pressed', on);
      if (on) start(card); else { const r = runs.get(card); if (r) r.live = false; }
    };
    $$('.agc', root).forEach(card => {
      card.addEventListener('click', e => {
        if (e.target.closest('a, .dm-skins button')) return;
        if (e.target.closest('.agc-re')) { e.stopPropagation(); return start(card); }
        if (e.target.closest('.agc-x')) { e.stopPropagation(); return flip(card, false); }
        if (!card.classList.contains('flipped')) flip(card, true);
      });
      card.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === card) { e.preventDefault(); flip(card, !card.classList.contains('flipped')); } });
    });
    $$('[data-job]', root).filter(b => b.tagName === 'BUTTON').forEach(b => b.onclick = () => {
      $$('.agf [data-job]', root).forEach(x => x.classList.toggle('on', x === b));
      $$('.agc', root).forEach(c => c.hidden = b.dataset.job !== 'all' && c.dataset.job !== b.dataset.job);
    });
    const h = location.hash.slice(1), t = h && $(`.agc[data-id="${h}"]`, root);
    if (t) setTimeout(() => { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); flip(t, true); }, 400);
  }
  function mountTeaser(root, D) {
    root.innerHTML = `<div class="agt">${D.agents.map(a => `<a class="agt-a" href="agents.html#${a.id}" style="--c:${a.color}">${face(a, 76)}<b>${esc(a.name)}</b><small>${esc(a.fn)}</small></a>`).join('')}</div>`;
  }
  document.addEventListener('DOMContentLoaded', async () => {
    const roots = $$('[data-agents]'); if (!roots.length) return;
    let D; try { D = await fetch('data/agents.json', { cache: 'no-cache' }).then(r => r.json()); } catch (e) { return; }
    roots.forEach(r => (r.dataset.agents === 'teaser' ? mountTeaser : mountPage)(r, D));
  });
})();
