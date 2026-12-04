/* AIforce: "Your view" (left) + "What's happening underneath" (right), per assistant.
   Illustrative recreation; partner interfaces are simulated. Tab names/status can be overridden in data/assistants.json. */
(function () {
  const TICK = '<svg viewBox="0 0 24 24" width="14" height="14"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const COLS = ['Your surface', 'Connector', 'Identity', 'Systems', 'Trust', 'Output'];

  const art = {
    chart: () => { const d = [['Marlow Springs', 2.38], ['Harbor Point', 2.17], ['Oconee Valley', 1.71], ['Lakeside', 1.11], ['Etowah Valley', 0.95]];
      return `<div class="art chart in"><div class="art-h"><span class="kicker">Past-due pipeline</span><b>Deals needing attention this week</b><small>Ranked by amount &middot; USD millions</small></div>
      <div class="bars">${d.map((r, i) => `<div class="bar" style="--w:${(r[1] / 2.5 * 100).toFixed(1)}%;--d:${i * 0.12}s"><span>${r[0]}</span><i></i><b>$${r[1].toFixed(2)}M</b></div>`).join('')}</div>
      <p class="art-note">Suggested: call Marlow Springs today to confirm the council agenda date.</p></div>`; },
    brief: () => `<div class="art brief in"><div class="art-h"><span class="kicker">Meeting brief &middot; 2:00 PM</span><b>City of Brookhaven Water Utility</b><small>With Dana Whitfield, Marcus Lee &middot; from your calendar + Salesforce</small></div>
      <div class="art-kpis"><div><b>$186K</b><span>Renewal in play</span></div><div><b>2</b><span>Critical cases</span></div><div><b>9/10</b><span>Last survey</span></div><div><b>Dec 2</b><span>Last email</span></div></div>
      <ol class="art-pts"><li><b>Lead with the fix</b> on both Airport Road cases.</li><li><b>Bring revised pricing</b>; Dana asked for it on Dec 2.</li><li><b>Confirm FY27 budget timing</b> with Elena.</li></ol></div>`,
    surface: () => `<div class="art surf in"><div class="surf-h"><img src="assets/logos/slack_color.svg" alt=""><b>Brookhaven &middot; account health</b><span class="badge ga">Live</span></div>
      <div class="art-kpis k3"><div><b>$186K</b><span>Open pipeline</span></div><div><b>4</b><span>Open cases &middot; 2 critical</span></div><div><b>Healthy</b><span>Engagement trend</span></div></div>
      <div class="spark"><i style="height:40%"></i><i style="height:55%"></i><i style="height:48%"></i><i style="height:70%"></i><i style="height:62%"></i><i style="height:80%"></i><i style="height:76%"></i><i style="height:88%"></i></div>
      <div class="row surf-act"><button class="btn btn-primary btn-sm" type="button" data-confirm>Assign critical cases to Tom</button><button class="btn btn-outline btn-sm" type="button">Open in Salesforce</button></div></div>`,
    onepager: () => `<div class="art doc rich in"><div class="doc-top"><span class="doc-logo"></span><small>Prepared for City of Brookhaven Water Utility</small></div>
      <h4>Hilltop Program Renewal</h4><p class="doc-sub">Proposal summary &middot; December 2026</p>
      <div class="doc-grid"><div><small>Investment</small><b>$186,000</b></div><div><small>Term</small><b>12 months</b></div><div><small>Decision</small><b>Dec 22</b></div></div>
      <div class="doc-two"><div class="doc-sec"><b>What you get</b><p>Maintenance coverage for Hilltop and Airport Road, priority emergency response, quarterly condition reports.</p></div>
        <div class="doc-mini"><small>Service events, last 6 quarters</small><div class="spark sm"><i style="height:30%"></i><i style="height:45%"></i><i style="height:38%"></i><i style="height:60%"></i><i style="height:52%"></i><i style="height:72%"></i></div></div></div>
      <div class="doc-flag"><b>Billing check (via MuleSoft):</b> 2 open invoices &middot; $42,150 past due. Recommend resolving before signature.</div></div>`,
  };

  const SC = {
    chatgpt: { surface: 'chatgpt', head: 'ChatGPT', sub: 'Salesforce app connected', prompt: 'Which deals need attention this week? Chart it.',
      nodes: { s: ['ChatGPT', 'your conversation'], p: ['ChatGPTforce', 'Salesforce app &middot; MCP'], id: ['Identity', 'as Eric Dalton'], sys: [['sc', 'Sales Cloud', 'Opportunity &middot; Task'], ['d3', 'Data 360', 'engagement signals']], tr: ['Trust Layer', 'grounding &middot; zero retention'], out: ['Chart', 'right in the chat'] },
      steps: [
        { me: true, lit: ['s', 'p'], log: ['intent &middot; deals at risk &rarr; tool: Salesforce (ChatGPTforce)'] },
        { lit: ['id'], log: ['auth &middot; OAuth session as eric.dalton &middot; profile: Sales User', 'sharing &middot; record access + field-level security enforced'] },
        { lit: ['sc'], log: ['salesforce.query &middot; Opportunity WHERE IsClosed = false AND CloseDate &lt; TODAY &rarr; 11 rows', 'salesforce.query &middot; Task WHERE Status != Completed &rarr; 8 rows'] },
        { lit: ['d3'], log: ['data360.query &middot; account engagement signals &rarr; 5 profiles'] },
        { lit: ['tr'], log: ['trust &middot; grounded on 24 records &middot; toxicity check passed', 'model &middot; zero data retention'] },
        { lit: ['out'], ai: 'Five deals are past their close date. Marlow Springs is the biggest at $2.38M and has been quiet for six weeks.', art: 'chart', log: ['render &middot; chart artifact &middot; 5 deals ranked by amount'] }],
      stats: [['Records read', 24], ['Permission checks', 19], ['Systems', 2], ['Data retained by model', 0]] },
    copilot: { surface: 'copilot', head: 'Copilot', sub: 'Outlook &middot; with Salesforce', prompt: 'Prep me for my 2pm with City of Brookhaven.',
      nodes: { s: ['Microsoft Copilot', 'Outlook &middot; Word &middot; Teams'], p: ['Copilotforce', 'Salesforce agent'], id: ['Identity', 'as Eric Dalton'], sys: [['g', 'Microsoft Graph', 'calendar &middot; email'], ['sc', 'Sales Cloud', 'Account &middot; Opp &middot; Case']], tr: ['Trust Layer', 'grounding &middot; audit trail'], out: ['Meeting brief', 'insert into Word'] },
      steps: [
        { me: true, lit: ['s', 'p'], log: ['intent &middot; meeting prep &rarr; agent: Salesforce (Copilotforce)'] },
        { lit: ['g'], log: ['graph.calendar &middot; 2:00 PM City of Brookhaven &middot; 3 attendees', 'graph.mail &middot; latest thread with Dana Whitfield &middot; Dec 2'] },
        { lit: ['id'], log: ['auth &middot; Salesforce session as eric.dalton &middot; permissions enforced'] },
        { lit: ['sc'], log: ['salesforce.get &middot; Account: City of Brookhaven Water Utility', 'salesforce.query &middot; Opportunity (3) &middot; Case WHERE Priority = Critical (2)'] },
        { lit: ['tr'], log: ['trust &middot; grounded on 9 records + 2 Graph items &middot; logged for audit'] },
        { lit: ['out'], ai: 'Here\'s your brief, combining your calendar, Dana\'s latest email and Salesforce.', art: 'brief', log: ['render &middot; meeting brief &middot; ready to insert into Word'],
          confirm: 'Log this prep as a note on the Brookhaven account?', saved: 'Saved to Salesforce: note logged on the account.', savedLog: 'salesforce.create &middot; Note on Account &middot; confirmed by user' }],
      stats: [['Records read', 11], ['Permission checks', 12], ['Systems', 2], ['Data retained by model', 0]] },
    slack: { surface: 'slack', head: '# brookhaven-account', sub: 'Slack', prompt: '@Slackbot where do we stand with Brookhaven, and what\'s at risk?',
      nodes: { s: ['Slackbot', '#brookhaven-account'], p: ['Slack MCP client', 'built into Slack'], id: ['Identity', 'as Eric Dalton'], sys: [['d3', 'Data 360 MCP', 'unified client profile'], ['tn', 'Tableau Next MCP', 'semantic metrics'], ['sc', 'Sales Cloud', 'Case &middot; Opportunity']], tr: ['Trust Layer', 'grounding &middot; permissions'], out: ['Surface', 'live card in channel'] },
      steps: [
        { me: true, lit: ['s', 'p'], log: ['mention &middot; @Slackbot &rarr; Salesforce tools via MCP'] },
        { lit: ['id'], log: ['auth &middot; Slack user linked to Salesforce as eric.dalton'] },
        { lit: ['d3'], log: ['data360.profile &middot; City of Brookhaven &middot; 4 contacts &middot; 4 cases &middot; 3 opportunities'] },
        { lit: ['tn'], log: ['tableau_next.metric &middot; engagement_trend &middot; last 90 days'] },
        { lit: ['sc', 'tr'], log: ['salesforce.query &middot; Case WHERE Priority = Critical &rarr; 2', 'trust &middot; grounded on 31 records'] },
        { lit: ['out'], ai: 'Brookhaven is healthy overall, but two critical cases need an owner. Here\'s a live view:', art: 'surface', log: ['render &middot; Slack Surface &middot; refreshes live'],
          waitBtn: true, saved: 'Done. Both critical cases are now assigned to Tom Becker.', savedLog: 'salesforce.update &middot; 2 Cases &rarr; Owner: Tom Becker &middot; confirmed by user' }],
      stats: [['Records read', 31], ['Permission checks', 14], ['Systems', 3], ['Data retained by model', 0]] },
    partner: { surface: 'partner', head: '', sub: 'AIforce partner plugin', prompt: 'Build a client-ready renewal one-pager for Hilltop, and check whether they\'re current on billing.',
      nodes: { s: ['AI assistant', 'rich artifacts'], p: ['AIforce plugin', 'Salesforce skills &middot; MCP'], id: ['Identity', 'as Eric Dalton'], sys: [['sc', 'Sales Cloud', 'Opportunity &middot; Quote'], ['d3', 'Data 360', 'account history'], ['mu', 'MuleSoft MCP Bridge', 'billing system API']], tr: ['Trust Layer', 'grounding &middot; zero retention'], out: ['One-pager', 'client-ready artifact'] },
      steps: [
        { me: true, lit: ['s', 'p'], log: ['intent &middot; build artifact &rarr; skills: renewal_brief, billing_check'] },
        { lit: ['id'], log: ['auth &middot; MCP session as eric.dalton &middot; scoped permissions'] },
        { lit: ['sc'], log: ['salesforce.get &middot; Opportunity: Hilltop Program Renewal &middot; $186K', 'salesforce.get &middot; Quote &middot; 12-month term'] },
        { lit: ['d3'], log: ['data360.timeline &middot; 20 years &middot; 14 service events'] },
        { lit: ['mu'], log: ['mulesoft.mcp &middot; billing-api GET /invoices?account=brookhaven &rarr; 2 open &middot; $42,150 past due'] },
        { lit: ['tr'], log: ['trust &middot; grounded on 18 records + 1 billing response', 'model &middot; zero data retention'] },
        { lit: ['out'], ai: 'Here\'s your one-pager. One flag: they have $42,150 past due, so I\'d resolve that before signature.', art: 'onepager', log: ['render &middot; one-pager artifact &middot; with billing callout'],
          confirm: 'Attach the one-pager to the opportunity and log the activity?', saved: 'Saved to Salesforce: file attached, activity logged.', savedLog: 'salesforce.create &middot; File + Activity on Opportunity &middot; confirmed by user' }],
      stats: [['Records read', 19], ['Permission checks', 16], ['Systems', 3], ['Data retained by model', 0]] },
  };
  const DEFAULT_TABS = [
    { id: 'chatgpt', name: 'ChatGPT', status: 'ga', statusLabel: 'Available now', logo: 'openai' },
    { id: 'copilot', name: 'Microsoft Copilot', status: 'preview', statusLabel: 'Public preview', logo: 'microsoft' },
    { id: 'slack', name: 'Slack', status: 'ga', statusLabel: 'Generally available', logo: 'slack' },
    { id: 'partner', name: '', status: 'beta', statusLabel: 'Beta', logo: 'partner_color' },
  ];

  async function mount(root) {
    let tabs = DEFAULT_TABS;
    try { const j = await fetch('data/assistants.json').then(r => r.json()); tabs = DEFAULT_TABS.map(t => Object.assign({}, t, (j.assistants || []).find(a => a.id === t.id) || {})); } catch (e) { }
    root.innerHTML = `<div class="tk-tabs" role="tablist">${tabs.map((t, i) => `<button role="tab" type="button" data-a="${t.id}" class="${i ? '' : 'on'}"><img src="assets/logos/${t.logo}.svg" alt="" class="tk-ti ${t.logo === 'partner_color' ? 'color' : ''}">${t.name ? `<span>${t.name}</span>` : ''}</button>`).join('')}</div>
      <div class="tw"><div class="tw-l"><div class="tw-cap"><span class="kicker">Your view</span><span class="small muted">What you see: one ask, a finished result</span></div><div class="tk-chat"></div></div>
      <div class="tw-r"><div class="ux-h"><img src="assets/brand/sf_logo.png" alt=""><b>What&rsquo;s happening underneath</b><span class="ux-st">idle</span></div>
        <div class="ux-flow"><svg class="ux-svg"></svg>${COLS.map((c, i) => `<div class="ux-col c${i}"><span class="ux-ch">${c}</span></div>`).join('')}</div>
        <div class="ux-log" aria-live="polite"></div><div class="ux-stats"></div></div></div>
      <p class="source mt16">Illustrative recreation using data from a Salesforce demo org; assistant interfaces are simulated. Availability: ChatGPTforce available now, Copilotforce public preview, Slackforce generally available, partner plugins in beta.</p>`;
    let run = 0;
    const select = id => { root.querySelectorAll('[data-a]').forEach(b => b.classList.toggle('on', b.dataset.a === id)); load(id, tabs.find(t => t.id === id)); };
    root.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => select(b.dataset.a)));
    window.addEventListener('resize', () => drawEdges());

    function load(id, tab) {
      const S = SC[id], my = ++run;
      const chat = root.querySelector('.tk-chat'); chat.className = 'tk-chat sv-' + S.surface;
      const head = S.surface === 'partner' ? `<img src="assets/logos/partner_color.svg" alt="" class="tk-plogo"><div><b>${tab.name || 'AI assistant'}</b><small>${S.sub} &middot; <span class="badge ${tab.status}">${tab.statusLabel}</span></small></div>`
        : `<span class="tk-av"></span><div><b>${S.head}</b><small>${S.sub} &middot; <span class="badge ${tab.status}">${tab.statusLabel}</span></small></div>`;
      chat.innerHTML = `${S.surface === 'slack' ? '<div class="sl-side"><i></i><i></i><i></i><i></i></div>' : ''}<div class="tk-main"><div class="tk-head">${head}<span class="tk-conn">${TICK} Connected to Salesforce</span></div>
        <div class="tk-body"><div class="tk-msg ai">${S.surface === 'slack' ? 'Slackbot is here. Ask about any account; I use Salesforce data you have access to.' : 'Hi Eric. I\'m connected to Salesforce and grounded in your data. I only see what you can see.'}</div></div>
        <div class="tk-chips"><button type="button" class="tk-go">&#9654; ${S.prompt}</button></div></div>`;
      // flow nodes
      const flow = root.querySelector('.ux-flow');
      flow.querySelectorAll('.ux-node').forEach(n => n.remove());
      const N = S.nodes, place = (col, key, t, sub) => { const d = document.createElement('div'); d.className = 'ux-node'; d.dataset.k = key; d.innerHTML = `<b>${t}</b><small>${sub}</small>`; flow.querySelector('.c' + col).appendChild(d); };
      place(0, 's', ...N.s); place(1, 'p', ...N.p); place(2, 'id', ...N.id); N.sys.forEach(x => place(3, x[0], x[1], x[2])); place(4, 'tr', ...N.tr); place(5, 'out', ...N.out);
      root._edges = [['s', 'p'], ['p', 'id'], ...N.sys.map(x => ['id', x[0]]), ...N.sys.map(x => [x[0], 'tr']), ['tr', 'out']];
      root.querySelector('.ux-log').innerHTML = '<div class="ux-ln dim">&gt; waiting for a request&hellip;</div>';
      root.querySelector('.ux-stats').innerHTML = S.stats.map(s => `<div><small>${s[0]}</small><b data-to="${s[1]}">0</b></div>`).join('');
      root.querySelector('.ux-st').textContent = 'idle';
      requestAnimationFrame(drawEdges);
      chat.querySelector('.tk-go').onclick = e => { e.currentTarget.disabled = true; play(S, my); };
    }
    function drawEdges() {
      const flow = root.querySelector('.ux-flow'), svg = root.querySelector('.ux-svg'); if (!flow || !root._edges) return;
      const fb = flow.getBoundingClientRect(); svg.setAttribute('viewBox', `0 0 ${fb.width} ${fb.height}`);
      svg.innerHTML = root._edges.map(([a, b]) => { const A = flow.querySelector(`[data-k="${a}"]`), B = flow.querySelector(`[data-k="${b}"]`); if (!A || !B) return '';
        const ra = A.getBoundingClientRect(), rb = B.getBoundingClientRect(); const x1 = ra.right - fb.left, y1 = ra.top + ra.height / 2 - fb.top, x2 = rb.left - fb.left, y2 = rb.top + rb.height / 2 - fb.top, mx = (x1 + x2) / 2;
        const on = A.classList.contains('lit') && B.classList.contains('lit');
        return `<path d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}" class="${on ? 'on' : ''}"/>`; }).join('');
    }
    function log(line) { const L = root.querySelector('.ux-log'); const d = document.createElement('div'); d.className = 'ux-ln'; const n = L.querySelectorAll('.ux-ln:not(.dim)').length + 1; d.innerHTML = `<span>${String(n).padStart(2, '0')}</span> ${line}`; L.querySelector('.dim') && L.querySelector('.dim').remove(); L.appendChild(d); L.scrollTop = L.scrollHeight; }
    function play(S, my) {
      const chat = root.querySelector('.tk-chat'), body = chat.querySelector('.tk-body');
      const add = (cls, html) => { const d = document.createElement('div'); d.className = 'tk-msg ' + cls; d.innerHTML = html; body.appendChild(d); body.scrollTop = body.scrollHeight; return d; };
      root.querySelector('.ux-st').textContent = 'running';
      let i = 0, working = null;
      const next = () => {
        if (my !== run) return;
        if (i >= S.steps.length) return;
        const st = S.steps[i++];
        st.lit.forEach(k => { const n = root.querySelector(`.ux-node[data-k="${k}"]`); n && n.classList.add('lit', 'pulse'); setTimeout(() => n && n.classList.remove('pulse'), 900); });
        drawEdges();
        (st.log || []).forEach((l, j) => setTimeout(() => my === run && log(l), j * 350));
        if (st.me) { add('me', S.prompt); working = add('src', `<span class="tk-spin"></span> Working in Salesforce&hellip;`); }
        if (st.ai) {
          working && working.remove(); add('ai', st.ai); const a = add('art-wrap', art[st.art]());
          root.querySelector('.ux-st').textContent = 'complete';
          root.querySelectorAll('.ux-stats b').forEach(b => { const to = +b.dataset.to, t0 = performance.now(); const f = t => { const p = Math.min(1, (t - t0) / 900); b.textContent = Math.round(to * p); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); });
          const finish = () => { add('ai ok', `${TICK} ${st.saved}`); log(st.savedLog); const n = root.querySelector('.ux-node[data-k="sc"]'); n && n.classList.add('pulse'); root.querySelector('.ux-st').textContent = 'saved'; };
          if (st.confirm) { const c = add('card', `<b>Update Salesforce?</b><div>${st.confirm}</div><div class="row" style="margin-top:8px"><button class="btn btn-primary btn-sm" type="button">Confirm</button><button class="btn btn-outline btn-sm" type="button">Not now</button></div>`);
            c.querySelector('.btn-primary').onclick = () => { c.querySelectorAll('button').forEach(x => x.disabled = true); log('user &middot; confirmed write-back'); finish(); }; }
          if (st.waitBtn) { const b = a.querySelector('[data-confirm]'); b.onclick = () => { b.disabled = true; log('user &middot; clicked action in Surface'); finish(); }; }
          const rp = document.createElement('button'); rp.className = 'tk-replay'; rp.type = 'button'; rp.innerHTML = '&#8635; Replay'; rp.onclick = () => select(root.querySelector('[data-a].on').dataset.a); chat.querySelector('.tk-chips').innerHTML = ''; chat.querySelector('.tk-chips').appendChild(rp);
          return;
        }
        setTimeout(next, 1300);
      };
      next();
    }
    select(tabs[0].id);
  }
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-talk]').forEach(mount));
})();
