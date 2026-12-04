/* "Just talk to it": AIforce conversation demo — grounded answers + generated artifacts + confirmed write-back.
   Illustrative recreation using the demo org's data. Assistants come from data/assistants.json. */
(function () {
  const TICK = '<svg viewBox="0 0 24 24" width="14" height="14"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SCRIPTS = [
    { id: 'brief', chip: 'Prep me for my 2pm with City of Brookhaven',
      sources: ['Account', '3 opportunities', '4 cases', '12 activities'],
      reply: 'Here\'s your briefing. The relationship is strong (customer since 2006, survey score 9/10), but two critical cases are open and the $186K renewal is waiting on revised pricing. I made you a one-page brief.',
      artifact: () => `<div class="art brief"><div class="art-h"><span class="kicker">Meeting brief</span><b>City of Brookhaven Water Utility</b><small>2:00 PM &middot; Dana Whitfield, Water Superintendent</small></div>
        <div class="art-kpis"><div><b>$186K</b><span>Renewal in play</span></div><div><b>2</b><span>Critical cases</span></div><div><b>9/10</b><span>Last survey</span></div><div><b>20 yrs</b><span>Customer</span></div></div>
        <ol class="art-pts"><li><b>Lead with the fix.</b> Acknowledge both Airport Road cases and share a resolution timeline.</li><li><b>Close the gap on pricing.</b> Bring the revised renewal pricing Dana asked for.</li><li><b>Plant the seed for FY27.</b> Confirm the budget letter timing with Elena.</li></ol></div>` },
    { id: 'chart', chip: 'Which deals need attention this week? Chart it.',
      sources: ['11 opportunities', '8 tasks', '12 events'],
      reply: 'Five deals are past their close date. Marlow Springs is the biggest at $2.38M and has been quiet for six weeks. Here\'s the picture, ranked by amount.',
      artifact: () => { const d = [['Marlow Springs', 2.38], ['Harbor Point', 2.17], ['Oconee Valley', 1.71], ['Lakeside', 1.11], ['Etowah Valley', 0.95]]; const max = 2.5;
        return `<div class="art chart"><div class="art-h"><span class="kicker">Past-due pipeline</span><b>Deals needing attention this week</b><small>Ranked by amount &middot; USD millions</small></div>
        <div class="bars">${d.map((r, i) => `<div class="bar" style="--w:${(r[1] / max * 100).toFixed(1)}%;--d:${i * 0.12}s"><span>${r[0]}</span><i></i><b>$${r[1].toFixed(2)}M</b></div>`).join('')}</div>
        <p class="art-note">Suggested: call Marlow Springs today to confirm the council agenda date.</p></div>`; } },
    { id: 'doc', chip: 'Draft a one-pager for the Hilltop renewal',
      sources: ['Opportunity', 'Quote', 'Account history'],
      reply: 'Done. Here\'s a client-ready one-pager for the Hilltop Program Renewal, built from the opportunity, the current quote and the account history. Want me to log it?',
      artifact: () => `<div class="art doc"><div class="doc-top"><span class="doc-logo"></span><small>Prepared for City of Brookhaven Water Utility</small></div>
        <h4>Hilltop Program Renewal</h4><p class="doc-sub">Proposal summary &middot; December 2026</p>
        <div class="doc-sec"><b>What you get</b><p>Continued maintenance coverage for the Hilltop and Airport Road sites, priority emergency response, and quarterly condition reporting.</p></div>
        <div class="doc-grid"><div><small>Investment</small><b>$186,000</b></div><div><small>Term</small><b>12 months</b></div><div><small>Decision</small><b>Dec 22</b></div></div>
        <div class="doc-sec"><b>Next steps</b><p>Review revised pricing &rarr; council agenda &rarr; signature.</p></div></div>` },
  ];

  async function mount(root) {
    let A = [];
    try { A = (await fetch('data/assistants.json').then(r => r.json())).assistants; } catch (e) { A = [{ id: 'chatgpt', name: 'ChatGPT', product: 'ChatGPTforce', status: 'ga', statusLabel: 'Available now' }]; }
    let cur = A[0], busy = false;
    root.innerHTML = `
      <div class="tk-tabs" role="tablist">${A.map((a, i) => `<button role="tab" type="button" data-a="${a.id}" class="${i ? '' : 'on'}">${a.name}</button>`).join('')}</div>
      <div class="tk-grid">
        <div class="tk-chat">
          <div class="tk-head"><span class="tk-av"></span><div><b class="tk-name"></b><small><span class="tk-prod"></span> &middot; <span class="badge tk-st"></span></small></div><span class="tk-conn">${TICK} Connected to Salesforce &middot; as Eric Dalton</span></div>
          <div class="tk-body" aria-live="polite"><div class="tk-msg ai">Hi Eric. Ask me anything about your clients, pipeline or service. I'm grounded in your Salesforce data and I only see what you can see.</div></div>
          <div class="tk-chips">${SCRIPTS.map(s => `<button type="button" data-s="${s.id}">${s.chip}</button>`).join('')}</div>
        </div>
        <div class="tk-canvas"><div class="tk-empty"><span class="kicker">Artifacts</span><p>Briefs, charts and one-pagers appear here, built from your live Salesforce data.</p></div></div>
      </div>
      <p class="source mt16">Illustrative recreation using data from a Salesforce demo org. Assistant availability varies; status shown on each tab.</p>`;
    const body = root.querySelector('.tk-body'), canvas = root.querySelector('.tk-canvas');
    const setA = a => { cur = a; root.querySelector('.tk-name').textContent = a.name; root.querySelector('.tk-prod').textContent = a.product; const st = root.querySelector('.tk-st'); st.className = 'badge tk-st ' + a.status; st.textContent = a.statusLabel; root.querySelectorAll('[data-a]').forEach(b => b.classList.toggle('on', b.dataset.a === a.id)); };
    setA(cur);
    root.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => setA(A.find(a => a.id === b.dataset.a))));
    const add = (cls, html) => { const d = document.createElement('div'); d.className = 'tk-msg ' + cls; d.innerHTML = html; body.appendChild(d); body.scrollTop = body.scrollHeight; return d; };
    const typeInto = (el, text, done) => { let k = 0; const iv = setInterval(() => { el.textContent = text.slice(0, k += 3); body.scrollTop = body.scrollHeight; if (k >= text.length) { clearInterval(iv); done && done(); } }, 18); };

    root.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => {
      if (busy) return; busy = true; const S = SCRIPTS.find(s => s.id === b.dataset.s);
      add('me', S.chip);
      const src = add('src', `<span class="tk-spin"></span> Searching Salesforce&hellip;`);
      let i = 0; const iv = setInterval(() => {
        if (i < S.sources.length) { src.innerHTML = `<span class="tk-spin"></span> Searching Salesforce: ${S.sources.slice(0, ++i).map(x => `<span class="chip">${x}</span>`).join(' ')}`; return; }
        clearInterval(iv); src.innerHTML = `${TICK} Grounded in ${S.sources.map(x => `<span class="chip">${x}</span>`).join(' ')}`; src.classList.add('done');
        const r = add('ai', ''); typeInto(r, S.reply, () => {
          canvas.innerHTML = S.artifact(); canvas.firstElementChild.classList.add('in');
          if (S.id === 'doc') {
            const c = add('card', `<b>Update Salesforce?</b><div>Log activity: <i>Sent renewal one-pager</i></div><div>Task: <i>Follow up with Dana</i> &middot; due Friday</div><div class="row" style="margin-top:8px"><button class="btn btn-primary btn-sm" type="button">Confirm</button><button class="btn btn-outline btn-sm" type="button">Edit</button></div>`);
            c.querySelector('.btn-primary').onclick = () => { c.querySelectorAll('button').forEach(x => x.disabled = true); add('ai ok', `${TICK} Saved to Salesforce: 1 activity logged, 1 task created. Your permissions applied.`); };
          }
          busy = false;
        });
      }, 420);
    }));
  }
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-talk]').forEach(mount));
})();
