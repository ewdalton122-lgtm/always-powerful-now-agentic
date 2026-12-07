/* AIforce v3: "Your view" (authentic assistant UI, typed prompts) + "What's happening underneath" (live pipeline).
   Illustrative recreation; assistant interfaces are simulated. Tab names/status can be overridden in data/assistants.json. */
(function () {
  const STOP = Symbol('stop');
  const I = {
    chat: '<path d="M4 5h16v11H8l-4 4z"/>', plug: '<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14.5 8.5l2 2"/>',
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>', spark: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',
    tick: '<path d="M5 12.5l4.2 4.2L19 7"/>', plus: '<path d="M12 5v14M5 12h14"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', down: '<path d="M6 9l6 6 6-6"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    side: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/>', grid: '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    thumb: '<path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2 2v4h6a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7"/>', redo: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
    share: '<path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>', home: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>', dots: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
    send: '<path d="M4 12l16-8-6 16-2.5-6.5z"/>', at: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>', aa: '<path d="M3 18l4-11 4 11M4.5 14h5M14 18l3-8 3 8M15 15.5h4"/>',
    clip: '<path d="M20 11l-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7"/>', sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>', folder: '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', msgs: '<path d="M4 5h12v9H8l-4 3z"/><path d="M8 17h8l4 3V9h-4"/>',
    bold: '<path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/>', ital: '<path d="M10 5h8M6 19h8M14 5l-4 14"/>', link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>', bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  };
  const ic = (n, s = 18, sw = 1.9) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  const CP_LOGO = (s = 26) => `<svg class="cp-logo" viewBox="0 0 48 48" width="${s}" height="${s}" aria-hidden="true"><defs><linearGradient id="cpg${s}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1683F5"/><stop offset=".5" stop-color="#21C2D6"/><stop offset="1" stop-color="#D2E43A"/></linearGradient></defs><path fill="url(#cpg${s})" fill-rule="evenodd" d="M17 5h20a6.5 6.5 0 0 1 6.1 8.8l-8.6 22.6A9.5 9.5 0 0 1 25.6 43H11a6.5 6.5 0 0 1-6.1-8.8l8.2-21.9A11 11 0 0 1 17 5zM21.5 16H31a2 2 0 0 1 1.9 2.7l-4 10.7A4 4 0 0 1 25.2 32H17a2 2 0 0 1-1.9-2.7l3.7-10.4A4 4 0 0 1 21.5 16z"/></svg>`;
  const SFL = '<img src="assets/brand/sf_logo.png" alt="" class="sfl">';
  const md = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

  /* ---------- pipeline stages + systems ---------- */
  const STAGES = [
    ['surface', 'Your surface', 'chat', 'Where you ask, in plain English. Nothing new to learn.'],
    ['connector', 'Connector', 'plug', 'Links the assistant to Salesforce and picks the right tools.'],
    ['identity', 'Identity and permissions', 'key', 'Signs in as you. Sharing rules and field-level security apply.'],
    ['systems', 'Your systems', 'db', 'Reads only the records this request needs.'],
    ['trust', 'Einstein Trust Layer', 'shield', 'Grounds the answer and masks sensitive data. The model keeps nothing.'],
    ['output', 'Result', 'spark', 'Delivered back into your conversation.'],
  ];
  const SYS = { sc: ['Sales Cloud', 'salesforce'], svc: ['Service Cloud', 'salesforce'], d3: ['Data 360', 'salesforce'], tn: ['Tableau Next', 'tableau'], mu: ['MuleSoft', 'mulesoft'], g: ['Microsoft Graph', 'microsoft'] };

  /* ---------- artifacts ---------- */
  const bars = (d, max) => `<div class="ka-bars">${d.map((r, i) => `<div class="ka-bar" style="--w:${(r[1] / max * 100).toFixed(1)}%;--d:${(i * 0.12).toFixed(2)}s"><span>${r[0]}</span><i></i><b>$${r[1].toFixed(2)}M</b></div>`).join('')}</div>`;
  const spark = (h, cls = '') => `<div class="ka-spark ${cls}">${h.map((v, i) => `<i style="--h:${v}%;--d:${(i * 0.06).toFixed(2)}s"></i>`).join('')}</div>`;
  const ART = {
    chart: () => `<div class="ka"><div class="ka-h"><span class="ka-k">Past-due pipeline</span><b>Deals needing attention this week</b><small>Ranked by amount · USD millions</small></div>
      ${bars([['Marlow Springs', 2.38], ['Harbor Point', 2.17], ['Oconee Valley', 1.71], ['Lakeside', 1.11], ['Etowah Valley', 0.95]], 2.5)}
      <p class="ka-note">Suggested: call Marlow Springs today to confirm the council agenda date.</p></div>`,
    email: () => `<div class="ka ka-mail"><div class="ka-mh"><span>To</span><b>Dana Whitfield · City of Brookhaven Water Utility</b></div><div class="ka-mh"><span>Subject</span><b>Revised pricing for the Hilltop renewal</b></div>
      <div class="ka-mb"><p>Hi Dana,</p><p>Thanks for your time on Tuesday. As promised, here’s the revised pricing for the Hilltop Program renewal: <b>$186,000 for 12 months</b>, now including priority emergency response for Airport Road.</p><p>Both Airport Road cases are resolved, and Tom Becker will walk your team through the fix on Thursday. Could we confirm the December 22 decision date?</p><p>Best,<br>Eric</p></div>
      <div class="ka-src">Grounded on: Opportunity · 2 Cases · Dana’s email of Dec 2</div></div>`,
    compare: () => { const d = [['Prospecting', 1.2, 1.6], ['Qualify', 2.1, 2.4], ['Proposal', 3.0, 3.9], ['Negotiate', 1.8, 2.6]];
      return `<div class="ka"><div class="ka-h"><span class="ka-k">Q4 vs Q3</span><b>Open pipeline by stage</b><small>USD millions</small></div>
      <div class="ka-kpis k3"><div><b>$10.5M</b><span>Q4 open pipeline</span></div><div><b class="up">+30%</b><span>vs Q3 ($8.1M)</span></div><div><b>Proposal</b><span>Biggest jump (+$0.9M)</span></div></div>
      <div class="ka-cols">${d.map((r, i) => `<div class="ka-col"><div class="ka-cb"><i class="q3" style="--h:${r[1] / 4 * 100}%;--d:${i * .1}s"></i><i class="q4" style="--h:${r[2] / 4 * 100}%;--d:${i * .1 + .05}s"><em>${r[2].toFixed(1)}</em></i></div><span>${r[0]}</span></div>`).join('')}</div>
      <div class="ka-leg"><span><i class="q3"></i>Q3</span><span><i class="q4"></i>Q4</span></div></div>`; },
    brief: () => `<div class="ka"><div class="ka-h"><span class="ka-k">Meeting brief · 2:00 PM</span><b>City of Brookhaven Water Utility</b><small>With Dana Whitfield, Marcus Lee · from your calendar and Salesforce</small></div>
      <div class="ka-kpis"><div><b>$186K</b><span>Renewal in play</span></div><div><b>2</b><span>Critical cases</span></div><div><b>9/10</b><span>Last survey</span></div><div><b>Dec 2</b><span>Last email</span></div></div>
      <ol class="ka-pts"><li><b>Lead with the fix</b> on both Airport Road cases.</li><li><b>Bring revised pricing</b>; Dana asked for it on Dec 2.</li><li><b>Confirm FY27 budget timing</b> with Elena.</li></ol></div>`,
    thread: () => `<div class="ka"><div class="ka-h"><span class="ka-k">Thread summary · 6 emails · Nov 18 to Dec 2</span><b>Hilltop renewal with Dana Whitfield</b></div>
      <ul class="ka-ul"><li>Dana is <b>ready to renew</b> but needs revised pricing for council.</li><li>She wants <b>Airport Road</b> covered by priority emergency response.</li><li>Council agenda closes <b>Friday, Dec 6</b>.</li></ul>
      <div class="ka-diff"><span class="ka-k">Proposed Salesforce update · Opportunity: Hilltop Program Renewal</span>
      <div class="ka-dr"><span>Next step</span><s>Send proposal</s><b>Send revised pricing by Fri Dec 6; confirm council date</b></div></div></div>`,
    slide: () => `<div class="ka ka-slide"><div class="ka-ppt"><span class="ka-pptic">P</span><b>Pipeline review.pptx</b><small>Slide 1 of 1 · Saved to OneDrive</small></div>
      <div class="ka-sl"><div class="ka-slt"><b>Pipeline review</b><small>Week of Dec 7 · Eric Dalton</small></div>
      <div class="ka-slg"><div class="ka-mini">${[1.6, 2.4, 3.9, 2.6].map((v, i) => `<i style="--h:${v / 4 * 100}%;--d:${i * .1}s"></i>`).join('')}</div>
      <ul><li><b>$10.5M</b> open, up 30% on Q3</li><li><b>5 deals</b> past close date: $8.3M</li><li>Focus: Marlow Springs, Harbor Point</li></ul></div>
      <div class="ka-slf">Source: Salesforce · Sales Cloud</div></div></div>`,
    surface: () => `<div class="ka ka-sk"><div class="ka-skh"><img src="assets/logos/slack_color.svg" alt=""><b>Brookhaven · account health</b><span class="ka-live">Live</span></div>
      <div class="ka-kpis k3"><div><b>$186K</b><span>Open pipeline</span></div><div><b>4</b><span>Open cases · 2 critical</span></div><div><b>Healthy</b><span>Engagement trend</span></div></div>
      ${spark([40, 55, 48, 70, 62, 80, 76, 88])}
      <div class="ka-acts"><button class="sk-btn pri" type="button" data-wb>Assign critical cases to Tom</button><button class="sk-btn" type="button">Open in Salesforce</button></div></div>`,
    digest: () => `<div class="ka ka-sk"><div class="ka-skh"><img src="assets/logos/slack_color.svg" alt=""><b>Your pipeline since Monday</b></div>
      <div class="ka-chg"><div><i class="u">${ic('up', 14, 2.4)}</i><span><b>Harbor Point Expansion</b> moved to Negotiation</span><em>$2.17M</em></div>
      <div><i class="n">${ic('plus', 14, 2.4)}</i><span><b>Etowah Valley Phase 2</b> created</span><em>$950K</em></div>
      <div><i class="d">${ic('down', 14, 2.4)}</i><span><b>Lakeside Meter Upgrade</b> close date pushed to Jan 15</span><em>$1.11M</em></div>
      <div><i class="r">!</i><span><b>Marlow Springs</b> no activity for 6 weeks</span><em>$2.38M</em></div></div>
      <div class="ka-met"><div><small>Pipeline coverage · Tableau Next</small><b>3.1x</b></div>${spark([50, 52, 58, 61, 66, 72], 'sm')}</div></div>`,
    canvas: () => `<div class="ka ka-canvas"><div class="ka-cvh">${ic('doc', 15)} Canvas</div><h4>Oconee Valley · Account plan</h4>
      <div class="ka-cvs"><b>Goal</b><p>Close the <b>$1.71M</b> distribution upgrade this quarter and expand into meter services.</p></div>
      <div class="ka-cvs"><b>Stakeholders</b><table><tr><td>Priya Raman</td><td>Utility Director</td><td><span class="ka-pill g">Champion</span></td></tr><tr><td>Owen Hart</td><td>Finance</td><td><span class="ka-pill a">Needs ROI</span></td></tr><tr><td>Lena Ortiz</td><td>Operations</td><td><span class="ka-pill">New contact</span></td></tr></table></div>
      <div class="ka-cvs"><b>Next steps</b><ul class="ka-check"><li>Send ROI model to Owen</li><li>Site walk with Lena</li><li>Exec sponsor call before Dec 19</li></ul></div></div>`,
    onepager: () => `<div class="ka ka-doc"><div class="ka-dt"><span class="ka-dl"></span><small>Prepared for City of Brookhaven Water Utility</small></div>
      <h4>Hilltop Program Renewal</h4><p class="ka-ds">Proposal summary · December 2026</p>
      <div class="ka-dg"><div><small>Investment</small><b>$186,000</b></div><div><small>Term</small><b>12 months</b></div><div><small>Decision</small><b>Dec 22</b></div></div>
      <div class="ka-d2"><div><b>What you get</b><p>Maintenance coverage for Hilltop and Airport Road, priority emergency response and quarterly condition reports.</p></div>
        <div><small>Service events, last 6 quarters</small>${spark([30, 45, 38, 60, 52, 72], 'sm')}</div></div>
      <div class="ka-flag"><b>Billing check (via MuleSoft):</b> 2 open invoices · $42,150 past due. Recommend resolving before signature.</div></div>`,
    deck: () => `<div class="ka ka-deck"><div class="ka-h"><span class="ka-k">Presentation · 4 slides</span><b>Brookhaven quarterly business review</b></div>
      <div class="ka-dk"><div class="s1"><small>Q4 2026</small><b>Quarterly business review</b><em>City of Brookhaven Water Utility</em></div>
      <div><small>What we delivered</small><b>14 service events</b><em>98% on time · 9/10 survey</em></div>
      <div><small>Spotlight</small><b>Airport Road resolved in 3 days</b><em>From your visit on Nov 21</em></div>
      <div><small>Looking ahead</small><b>Hilltop renewal</b><em>$186K · decision Dec 22</em></div></div>
      <p class="ka-src">Built from 5 visit notes, 14 service events and the open opportunity.</p></div>`,
    dash: () => `<div class="ka ka-dash" data-dash><div class="ka-h ka-hr"><div><span class="ka-k">Interactive dashboard</span><b>Brookhaven service cases</b></div><div class="ka-tog"><button type="button" class="on" data-r="6">6 mo</button><button type="button" data-r="12">12 mo</button></div></div>
      <div class="ka-kpis k3"><div><b>4</b><span>Open cases</span></div><div><b data-avg>2.6 days</b><span>Avg time to resolve</span></div><div><b>9/10</b><span>Latest survey</span></div></div>
      <svg class="ka-line" viewBox="0 0 300 90" preserveAspectRatio="none"><path class="ar"/><path class="ln"/></svg><div class="ka-lx" data-lx></div>
      <div class="ka-cat"><span>Leaks <i style="--w:100%"></i>6</span><span>Meters <i style="--w:66%"></i>4</span><span>Billing <i style="--w:50%"></i>3</span><span>Other <i style="--w:33%"></i>2</span></div></div>`,
    tpipe: () => `<div class="ka ka-tc"><div class="ka-tch"><img src="assets/brand/sf_logo.png" alt=""><b>Renewals closing this month</b><span class="ka-live">4 open</span></div>
      <table class="ka-tt"><tr><th>Account</th><th>Renewal</th><th>Close</th><th>Health</th></tr>
      <tr><td>Brookhaven</td><td>Hilltop Program</td><td>Dec 22</td><td><b>At risk</b>: 2 critical cases</td></tr>
      <tr><td>Marlow Springs</td><td>Meter upgrade</td><td>Dec 18</td><td>Past close date</td></tr>
      <tr><td>Harbor Point</td><td>Service expansion</td><td>Dec 30</td><td>On track</td></tr>
      <tr><td>Oconee Valley</td><td>Maintenance plan</td><td>Dec 31</td><td>On track</td></tr></table>
      <p class="ka-note">Suggested: close out the Airport Road cases before Brookhaven&rsquo;s council meets.</p></div>`,
    tupd: () => `<div class="ka ka-tc"><div class="ka-tch"><img src="assets/brand/sf_logo.png" alt=""><b>Hilltop Program renewal · $186K</b><span class="ka-live">Update ready</span></div>
      <div class="ka-mv"><div><small>Next step now</small><b>Send proposal</b><em>Set Nov 18</em></div><span>→</span><div><small>Proposed</small><b>Send revised pricing by Fri Dec 11</b><em>Confirm the council date</em></div></div>
      <div class="ka-acts"><button class="tm-btn pri" type="button" data-wb>Update next step</button><button class="tm-btn" type="button">Draft the email to Dana</button></div></div>`,
    tcase: () => `<div class="ka ka-tc"><div class="ka-tch"><img src="assets/brand/sf_logo.png" alt=""><b>Critical cases on key accounts</b><span class="ka-live">Today</span></div>
      <table class="ka-tt"><tr><th>Account</th><th>Case</th><th>Open</th><th>Owner</th></tr>
      <tr><td>Brookhaven</td><td>Airport Road main break follow-up</td><td>2 days</td><td>Field team</td></tr>
      <tr><td>Brookhaven</td><td>Airport Road billing adjustment</td><td>1 day</td><td><b>Unassigned</b></td></tr></table>
      <p class="ka-note">Both tie to the Hilltop renewal. Assign the billing case today.</p></div>`,
  };
  const DASH = { 6: { v: [5, 7, 4, 6, 3, 4], l: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], avg: '2.6 days' }, 12: { v: [9, 8, 9, 7, 8, 6, 5, 7, 4, 6, 3, 4], l: ['Jan', '', 'Mar', '', 'May', '', 'Jul', '', 'Sep', '', 'Nov', ''], avg: '3.4 days' } };
  function dash(el) {
    const draw = r => { const d = DASH[r], mx = 10, n = d.v.length; const pts = d.v.map((v, i) => [i / (n - 1) * 300, 88 - v / mx * 80]);
      const p = pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ');
      el.querySelector('.ln').setAttribute('d', p); el.querySelector('.ar').setAttribute('d', p + ' L300,90 L0,90 Z');
      el.querySelector('[data-lx]').innerHTML = d.l.map(x => `<span>${x}</span>`).join(''); el.querySelector('[data-avg]').textContent = d.avg;
      el.querySelectorAll('.ka-tog button').forEach(b => b.classList.toggle('on', b.dataset.r == r)); };
    el.querySelectorAll('.ka-tog button').forEach(b => b.onclick = () => draw(b.dataset.r)); draw(6);
  }

  /* ---------- scenarios: 3 prompts per assistant ---------- */
  const WB = (ask, btn, target, log, saved, sysEx) => ({ ask, btn, target, log, saved, ex: ['You confirmed. Nothing is written without your say-so.', 'Re-checks your edit access, then records the action in the audit trail.', sysEx] });
  const A = {
    chatgpt: { surf: 'ChatGPT', conn: 'ChatGPTforce', connEx: '<b>ChatGPTforce</b>, the Salesforce app in ChatGPT, picks the right Salesforce tools over MCP.', connLog: 'mcp · Salesforce app (ChatGPTforce) · tools: query, get, create',
      prompts: [
        { chip: 'Which deals need attention this week? Chart it.', out: 'Chart', surfEx: 'You asked ChatGPT. It recognizes this needs your Salesforce pipeline.',
          sys: { sc: ['Reads 11 open opportunities past their close date and 8 open tasks.', 'Searching opportunities', ['salesforce.query · Opportunity WHERE IsClosed = false AND CloseDate < TODAY → 11 rows', 'salesforce.query · Task WHERE Status != Completed → 8 rows']], d3: ['Adds engagement signals: who has gone quiet, and for how long.', 'Checking engagement', ['data360.query · engagement signals → 5 profiles']] },
          rec: 24, chk: 19, outEx: 'Draws a ranked chart right in the chat, with sources.', ai: 'Five deals are past their close date. **Marlow Springs** is the biggest at $2.38M and has been quiet for six weeks.', art: 'chart', at: 'Past-due deals' },
        { chip: 'Draft a follow-up to Dana Whitfield with the revised pricing.', out: 'Email draft', surfEx: 'You asked for an email. ChatGPT needs the deal, the cases and Dana’s last message.',
          sys: { sc: ['Reads the Hilltop opportunity, both Airport Road cases and Dana’s contact record.', 'Reading the opportunity', ['salesforce.get · Opportunity: Hilltop Program Renewal · $186K', 'salesforce.query · Case WHERE Account = Brookhaven AND Status = Closed → 2', 'salesforce.get · Contact: Dana Whitfield']] },
          rec: 6, chk: 9, outEx: 'Writes the draft in your voice, citing what it used.', ai: 'Here’s a draft. I referenced the new price and the Airport Road fix, and asked her to confirm the December 22 date.', art: 'email', at: 'Email draft',
          wb: WB('Log this email as an activity on Dana Whitfield’s contact?', 'Log activity', 'sc', 'salesforce.create · Task (Email) on Contact: Dana Whitfield · confirmed by user', 'Logged to Salesforce: email activity on Dana Whitfield.', '<b>Sales Cloud:</b> creates the email activity on Dana’s contact record.') },
        { chip: 'Compare my Q4 pipeline by stage with Q3.', out: 'Chart', surfEx: 'You asked for a comparison. ChatGPT needs two quarters of pipeline.',
          sys: { sc: ['Totals open pipeline by stage for Q3 and Q4: 42 opportunities you can see.', 'Totaling pipeline by stage', ['salesforce.aggregate · SUM(Amount) BY StageName, FISCAL_QUARTER → 8 groups', 'scope · 42 opportunities visible to eric.dalton']], d3: ['Adds the Q3 snapshot so the comparison is apples to apples.', 'Loading the Q3 snapshot', ['data360.query · pipeline_snapshot quarter = Q3 → 4 rows']] },
          rec: 46, chk: 22, outEx: 'Builds a grouped chart with the headline numbers.', ai: 'Your Q4 pipeline is **$10.5M, up 30%** on Q3. Proposal grew the most.', art: 'compare', at: 'Pipeline by stage' },
      ] },
    copilot: { surf: 'Microsoft 365 Copilot', conn: 'Copilotforce', connEx: '<b>Copilotforce</b>, the Salesforce agent in Copilot, works alongside Microsoft Graph.', connLog: 'agent · @Salesforce (Copilotforce) invoked from Copilot',
      prompts: [
        { chip: 'Prep me for my 2pm with City of Brookhaven.', out: 'Meeting brief', surfEx: 'You asked Copilot in Outlook. It needs your calendar, your email and Salesforce.',
          sys: { g: ['Finds the 2:00 PM meeting, its attendees and Dana’s latest email.', 'Searching your calendar and email', ['graph.calendar · 2:00 PM City of Brookhaven · 3 attendees', 'graph.mail · latest thread with Dana Whitfield · Dec 2']], sc: ['Pulls the account, 3 opportunities and 2 critical cases.', 'Getting Salesforce data', ['salesforce.get · Account: City of Brookhaven Water Utility', 'salesforce.query · Opportunity (3) · Case WHERE Priority = Critical (2)']] },
          rec: 11, chk: 12, outEx: 'Writes the brief; you can insert it straight into Word.', ai: 'Here’s your brief, combining your calendar, Dana’s latest email and Salesforce.', art: 'brief', at: 'Meeting brief', refs: ['Outlook: 2:00 PM meeting', 'Outlook: Dana Whitfield, Dec 2', 'Salesforce: Account', 'Salesforce: 2 Cases'],
          wb: WB('Log this prep as a note on the Brookhaven account?', 'Log note', 'sc', 'salesforce.create · Note on Account: City of Brookhaven · confirmed by user', 'Saved to Salesforce: note logged on the account.', '<b>Sales Cloud:</b> adds the note to the Brookhaven account.') },
        { chip: 'Summarize Dana’s email thread and update the next step.', out: 'Summary + update', surfEx: 'You asked Copilot to read a thread and change a record. It will propose first.',
          sys: { g: ['Reads the 6-email thread with Dana from Nov 18 to Dec 2.', 'Reading the email thread', ['graph.mail · conversation “Hilltop renewal” · 6 messages']], sc: ['Finds the matching opportunity and its current next step.', 'Matching the opportunity', ['salesforce.get · Opportunity: Hilltop Program Renewal · NextStep = “Send proposal”']] },
          rec: 7, chk: 10, outEx: 'Summarizes the thread and proposes the exact field change.', ai: 'Dana is ready to renew once she has revised pricing for council. I’ve drafted the next-step update for you to approve.', art: 'thread', at: 'Thread summary', refs: ['Outlook: 6 emails', 'Salesforce: Opportunity'],
          wb: WB('Update Next Step on the Hilltop Program Renewal opportunity?', 'Update', 'sc', 'salesforce.update · Opportunity.NextStep = “Send revised pricing by Fri Dec 6…” · confirmed by user', 'Updated in Salesforce: the opportunity’s next step.', '<b>Sales Cloud:</b> updates Next Step on the opportunity. The old value stays in field history.') },
        { chip: 'Build a pipeline review slide for Monday’s team meeting.', out: 'PowerPoint slide', surfEx: 'You asked for a slide. Copilot needs your pipeline numbers and a place to save it.',
          sys: { sc: ['Totals your open pipeline and finds the 5 deals past their close date.', 'Getting pipeline numbers', ['salesforce.aggregate · open pipeline by stage → $10.5M', 'salesforce.query · past-due opportunities → 5 · $8.3M']], g: ['Saves the slide to your OneDrive so you can open it in PowerPoint.', 'Saving to OneDrive', ['graph.drive · PUT /me/drive/Pipeline review.pptx']] },
          rec: 47, chk: 15, outEx: 'Creates a real PowerPoint slide in your OneDrive.', ai: 'Your slide is ready in OneDrive. I kept it to one chart and three talking points.', art: 'slide', at: 'Pipeline review.pptx', refs: ['Salesforce: 47 opportunities', 'OneDrive: Pipeline review.pptx'] },
      ] },
    teams: { surf: 'Microsoft Teams', conn: 'Sales Cloud in Teams', connEx: 'The <b>Salesforce app in Teams</b> brings records, alerts and updates into your channels and chats.', connLog: 'teams · Salesforce app (Sales Cloud in Teams) · adaptive card',
      prompts: [
        { chip: '@Salesforce which renewals close this month, and which are at risk?', out: 'Adaptive card', surfEx: 'You asked the Salesforce app in your team’s channel.',
          sys: { sc: ['Reads renewals closing this month.', 'Reading renewals', ['salesforce.query · Opportunity WHERE Type = Renewal AND CloseDate = THIS_MONTH → 4']], svc: ['Checks open critical cases on those accounts.', 'Checking cases', ['salesforce.query · Case WHERE Priority = Critical AND Account IN (4) → 2']] },
          rec: 6, chk: 9, outEx: 'Posts a card the whole team can see.', ai: 'Four renewals close this month. <b>Brookhaven</b> is at risk: two critical cases are still open.', art: 'tpipe' },
        { chip: '@Salesforce Dana asked for revised pricing. Update the next step on the Hilltop renewal.', out: 'Adaptive card', surfEx: 'You asked in the team’s channel to change a record. It proposes first.',
          sys: { sc: ['Finds the Hilltop renewal and its current next step.', 'Finding the renewal', ['salesforce.get · Opportunity: Hilltop Program Renewal · $186K · NextStep = “Send proposal”']] },
          rec: 3, chk: 8, outEx: 'Posts the proposed change in a card, for you to confirm.', ai: 'Here’s the proposed update. Confirm it in the card.', art: 'tupd', inArt: true,
          wb: WB('', '', 'sc', 'salesforce.update · Opportunity.NextStep = “Send revised pricing by Fri Dec 11” · confirmed by user', 'Updated in Salesforce: the renewal’s next step is set, and the team can see it.', '<b>Sales Cloud:</b> updates the next step on the renewal.') },
        { chip: '@Salesforce any critical cases on our key accounts today?', out: 'Adaptive card', surfEx: 'You asked in a chat with the Salesforce app.',
          sys: { svc: ['Reads open critical cases on accounts the team owns.', 'Reading cases', ['salesforce.query · Case WHERE Priority = Critical AND Account.Owner IN (team) → 2']] },
          rec: 2, chk: 7, outEx: 'Posts a card with each case and owner.', ai: 'Two critical cases, both at <b>Brookhaven</b>. The billing case has no owner yet.', art: 'tcase' },
      ] },
    slack: { surf: 'Slackbot', conn: 'Slack MCP client', connEx: '<b>Slack’s built-in MCP client</b> calls Salesforce tools directly. There’s no extra app to install.', connLog: 'mention · @Slackbot → Salesforce tools via MCP',
      prompts: [
        { chip: '@Slackbot where do we stand with Brookhaven, and what’s at risk?', out: 'Live Surface', surfEx: 'You mentioned @Slackbot in the account channel.',
          sys: { d3: ['Reads the unified client profile: 4 contacts, 4 cases, 3 opportunities.', 'Reading the client profile', ['data360.profile · City of Brookhaven · 4 contacts · 4 cases · 3 opportunities']], tn: ['Pulls the engagement trend metric for the last 90 days.', 'Checking engagement trend', ['tableau_next.metric · engagement_trend · last 90 days']], sc: ['Finds the 2 critical cases that still have no owner.', 'Finding critical cases', ['salesforce.query · Case WHERE Priority = Critical AND Owner = null → 2']] },
          rec: 31, chk: 14, outEx: 'Posts a live Surface card that refreshes in the channel.', ai: 'Brookhaven is healthy overall, but **two critical cases need an owner**. Here’s a live view:', art: 'surface', inArt: true,
          wb: WB('', '', 'sc', 'salesforce.update · 2 Cases → Owner: Tom Becker · confirmed by user', 'Done. Both critical cases are now assigned to Tom Becker.', '<b>Sales Cloud:</b> assigns both cases to Tom Becker and notifies him.') },
        { chip: '@Slackbot what changed in my pipeline since Monday?', out: 'Digest', surfEx: 'You asked Slackbot for a catch-up, in a DM.',
          sys: { sc: ['Compares your opportunities with Monday: stage, amount and close-date changes.', 'Comparing with Monday', ['salesforce.query · OpportunityFieldHistory WHERE CreatedDate >= MONDAY → 9 changes']], tn: ['Adds your pipeline coverage metric from Tableau Next.', 'Getting pipeline coverage', ['tableau_next.metric · pipeline_coverage · 3.1x']] },
          rec: 18, chk: 11, outEx: 'Posts a digest you can scan in ten seconds.', ai: 'Four things changed since Monday. One needs you: **Marlow Springs** has gone quiet.', art: 'digest' },
        { chip: '@Slackbot create an account plan canvas for Oconee Valley.', out: 'Canvas', surfEx: 'You asked Slackbot for a canvas the whole team can edit.',
          sys: { d3: ['Reads the Oconee Valley profile and every contact your team has met.', 'Reading the client profile', ['data360.profile · Oconee Valley · 3 contacts · 12 interactions']], sc: ['Pulls the open $1.71M opportunity and its activity history.', 'Reading the opportunity', ['salesforce.get · Opportunity: Distribution Upgrade · $1.71M · Proposal']] },
          rec: 16, chk: 12, outEx: 'Creates a shared canvas, pinned to the channel.', ai: 'Here’s a draft account plan. Want me to turn the next steps into Salesforce tasks?', art: 'canvas',
          wb: WB('Create 3 follow-up tasks in Salesforce from these next steps?', 'Create tasks', 'sc', 'salesforce.create · 3 Tasks on Opportunity: Distribution Upgrade · confirmed by user', 'Created 3 tasks in Salesforce, each linked to the opportunity.', '<b>Sales Cloud:</b> creates the 3 tasks with owners and due dates.') },
      ] },
    claude: { surf: 'Claude', conn: 'Salesforce in Claude', connEx: '<b>Salesforce in Claude</b> connects Claude to your Salesforce data and actions through the Salesforce MCP Server.', connLog: 'mcp · Salesforce MCP Server · tools: get, query, create, update',
      prompts: [
        { chip: 'Build a renewal one-pager for Hilltop, and check their billing.', title: 'Hilltop renewal one-pager', out: 'One-pager', surfEx: 'You asked for a client-ready document plus a billing check.',
          sys: { sc: ['Reads the Hilltop renewal opportunity and its 12-month quote.', 'Get opportunity', ['salesforce.get · Opportunity: Hilltop Program Renewal · $186K', 'salesforce.get · Quote · 12-month term']], d3: ['Reads 20 years of account history: 14 service events.', 'Get account timeline', ['data360.timeline · 20 years · 14 service events']], mu: ['Asks the billing system through MuleSoft: 2 open invoices, $42,150 past due.', 'Check billing', ['mulesoft.mcp · billing-api GET /invoices?account=brookhaven → 2 open · $42,150 past due']] },
          rec: 19, chk: 16, outEx: 'Designs a polished one-pager, with the billing flag called out.', ai: 'Here’s your one-pager. One flag: they have **$42,150 past due**, so I’d resolve that before signature.', art: 'onepager', at: 'Hilltop renewal one-pager',
          wb: WB('Attach the one-pager to the opportunity and log the activity?', 'Attach', 'sc', 'salesforce.create · File + Activity on Opportunity · confirmed by user', 'Saved to Salesforce: file attached, activity logged.', '<b>Sales Cloud:</b> attaches the file and logs the activity on the opportunity.') },
        { chip: 'Turn my last five visit notes into a QBR deck for Brookhaven.', title: 'Brookhaven QBR deck', out: 'Deck', surfEx: 'You asked for a deck built from your own visit notes.',
          sys: { sc: ['Reads your last 5 visit notes and the open renewal.', 'Get visit notes', ['salesforce.query · Event + Note WHERE Account = Brookhaven ORDER BY Date DESC LIMIT 5', 'salesforce.get · Opportunity: Hilltop Program Renewal']], d3: ['Adds service results: 14 events, 98% on time, latest survey 9/10.', 'Get service history', ['data360.query · service_events last 4 quarters → 14 · on_time 98%']] },
          rec: 21, chk: 13, outEx: 'Builds a four-slide deck in your client’s language.', ai: 'Here’s a four-slide QBR. I led with **Airport Road**, since that came up in three of your five visits.', art: 'deck', at: 'Brookhaven QBR deck' },
        { chip: 'Analyze Brookhaven’s service cases and build an interactive dashboard.', title: 'Brookhaven case dashboard', out: 'Dashboard', surfEx: 'You asked for analysis plus something you can click through.',
          sys: { svc: ['Reads 12 months of Brookhaven cases: 15 closed, 4 open.', 'Get cases', ['salesforce.query · Case WHERE Account = Brookhaven AND CreatedDate = LAST_N_MONTHS:12 → 19']], d3: ['Joins case data to the meter and asset records.', 'Join asset data', ['data360.query · cases join assets → 19 rows']], tn: ['Uses the governed time-to-resolve metric, so numbers match your dashboards.', 'Get governed metric', ['tableau_next.metric · avg_time_to_resolve · 2.6 days (6 mo)']] },
          rec: 38, chk: 17, outEx: 'Builds an interactive dashboard. Try the 6 mo / 12 mo toggle.', ai: 'Cases are trending down, and time to resolve has improved from **3.4 to 2.6 days**. Leaks are still the top category.', art: 'dash', at: 'Brookhaven case dashboard' },
      ] },
  };

  /* ---------- the four interfaces ---------- */
  const comp = (cls, ph, left, right, send) => `<div class="cv-comp ${cls}"><div class="cv-field"><span class="cv-ph">${ph}</span><span class="cv-input"></span><span class="cv-caret"></span></div><div class="cv-tools"><span class="cv-l">${left}</span><span class="cv-r">${right}<button type="button" class="cv-send" tabindex="-1" aria-hidden="true">${send}</button></span></div></div>`;
  const UI = {
    chatgpt: {
      shell: () => `<div class="ui ui-g"><aside class="g-rail"><img src="assets/logos/openai.svg" alt="" class="g-oai">${ic('side', 19)}${ic('pen', 19)}${ic('search', 19)}${ic('grid', 19)}<span class="g-me">ED</span></aside>
        <div class="ui-main"><header class="g-top"><b>ChatGPT ${ic('down', 16, 2.2)}</b><span class="g-app">${SFL} Salesforce</span><span class="g-sh">${ic('share', 16)} Share</span></header>
        <div class="cv-body"><div class="cv-empty g-empty"><h3>Where should we begin?</h3></div></div>
        <div class="cv-foot"><div class="cv-chips"></div>${comp('g-comp', 'Ask anything', ic('plus', 20), ic('mic', 19), '<span class="g-up">' + ic('up', 18, 2.4) + '</span><span class="g-wave"><i></i><i></i><i></i><i></i></span>')}
        <small class="cv-disc">ChatGPT can make mistakes. Check important info.</small></div></div></div>`,
      me: t => `<div class="cv-msg me"><div class="g-bub">${t}</div></div>`,
      ai: () => `<div class="cv-msg ai g-ai"><div class="cv-work"></div><div class="cv-txt"></div><div class="cv-art"></div><div class="cv-after"></div></div>`,
      after: () => `<div class="g-acts">${ic('copy', 16)}${ic('thumb', 16)}<span class="flipv">${ic('thumb', 16)}</span>${ic('redo', 16)}</div>`,
      wrap: (h, p) => `<div class="g-widget"><div class="g-wh">${SFL}<b>Salesforce</b><small>${p.at || ''}</small></div>${h}</div>`,
    },
    copilot: {
      shell: () => `<div class="ui ui-c"><aside class="c-rail">${CP_LOGO(28)}<span class="c-ri on">${ic('msgs', 19)}<small>Chat</small></span><span class="c-ri">${ic('search', 19)}<small>Search</small></span><span class="c-ri">${ic('grid', 19)}<small>Agents</small></span><span class="c-ri">${ic('book', 19)}<small>Notebooks</small></span><span class="c-me">ED</span></aside>
        <div class="ui-main"><header class="c-top"><b>Copilot</b><span class="c-seg"><i class="on">Work</i><i>Web</i></span><span class="c-ag">${SFL} Salesforce</span></header>
        <div class="cv-body"><div class="cv-empty c-empty">${CP_LOGO(44)}<h3>Hi Eric, what can I help with?</h3><p>Ask about your meetings, email and Salesforce data.</p></div></div>
        <div class="cv-foot"><div class="cv-chips"></div>${comp('c-comp', 'Message Copilot', '<span class="c-at">' + ic('at', 15) + ' Salesforce</span>' + ic('clip', 18) + ic('spark', 18), '', ic('send', 18, 2))}
        <small class="cv-disc">AI-generated content may be incorrect.</small></div></div></div>`,
      me: t => `<div class="cv-msg me"><div class="c-bub">${t}</div></div>`,
      ai: () => `<div class="cv-msg ai c-ai"><div class="c-ah">${CP_LOGO(18)}<b>Copilot</b><span>with Salesforce</span></div><div class="cv-work"></div><div class="cv-txt"></div><div class="cv-art"></div><div class="cv-after"></div></div>`,
      after: p => `<div class="c-refs"><small>${(p.refs || []).length} references</small>${(p.refs || []).map((r, i) => `<span><i>${i + 1}</i>${r}</span>`).join('')}</div><div class="c-acts">${ic('copy', 16)}${ic('thumb', 16)}<span class="flipv">${ic('thumb', 16)}</span><span class="c-word">${ic('doc', 15)} Edit in Word</span></div>`,
      wrap: h => `<div class="c-card">${h}</div>`,
    },
    teams: {
      shell: () => `<div class="ui ui-t"><aside class="t-rail">${['bell|Activity', 'msgs|Chat', 'grid|Teams', 'book|Calendar', 'plus|Apps'].map((x, i) => { const [ic2, l] = x.split('|'); return `<span class="t-ri ${i === 2 ? 'on' : ''}">${ic(ic2, 18)}<small>${l}</small></span>`; }).join('')}<span class="t-me">ED</span></aside>
        <div class="ui-main"><header class="t-top"><div class="t-ch"><span class="t-tm">KA</span><div><b>Key Accounts Team</b><small>Renewals and service</small></div></div><nav class="t-tabs"><span class="on">Posts</span><span>Files</span><span>${SFL} Salesforce</span></nav></header>
        <div class="cv-body"><div class="cv-msg t-m"><span class="t-av a1">PN</span><div><div class="t-nm"><b>Priya Nair</b><time>9:05 AM</time></div><div class="t-tx">Brookhaven&rsquo;s council meets next week. Let&rsquo;s make sure the renewal pricing is out before then.</div></div></div>
          <div class="cv-msg t-m"><span class="t-av a2">MW</span><div><div class="t-nm"><b>Marcus Webb</b><time>9:12 AM</time></div><div class="t-tx">I&rsquo;ll check on the Airport Road cases with the field team.</div></div></div></div>
        <div class="cv-foot"><div class="cv-chips"></div>${comp('t-comp', 'Start a post', ic('aa', 17) + ic('smile', 17) + ic('clip', 17) + ic('at', 17), '', ic('send', 16, 2))}<small class="cv-disc">Sales Cloud in Teams is in pilot.</small></div></div></div>`,
      me: t => `<div class="cv-msg t-m"><span class="t-av ed">ED</span><div><div class="t-nm"><b>Eric Dalton</b><time>2:14 PM</time></div><div class="t-tx">${t.replace('@Salesforce', '<span class="t-ment">@Salesforce</span>')}</div></div></div>`,
      ai: () => `<div class="cv-msg ai t-m"><span class="t-av sf">${SFL}</span><div class="t-c"><div class="t-nm"><b>Salesforce</b><span class="t-app">App</span><time>2:14 PM</time></div><div class="cv-work"></div><div class="cv-txt t-tx"></div><div class="cv-art"></div><div class="cv-after"></div></div></div>`,
      after: () => '', wrap: h => h,
    },
    slack: {
      shell: () => `<div class="ui ui-s"><aside class="s-rail"><span class="s-ws">B</span><span class="s-ri on">${ic('home', 19)}<small>Home</small></span><span class="s-ri">${ic('msgs', 19)}<small>DMs</small></span><span class="s-ri">${ic('bell', 19)}<small>Activity</small></span><span class="s-ri">${ic('dots', 19)}<small>More</small></span><span class="s-me">ED<i></i></span></aside>
        <div class="ui-main"><header class="s-top"><div class="s-ch"><b># brookhaven-account ${ic('down', 14, 2.4)}</b><span class="s-mem"><i>DW</i><i>ML</i><i>TB</i> 6</span></div><nav class="s-tabs"><span class="on">${ic('msgs', 14)} Messages</span><span>${ic('doc', 14)} Canvas</span><span>${ic('folder', 14)} Files</span><span>${ic('plus', 14)}</span></nav></header>
        <div class="cv-body"><div class="s-day"><span>Today</span></div>
          <div class="cv-msg s-m"><span class="s-av ml">ML</span><div><div class="s-nm"><b>Marcus Lee</b><time>9:12 AM</time></div><div class="s-tx">Brookhaven asked about the Airport Road repairs again this morning. Anyone have the latest?</div></div></div>
          <div class="cv-msg s-m"><span class="s-av tb">TB</span><div><div class="s-nm"><b>Tom Becker</b><time>9:20 AM</time></div><div class="s-tx">Crew is on site. I can own the follow-ups if someone points me at the cases.</div></div></div></div>
        <div class="cv-foot"><div class="cv-chips"></div>${comp('s-comp', 'Message #brookhaven-account', ic('plus', 17) + ic('aa', 17) + ic('smile', 17) + ic('at', 17), '', ic('send', 16, 2) + '<span class="s-sdd">' + ic('down', 12, 2.4) + '</span>')}
        <small class="cv-disc s-typ"></small></div></div></div>`,
      me: t => `<div class="cv-msg s-m"><span class="s-av ed">ED</span><div><div class="s-nm"><b>Eric Dalton</b><time>2:14 PM</time></div><div class="s-tx">${t.replace('@Slackbot', '<span class="s-ment">@Slackbot</span>')}</div></div></div>`,
      ai: () => `<div class="cv-msg ai s-m"><span class="s-av sb"><img src="assets/logos/slack_color.svg" alt=""></span><div class="s-c"><div class="s-nm"><b>Slackbot</b><span class="s-app">APP</span><time>2:14 PM</time></div><div class="cv-work"></div><div class="cv-txt s-tx"></div><div class="cv-art"></div><div class="cv-after"></div></div></div>`,
      after: () => '', wrap: h => h,
    },
    claude: {
      shell: (tab) => `<div class="ui ui-p"><aside class="p-rail"><img src="assets/logos/claude.svg" alt="" class="p-lg">${ic('side', 19)}<span class="p-new">${ic('plus', 16, 2.4)}</span>${ic('msgs', 19)}${ic('folder', 19)}${ic('grid', 19)}<span class="p-me">ED</span></aside>
        <div class="ui-main"><header class="p-top"><b class="p-title">New chat</b>${ic('down', 14, 2.2)}<span class="p-sh">Share</span></header>
        <div class="cv-body"><div class="cv-empty p-empty"><h3><img src="assets/logos/claude.svg" alt="">Good evening, Eric</h3></div></div>
        <div class="cv-foot">${comp('p-comp', 'How can I help you today?', ic('plus', 18) + ic('sliders', 18) + `<span class="p-cn">${SFL} Salesforce</span>`, (tab.name ? `<span class="p-mdl">${tab.name} ${ic('down', 12, 2.4)}</span>` : ''), ic('up', 17, 2.6))}<div class="cv-chips"></div></div></div></div>`,
      me: t => `<div class="cv-msg me p-me-m"><span class="p-av">ED</span><div class="p-bub">${t}</div></div>`,
      ai: () => `<div class="cv-msg ai p-ai"><div class="cv-work"></div><div class="cv-txt"></div><div class="cv-art"></div><div class="cv-after"></div></div>`,
      after: () => `<div class="p-end"><img src="assets/logos/claude.svg" alt=""><span class="p-acts">${ic('copy', 15)}${ic('thumb', 15)}<span class="flipv">${ic('thumb', 15)}</span>${ic('redo', 15)}</span></div>`,
      wrap: (h, p) => `<div class="p-artc"><span class="p-ai-ic">${ic('doc', 18)}</span><div><b>${p.at}</b><small>${p.art === 'dash' ? 'Interactive artifact' : 'Document'} · Click to open</small></div></div><div class="p-prev">${h}</div>`,
    },
  };

  const DEFAULT_TABS = [
    { id: 'copilot', name: 'Microsoft Copilot', status: 'beta', statusLabel: 'Beta', logo: 'microsoft' },
    { id: 'teams', name: 'Microsoft Teams', status: 'pilot', statusLabel: 'Pilot', logo: 'microsoftteams' },
    { id: 'claude', name: 'Claude', status: 'beta', statusLabel: 'Beta', logo: 'claude' },
    { id: 'chatgpt', name: 'ChatGPT', status: 'beta', statusLabel: 'Beta', logo: 'openai' },
    { id: 'slack', name: 'Slack', status: 'ga', statusLabel: 'Generally available', logo: 'slack' },
  ];

  async function mount(root) {
    let tabs = DEFAULT_TABS;
    try { const j = await fetch('data/assistants.json', { cache: 'no-cache' }).then(r => r.json()); tabs = DEFAULT_TABS.map(t => Object.assign({}, t, (j.assistants || []).find(a => a.id === t.id) || {})); } catch (e) { }
    root.innerHTML = `<div class="tk-tabs" role="tablist">${tabs.map((t, i) => `<button role="tab" type="button" data-a="${t.id}" class="${i ? '' : 'on'}" aria-label="${t.name || 'AI assistant'}"><img src="assets/logos/${t.logo}.svg" alt="" class="tk-ti ${t.logo === 'claude' ? 'color' : ''}">${t.name ? `<span>${t.name}</span>` : ''}<em class="badge ${t.status}">${t.statusLabel}</em></button>`).join('')}</div>
      <div class="tw"><div class="tw-l"><div class="tw-cap"><span class="kicker">Your view</span><span>Pick a prompt and watch it run.</span></div><div class="tk-ui"></div></div>
      <div class="tw-r"><div class="tw-cap"><span class="kicker">What’s happening underneath</span></div>
        <div class="ux"><div class="ux-h"><img src="assets/brand/sf_logo.png" alt=""><b>Behind the scenes</b><span class="ux-leg"><i class="rq"></i>Request<i class="wb"></i>Write-back</span><span class="ux-st">Idle</span></div>
        <div class="ux-pipe"><span class="ux-spine"></span><span class="ux-fill"></span><span class="ux-wfill"></span>
          ${STAGES.map((s, i) => `<div class="us" data-s="${s[0]}"><span class="us-dot">${ic(s[2], 16)}<i class="us-ok">${ic('tick', 14, 3)}</i></span><div class="us-card"><div class="us-top"><span class="us-n">${String(i + 1).padStart(2, '0')}</span><b>${s[1]}</b><span class="us-nm"></span></div><p class="us-ex in">${s[3]}</p>${s[0] === 'systems' ? '<div class="us-sys"></div>' : ''}</div></div>`).join('')}
        </div>
        <div class="ux-trace" aria-live="polite"></div>
        <div class="ux-stats"><div><small>Records read</small><b data-st="rec">0</b></div><div><small>Permission checks</small><b data-st="chk">0</b></div><div><small>Systems touched</small><b data-st="sys">0</b></div><div class="z"><small>Data kept by the model</small><b>0</b></div></div></div></div></div>
      <p class="source mt16">Illustrative recreation using data from a Salesforce demo org; assistant interfaces are simulated and not affiliated with their makers. Availability as of December 2026: Salesforce in Microsoft Copilot (Copilotforce) beta; Sales Cloud in Teams pilot; Salesforce in Claude beta; Salesforce in ChatGPT (ChatGPTforce) beta; Slack generally available.</p>`;

    const $ = s => root.querySelector(s), $$ = s => root.querySelectorAll(s);
    let run = 0, cur = null, tab = null;
    $$('[data-a]').forEach(b => b.addEventListener('click', () => select(b.dataset.a)));
    window.addEventListener('resize', () => layout());

    function select(id) { $$('[data-a]').forEach(b => { b.classList.toggle('on', b.dataset.a === id); b.setAttribute('aria-selected', b.dataset.a === id); }); tab = tabs.find(t => t.id === id); load(id); }

    function load(id, keepUI) {
      run++; cur = id; const a = A[id];
      const box = $('.tk-ui');
      if (!keepUI) { box.className = 'tk-ui ui-' + id; box.innerHTML = UI[id].shell(tab); }
      chips(a, -1);
      // pipeline
      $$('.us').forEach(u => { u.className = 'us'; const s = STAGES.find(x => x[0] === u.dataset.s); const ex = u.querySelector('.us-ex'); ex.innerHTML = s[3]; ex.className = 'us-ex in'; });
      setNm('surface', a.surf); setNm('connector', a.conn); setNm('identity', 'Eric Dalton'); setNm('trust', 'Zero retention'); setNm('output', '');
      $('.us-sys').innerHTML = ''; setNm('systems', '');
      $('.ux-trace').innerHTML = '<div class="ux-ln dim">&gt; waiting for a request…</div>';
      $$('[data-st]').forEach(b => { b.textContent = '0'; b._v = 0; });
      status('Idle', ''); fill(null); wfill(false); $$('.pk').forEach(p => p.remove());
      requestAnimationFrame(layout);
    }
    function chips(a, done) {
      const c = $('.cv-chips'); if (!c) return; c.classList.remove('busy');
      c.innerHTML = (done >= 0 ? '<span class="cv-try">Try another</span>' : '') + a.prompts.map((p, i) => `<button type="button" class="cv-chip ${i === done ? 'done' : ''}" data-p="${i}">${i === done ? ic('redo', 14) : ''}<span>${p.chip}</span></button>`).join('');
      c.querySelectorAll('[data-p]').forEach(b => b.onclick = () => go(+b.dataset.p));
      const f = $('.cv-field'); if (f) f.onclick = () => { c.classList.remove('nudge'); void c.offsetWidth; c.classList.add('nudge'); };
    }
    const setNm = (k, t) => { const n = $(`.us[data-s="${k}"] .us-nm`); n.textContent = t; n.hidden = !t; };
    const status = (t, cls) => { const s = $('.ux-st'); s.textContent = t; s.className = 'ux-st ' + (cls || ''); };
    const stageEl = k => $(`.us[data-s="${k}"]`);
    const center = el => { const pr = $('.ux-pipe').getBoundingClientRect(), r = el.getBoundingClientRect(); return { x: r.left + r.width / 2 - pr.left, y: r.top + r.height / 2 - pr.top }; };
    const dotOf = k => center(stageEl(k).querySelector('.us-dot'));
    function layout() {
      if (!$('.ux-pipe')) return; const a = dotOf('surface'), b = dotOf('output'); const sp = $('.ux-spine');
      Object.assign(sp.style, { left: a.x - 1 + 'px', top: a.y + 'px', height: (b.y - a.y) + 'px' });
      const f = $('.ux-fill'); f.style.left = a.x - 1.5 + 'px'; f.style.top = a.y + 'px'; if (f._to) f.style.height = Math.max(0, dotOf(f._to).y - a.y) + 'px';
      const w = $('.ux-wfill'); const s = dotOf('systems'); Object.assign(w.style, { left: a.x - 1.5 + 'px', top: s.y + 'px', height: (b.y - s.y) + 'px' });
    }
    function fill(k) { const f = $('.ux-fill'); f._to = k; if (!k) { f.style.height = '0px'; return; } layout(); }
    function wfill(on) { $('.ux-wfill').classList.toggle('on', on); }
    function packets(from, to, cls, ms) {
      const pipe = $('.ux-pipe'), A1 = dotOf(from), B1 = dotOf(to);
      for (let i = 0; i < 3; i++) { const p = document.createElement('span'); p.className = 'pk ' + (cls || '') + ' p' + i; pipe.appendChild(p);
        p.animate([{ transform: `translate(${A1.x}px,${A1.y}px) scale(${1 - i * .22})`, opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .85 }, { transform: `translate(${B1.x}px,${B1.y}px) scale(${1 - i * .22})`, opacity: 0 }], { duration: ms, delay: i * 120, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'both' }).onfinish = () => p.remove(); }
    }
    function explain(k, html, cls) { const ex = stageEl(k).querySelector('.us-ex'); ex.classList.remove('in'); setTimeout(() => { ex.innerHTML = html; ex.className = 'us-ex in ' + (cls || ''); }, 160); }
    function trace(line, cls) { const L = $('.ux-trace'); L.querySelector('.dim') && L.querySelector('.dim').remove(); const n = L.querySelectorAll('.ux-ln').length + 1; const d = document.createElement('div'); d.className = 'ux-ln ' + (cls || ''); d.innerHTML = `<span>${String(n).padStart(2, '0')}</span>${line}`; L.appendChild(d); L.scrollTop = L.scrollHeight; }
    function bump(k, to) { const b = $(`[data-st="${k}"]`); const from = b._v || 0; b._v = to; const t0 = performance.now(); const f = t => { const p = Math.min(1, (t - t0) / 600); b.textContent = Math.round(from + (to - from) * p); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); b.parentNode.classList.remove('bmp'); void b.offsetWidth; b.parentNode.classList.add('bmp'); }

    async function go(pi) {
      const id = cur, a = A[id], p = a.prompts[pi], ui = UI[id];
      // fresh conversation in the same UI
      $('.tk-ui').innerHTML = ui.shell(tab); load(id, true);
      const my = run;
      const W = ms => new Promise((res, rej) => setTimeout(() => (my === run ? res() : rej(STOP)), ms));
      const body = $('.cv-body'), scroll = () => { body.scrollTop = body.scrollHeight; };
      const add = html => { const t = document.createElement('div'); t.innerHTML = html; const el = t.firstElementChild; body.appendChild(el); scroll(); return el; };
      try {
        $('.cv-chips').classList.add('busy');
        // 1. type into the composer
        const cmp = $('.cv-comp'), inp = $('.cv-input'); cmp.classList.add('focus'); await W(250);
        const sp = Math.max(14, Math.min(34, 1700 / p.chip.length));
        for (let k = 1; k <= p.chip.length; k++) { inp.textContent = p.chip.slice(0, k); cmp.classList.add('has'); if (k % 3 === 0) await W(sp * 3); }
        await W(420); cmp.classList.add('press'); await W(260);
        inp.textContent = ''; cmp.classList.remove('has', 'focus', 'press');
        const em = $('.cv-empty'); em && em.remove();
        $('.cv-chips').innerHTML = '';
        add(ui.me(p.chip)); if (p.title && $('.p-title')) $('.p-title').textContent = p.title;
        const msg = add(ui.ai()); const work = msg.querySelector('.cv-work'); work.className = 'cv-work on';
        const step = (t, last) => { work.querySelectorAll('.wk').forEach(x => x.classList.add('ok')); if (!t) return; const d = document.createElement('div'); d.className = 'wk'; d.innerHTML = `<span class="wk-i"><i class="wk-sp"></i>${ic('tick', 12, 3)}</span>${id === 'chatgpt' ? SFL : ''}<span class="wk-t">${t}</span>`; work.appendChild(d); scroll(); };
        if (id === 'slack') $('.s-typ').textContent = 'Slackbot is thinking…';
        if (id === 'teams') $('.cv-disc').textContent = 'Salesforce is typing…';
        status('Working', 'run');
        // 2. pipeline
        const sysKeys = Object.keys(p.sys);
        $('.us-sys').innerHTML = sysKeys.map(k => `<span class="sysc" data-k="${k}"><img src="assets/logos/${SYS[k][1]}.svg" alt="">${SYS[k][0]}</span>`).join('');
        setNm('systems', sysKeys.length + (sysKeys.length > 1 ? ' systems' : ' system')); setNm('output', p.out); layout();
        const light = (k, cls) => { const prev = root.querySelector('.us.act'); prev && prev.classList.replace('act', 'done'); const s = stageEl(k); s.classList.remove('done'); s.classList.add('act', 'lit'); if (cls) s.classList.add(cls); fill(k); };
        let prev = 'surface';
        const hop = async (k, ms = 620) => { packets(prev, k, '', ms); await W(ms * .75); prev = k; light(k); };

        light('surface'); explain('surface', p.surfEx); trace(`intent · “${p.chip.slice(0, 48)}${p.chip.length > 48 ? '…' : ''}”`); await W(1100);
        await hop('connector'); explain('connector', a.connEx); trace(a.connLog); step(id === 'chatgpt' ? 'Calling Salesforce' : id === 'copilot' ? 'Connecting to Salesforce' : id === 'slack' ? 'Using Salesforce tools' : 'Connect to Salesforce'); await W(1250);
        await hop('identity'); explain('identity', 'Signs in as <b>Eric Dalton</b> (Sales User). Sharing rules and field-level security apply, so it sees only what Eric can see.'); trace('auth · OAuth session as eric.dalton · profile: Sales User'); trace('sharing · record access + field-level security enforced'); bump('chk', Math.round(p.chk * .5)); step(id === 'claude' ? 'Authenticate as Eric Dalton' : 'Signing in as Eric Dalton'); await W(1300);
        await hop('systems');
        for (const k of sysKeys) { const c = root.querySelector(`.sysc[data-k="${k}"]`); root.querySelectorAll('.sysc.on').forEach(x => x.classList.replace('on', 'ok')); c.classList.add('on');
          explain('systems', `<b>${SYS[k][0]}:</b> ${p.sys[k][0]}`); step(p.sys[k][1]); for (const l of p.sys[k][2]) { trace(l); await W(300); }
          bump('rec', Math.round(p.rec * (sysKeys.indexOf(k) + 1) / sysKeys.length)); bump('sys', sysKeys.indexOf(k) + 1); await W(900); }
        root.querySelectorAll('.sysc.on').forEach(x => x.classList.replace('on', 'ok'));
        await hop('trust'); explain('trust', `Grounds the answer in those <b>${p.rec} records</b>, masks sensitive fields and screens for toxicity. <b>Zero data retention</b>: the model keeps nothing.`); trace(`trust · grounded on ${p.rec} records · masking + toxicity check passed`); trace('model · zero data retention', 'ok'); bump('chk', p.chk); step(id === 'claude' ? 'Ground response' : 'Grounding the answer'); await W(1350);
        await hop('output'); explain('output', p.outEx + ' <span class="ux-back">← in your view</span>'); trace(`render · ${p.out.toLowerCase()} → ${a.surf}`); step('');
        // 3. answer in the UI
        work.classList.add('fin'); if (id === 'copilot' || id === 'claude') { const n = work.querySelectorAll('.wk').length; work.insertAdjacentHTML('afterbegin', `<button type="button" class="wk-sum">${ic('tick', 13, 3)}<span>${id === 'copilot' ? 'Completed ' + n + ' steps' : 'Used ' + n + ' Salesforce tools'}</span>${ic('down', 13, 2.4)}</button>`); work.classList.add('col'); work.querySelector('.wk-sum').onclick = () => work.classList.toggle('open'); }
        if (id === 'chatgpt') work.innerHTML = `<div class="wk ok g-used">${SFL}<span>Used Salesforce</span>${ic('down', 13, 2.4)}</div>`;
        if (id === 'slack') $('.s-typ').textContent = '';
        if (id === 'teams') $('.cv-disc').textContent = 'Sales Cloud in Teams is in pilot.';
        const tx = msg.querySelector('.cv-txt'), words = md(p.ai).split(/(\s+)/); let acc = '';
        for (let k = 0; k < words.length; k++) { acc += words[k]; if (k % 2 === 0) { tx.innerHTML = acc; scroll(); await W(28); } } tx.innerHTML = md(p.ai);
        const artBox = msg.querySelector('.cv-art'); artBox.innerHTML = ui.wrap(ART[p.art](), p); artBox.classList.add('in'); scroll();
        if (p.art === 'dash') dash(artBox.querySelector('[data-dash]'));
        $('.tw-l').classList.remove('recv'); void $('.tw-l').offsetWidth; $('.tw-l').classList.add('recv');
        await W(500); msg.querySelector('.cv-after').innerHTML = ui.after(p); scroll();
        status('Delivered', 'ok'); await W(700); stageEl('output').classList.replace('act', 'done');
        // 4. optional write-back
        if (p.wb) {
          status('Waiting for you', 'wait'); explain('output', 'Waiting for your confirmation. <b>Nothing is written without your say-so.</b>');
          const btn = await new Promise(res => {
            if (p.inArt) { const b = artBox.querySelector('[data-wb]'); b.classList.add('glow'); b.onclick = () => res(b); return; }
            const c = add(confirmCard(id, p.wb)); c.querySelector('[data-ok]').onclick = e => res(e.currentTarget);
            c.querySelector('[data-no]').onclick = () => { c.querySelectorAll('button').forEach(x => x.disabled = true); c.classList.add('dis'); status('Delivered', 'ok'); explain('output', 'You chose not now. Nothing was written to Salesforce.'); trace('user · declined write-back', 'dim2'); chips(a, pi); };
          });
          if (my !== run) return;
          btn.disabled = true; btn.classList.remove('glow'); btn.closest('.cv-confirm') && btn.closest('.cv-confirm').querySelectorAll('button').forEach(x => x.disabled = true);
          status('Writing back', 'wb'); wfill(true); trace('user · confirmed write-back', 'wb');
          const so = stageEl('output'); so.classList.add('act', 'wb'); explain('output', p.wb.ex[0], 'wbx'); await W(1100);
          packets('output', 'trust', 'wb', 700); await W(520); so.classList.replace('act', 'done'); const st = stageEl('trust'); st.classList.add('act', 'wb'); explain('trust', p.wb.ex[1], 'wbx'); trace('trust · edit permission verified · audit trail entry written', 'wb'); bump('chk', p.chk + 2); await W(1400);
          packets('trust', 'systems', 'wb', 700); await W(520); st.classList.replace('act', 'done'); const ss = stageEl('systems'); ss.classList.add('act', 'wb'); const sc = root.querySelector(`.sysc[data-k="${p.wb.target}"]`); sc && sc.classList.add('wbc');
          explain('systems', p.wb.ex[2], 'wbx'); trace(p.wb.log, 'wb'); await W(1400); ss.classList.replace('act', 'done');
          add(okMsg(id, p.wb.saved)); status('Saved', 'ok');
        }
        chips(a, pi); scroll(); setTimeout(scroll, 60);
      } catch (e) { if (e !== STOP) console.error(e); }
    }
    function confirmCard(id, wb) {
      const t = { chatgpt: ['Salesforce', 'Confirm', 'Cancel'], copilot: ['Salesforce agent', wb.btn, 'Not now'], slack: ['', wb.btn, 'Not now'], teams: ['Salesforce', wb.btn, 'Not now'], claude: ['Salesforce · requires approval', wb.btn, 'Not now'] }[id];
      return `<div class="cv-msg cv-confirm cf-${id}"><div class="cf-h">${SFL}<b>${t[0] || 'Update Salesforce?'}</b></div><p>${wb.ask}</p><div class="cf-b"><button type="button" class="cf-ok" data-ok>${t[1]}</button><button type="button" class="cf-no" data-no>${t[2]}</button></div></div>`;
    }
    const okMsg = (id, t) => `<div class="cv-msg cv-saved sv-${id}"><span>${ic('tick', 13, 3)}</span>${t}</div>`;
    select(tabs[0].id);
  }
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-talk]').forEach(mount));
})();
