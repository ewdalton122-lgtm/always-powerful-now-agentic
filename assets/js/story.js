/* "What you rely on. Now even easier." Eight capabilities, each told as: what you remember (the real classic steps),
   what you'd type now, a side-by-side race on simulated clocks, and why it matters. Times are illustrative. */
(function () {
  const I = {
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    flow: '<rect x="3" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="16" width="7" height="5" rx="1.5"/><path d="M6.5 8v4a2 2 0 0 0 2 2h7a2 2 0 0 1 2 2"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    tick: '<path d="M5 12.5l4.2 4.2L19 7"/>', play: '<path d="M7 4l13 8-13 8z"/>', redo: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', steps: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>', who: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.2 2.2 3.6 5"/>',
    spark: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',
  };
  const ic = (n, s = 18, sw = 1.9) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  const T = (m) => { if (m < 1) return Math.max(1, Math.round(m * 60)) + ' sec'; if (m < 60) return Math.round(m) + ' min'; if (m < 1440) { const h = m / 60; return (h < 10 ? h.toFixed(1).replace('.0', '') : Math.round(h)) + ' hr'; } if (m < 60 * 24 * 60) { const d = Math.round(m / 1440); return d + (d === 1 ? ' day' : ' days'); } return Math.round(m / 43200) + ' months'; };

  const S = [
    { id: 'setup', cw: 'Trained admin', aw: 'Anyone with approval', ic: 'gear', tab: 'Setup and fields', rely: 'Complete control over Setup and your data model.', now: 'Setup with Agentforce',
      plain: 'Describe the change in plain English. Agentforce works out where it lives in Setup, shows you the plan, and builds it when you approve.',
      task: 'Add a “Client Segment” field to every client record',
      classic: ['Open Setup', 'Find Object Manager, then Account', 'Open Fields &amp; Relationships, click New', 'Pick a field type and type in each value', 'Set field-level security for every profile', 'Add the field to each page layout', 'Write a validation-rule formula', 'Test it on a sample record', 'Fix the formula, test again'],
      cMin: 25, cWho: 'A trained admin who knows where things live',
      ask: 'Add a Client Segment picklist to Account: Enterprise, Mid-market, Small business. Make it required when revenue is over $5M, and put it on the page layout.',
      agentic: ['Drafts the plan: field, values, rule and layout', 'You review it and click Approve', 'Built and logged in the audit trail'], aMin: 2, aWho: 'Anyone you give approval rights',
      why: 'You describe the business change; Salesforce knows where it lives in Setup. The person who understands the business can make the change in minutes, instead of filing a ticket and waiting in the admin queue.',
      cmp: 'setup', go: 'mission.html?id=setup', goT: 'Change your org by asking' },
    { id: 'flow', cw: 'Flow specialist', aw: 'Any admin, no code', ic: 'flow', tab: 'Automation', rely: 'Powerful automation with Flow.', now: 'Agentforce Builder + Agent Optimizer',
      plain: 'Describe the job you want done. Agentforce Builder drafts the agent, and Agent Optimizer tests it with real conversations and fixes what fails.',
      task: 'Automate new-client intake: answer, qualify, check conflicts, book',
      classic: ['Map the process on a whiteboard', 'Open Flow Builder and pick a trigger', 'Add Get Records for every lookup', 'Build each Decision branch by hand', 'Add assignments, loops and formulas', 'Add fault paths for every failure', 'Debug it, element by element', 'Test in a sandbox, then UAT', 'Deploy with a change set', 'Rebuild it when the process changes'],
      cMin: 60 * 24 * 4, cWho: 'A Flow specialist',
      ask: 'Build an intake agent that answers questions about our services, qualifies new clients, checks for conflicts and books a consultation.',
      agentic: ['Drafts the agent: its jobs, instructions and actions', 'Optimizer runs test conversations and fixes what fails', 'You preview it, then publish'], aMin: 35, aWho: 'An admin, with no diagrams or code',
      why: 'You stop drawing logic and start describing the job. Flows only follow the paths you drew; an agent reasons through situations you didn’t predict, and it’s tested before it ever talks to a client. Flow is still there for the rules that must run the same way every time.',
      cmp: 'agent', go: 'mission.html?id=agent', goT: 'Build an agent by describing it' },
    { id: 'reports', cw: 'Report-builder expert', aw: 'Anyone with access', ic: 'chart', tab: 'Reports and answers', rely: 'Reports and dashboards for every team.', now: 'Ask your data',
      plain: '“Ask your data” means exactly that: type a question the way you’d ask a colleague, and get a ranked answer with the reasons and the sources.',
      task: 'Find out which clients might not renew this quarter, and why',
      classic: ['Open Reports and click New Report', 'Guess the right report type', 'Add filters for dates, owner and stage', 'Group the rows and add summaries', 'Add a chart', 'Save it to the right folder', 'Add it to a dashboard', 'Export it to a spreadsheet to find the “why”', 'Start over for the next question'],
      cMin: 75, cWho: 'Someone who knows report types',
      ask: 'Which clients are most at risk of not renewing this quarter, and why?',
      agentic: ['Finds the data across sales, service and engagement', 'Ranks the clients and explains each risk', 'Shows its sources and builds the chart'], aMin: 0.6, aWho: 'Anyone with access to the data',
      why: 'A report answers the question you built it for. Now anyone can ask the next question, the “why”, and get an answer in seconds with its sources, without knowing what a report type is. Your dashboards still work; this is what you use between them.',
      cmp: 'report', go: 'mission.html?id=insights', goT: 'Just ask your data' },
    { id: 'clients', cw: 'Every rep, by hand', aw: 'Done for every rep', ic: 'user', tab: 'Client relationships', rely: 'One place for every client relationship.', now: 'Agentforce Coworker + Field Voice',
      plain: 'Before a meeting, ask for a briefing. After it, just say what happened. Salesforce does the prep and the paperwork.',
      task: 'Prepare for a client meeting, then record what happened',
      classic: ['Open the account record', 'Scroll every field and related list', 'Read through the activity history', 'Check open cases and opportunities', 'Write your own prep notes', 'After the meeting, get back to a desk', 'Type up the notes', 'Update the opportunity fields', 'Create the follow-up tasks'],
      cMin: 45, cWho: 'Every client-facing person, every meeting',
      ask: 'Brief me on City of Brookhaven before my 2pm.',
      agentic: ['A briefing: risks, open items, talking points', 'After the meeting, say what happened on your phone', 'Notes, next step and follow-up task: done'], aMin: 3, aWho: 'Every client-facing person',
      why: 'Salesforce used to be where you went to record the work. Now it does the prep and the paperwork around every client conversation, so your people spend that time with the client instead of on data entry.',
      cmp: 'account', go: 'mission.html?id=coworker', goT: 'Meet your AI coworker' },
    { id: 'agents', cw: 'Project team + staffed queue', aw: 'Your team + a ready agent', ic: 'bolt', tab: 'Building on the platform', rely: 'A platform thousands of firms build on.', now: 'Job-ready agents',
      plain: 'Start from an agent that already knows the job, like Fin, your customer agent, or Piper, your inbound pipe gen agent, instead of building from scratch.',
      task: 'Answer client questions around the clock',
      classic: ['Scope the process with consultants', 'Design the data model and screens', 'Build the automation and integrations', 'Write the help articles and macros', 'Train the team and staff the queue', 'Run UAT, then launch', 'Hire more people as volume grows'],
      cMin: 43200 * 5, cWho: 'A project team, then a staffed queue',
      ask: 'Hire Fin, your customer agent, to answer client questions 24/7, using our help articles and policies.',
      agentic: ['Start with an agent already trained for the job', 'Point it at your knowledge, rules and systems', 'Go live and watch its resolution rate'], aMin: 1440 * 45, aWho: 'Your team, with a partner if you like',
      why: 'You no longer have to build every capability from scratch or add headcount to cover more volume. Fin, your customer agent, resolves 76% of conversations on average, and Piper, your inbound pipe gen agent, deploys in 45 days on average.',
      cmp: 'service', go: 'mission.html?id=jobready', goT: 'Hire a job-ready agent' },
    { id: 'data', cw: 'Analyst + finance', aw: 'Anyone with access', ic: 'db', tab: 'Your client data', rely: 'A trusted system of record.', now: 'Data 360',
      plain: 'Data 360 connects the systems you already have (billing, projects, your data warehouse) into one live client profile, without copying the data.',
      task: 'Get the full picture of one client before a renewal',
      classic: ['Ask finance for a billing export', 'Pull the project report from another tool', 'Export cases and opportunities', 'Paste it all into one spreadsheet', 'Match names that don’t quite match', 'Hope it’s still current by the meeting'],
      cMin: 180, cWho: 'An analyst, and someone in finance',
      ask: 'Show me everything we know about Brookhaven: billing, projects, cases and engagement.',
      agentic: ['Reads billing and projects in place, with Zero Copy', 'Matches it all to one unified client profile', 'Answers with a live picture, not a stale export'], aMin: 0.4, aWho: 'Anyone with access, and every agent',
      why: 'Salesforce was always the record of the relationship. Now it sees the whole client, including what lives in billing, project and warehouse systems, with no copies to keep in sync. Your agents work from the same picture.',
      cmp: null, go: 'mission.html?id=data', goT: 'One view of every client' },
    { id: 'anywhere', cw: 'Whoever logs in', aw: 'Everyone, where they work', ic: 'globe', tab: 'Where you work', rely: 'The #1 AI CRM, in your browser and on mobile.', now: 'AIforce',
      plain: 'AIforce brings Salesforce into the AI assistants your people already use: Slack, ChatGPT, Microsoft Copilot and Teams.',
      task: 'Answer a quick client question in the middle of your day',
      classic: ['Leave your email or chat', 'Log in to Salesforce', 'Find the right tab and record', 'Copy the details you need', 'Switch back and paste them in', 'Remember to log the activity later'],
      cMin: 10, cWho: 'Anyone willing to switch apps, many times a day',
      ask: '@Slackbot where do we stand with Brookhaven, and what’s at risk?',
      agentic: ['Ask in Slack, ChatGPT, Copilot or Teams', 'Answered from Salesforce, with your permissions', 'Confirm, and it updates the record for you'], aMin: 0.5, aWho: 'Everyone, in the tools they already use',
      why: 'Getting value from Salesforce used to depend on getting people into it. Now it meets them in the conversation they’re already having, so the data gets used and stays up to date.',
      cmp: null, go: '#talk-to-it', goT: 'See it in four AI assistants' },
    { id: 'trust', ic: 'shield', tab: 'Trust and security', rely: 'Enterprise-grade trust and security.', now: 'Trust, extended to agents', mode: 'extend',
      plain: 'Everything you set up for your people now protects your agents too, automatically. Nothing to rebuild.',
      task: 'Keep AI inside the same lines as your people',
      classic: ['Profiles and permission sets', 'Sharing rules and record access', 'Field-level security', 'Field history and Setup audit trail', 'Encryption and data residency'],
      cWho: 'Your existing security model',
      agentic: ['Agents see only what the person they’re helping can see', 'Answers are grounded in your records, and sensitive data is masked', 'Zero data retention with the AI model', 'Approval before any change, and an audit trail of every AI action'], aWho: 'Inherited, with no extra setup',
      why: 'Every control you already trust carries over to AI. An agent can never see or change more than the person it’s working for, and every action leaves a receipt.',
      cmp: null, go: 'trust.html', goT: 'How trust works' },
  ];

  const SC = () => window.STORY_SCENES || { CLASSIC: {}, AGENTIC: {} };
  /* mini-screen driver: cursor, clicks, typing, scrolling, dragging */
  function Mock(el, W) {
    const body = el.querySelector('.mk-body'), cur = el.querySelector('.mk-cur');
    let cx = 40, cy = 40;
    const find = c => body.querySelector(`[data-t="${c}"]`);
    const pos = t => { const r = el.getBoundingClientRect(), q = t.getBoundingClientRect(); return [Math.min(r.width - 8, q.left - r.left + Math.min(q.width / 2, 60)), q.top - r.top + q.height / 2]; };
    const rip = () => { const d = document.createElement('i'); d.className = 'mk-rip'; d.style.left = cx + 'px'; d.style.top = cy + 'px'; el.appendChild(d); setTimeout(() => d.remove(), 650); };
    const move = async (t, ms = 380) => { if (!t) return; [cx, cy] = pos(t); cur.style.transition = `transform ${ms}ms cubic-bezier(.5,0,.2,1)`; cur.style.transform = `translate(${cx}px,${cy}px)`; await W(ms + 30); };
    const api = {
      scene: async h => { body.classList.add('sw'); await W(120); body.innerHTML = h; body.scrollTop = 0; body.classList.remove('sw'); await W(140); },
      async run(acts) { for (const x of acts) await api[x.a](x); },
      async click(x) { const t = find(x.c); await move(t); cur.classList.add('down'); rip(); t && t.classList.add('hit'); await W(170); cur.classList.remove('down'); },
      async multi(x) { for (const c of x.cs) { const t = find(c); await move(t, 220); rip(); t && t.classList.add('hit'); await W(90); } },
      async type(x) { const t = find(x.c); if (!t) return; await move(t, 300); rip(); t.classList.add('focus'); const n = x.t.length, step = n > 60 ? 3 : n > 30 ? 2 : 1, per = Math.max(10, Math.min(38, 700 / (n / step))); for (let k = step; k < n + step; k += step) { t.textContent = x.t.slice(0, k); await W(per); } t.classList.remove('focus'); t.classList.add('filled'); },
      async scroll(x) { const t = find(x.c); if (!t) return; await move(t, 300); const max = t.scrollHeight - t.clientHeight, ms = x.ms || 900, t0 = performance.now(); el.classList.add('scrolling'); while (true) { const p = Math.min(1, (performance.now() - t0) / ms); t.scrollTop = max * (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2); if (p >= 1) break; await W(16); } el.classList.remove('scrolling'); },
      async drag(x) { const a = find(x.c), b = find(x.to); if (!a || !b) return; await move(a, 300); cur.classList.add('down'); a.classList.add('drag'); const [x0, y0] = [cx, cy]; if (x.sel) { a.classList.add('sel'); } await move(b, 600); if (x.sel) b.classList.add('sel'); else { a.style.transform = ''; a.classList.remove('drag'); b.classList.add('got'); b.innerHTML = a.outerHTML; a.style.visibility = 'hidden'; b.firstChild && b.firstChild.classList && b.firstChild.classList.remove('drag'); } cur.classList.remove('down'); rip(); await W(150); },
      async reveal(x) { body.querySelectorAll(`[data-r="${x.r}"]`).forEach(e => e.classList.add('on')); await W(260); },
      async wait(x) { await W(x.ms || 300); },
    };
    return api;
  }
  const MOCK = (cls, bar) => `<div class="mk ${cls}"><div class="mk-bar"><i></i><i></i><i></i><span>${bar}</span></div><div class="mk-body"></div>${CUR}</div>`;
  const CUR = '<span class="mk-cur"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 2l15 9.5-6.6 1.4L16 21l-3 1.4-3.6-8L4 18z" fill="#0B1A3A" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg></span>';

  function mount(root) {
    let cmp = {}; fetch('data/compare.json', { cache: 'no-cache' }).then(r => r.json()).then(j => { cmp = j; if (cur) paintScreens(cur); }).catch(() => { });
    root.innerHTML = `<div class="st"><nav class="st-nav" role="tablist" aria-label="Capabilities">${S.map((s, i) => `<button type="button" role="tab" data-i="${i}"><span class="st-ni">${ic(s.ic, 18)}</span><span class="st-nt"><b>${s.tab}</b><small>Now: ${s.now}</small></span><span class="st-nd">${ic('tick', 12, 3)}</span></button>`).join('')}</nav>
      <div class="st-stage" aria-live="polite"></div></div>`;
    const stage = root.querySelector('.st-stage');
    root.querySelectorAll('.st-nav [data-i]').forEach(b => b.onclick = () => show(+b.dataset.i));
    let cur = null, run = 0; const seen = new Set();

    function show(i, auto) {
      run++; const s = S[i]; cur = s;
      root.querySelectorAll('.st-nav [data-i]').forEach(b => { b.classList.toggle('on', +b.dataset.i === i); b.setAttribute('aria-selected', +b.dataset.i === i); });
      const next = S[(i + 1) % S.length], ext = s.mode === 'extend', slack = s.id === 'anywhere';
      const head = slack ? `<img src="assets/logos/slack_color.svg" alt=""><b>Slackbot</b><span>in #brookhaven-account</span>` : `<img src="assets/brand/agentforce_icon.png" alt=""><b>Agentforce</b><span>Your AI assistant</span>`;
      const raceCols = `<div class="st-cols">
            <div class="st-col cl"><div class="st-ch"><span class="pill-classic">The way you remember</span><span class="st-clk">${ic('clock', 14)}<b data-c="c">0 min</b></span></div>
              ${MOCK('classic', 'your-firm.my.salesforce.com')}
              <div class="st-cap"><span class="st-sn">Step <b data-k>1</b> of ${s.classic.length}</span><span class="st-ct">${s.classic[0]}</span></div>
              <div class="st-dots">${s.classic.map(() => '<i></i>').join('')}</div>
              <div class="st-cf"><span>${ic('steps', 14)} ${s.classic.length} steps</span><span>${ic('who', 14)} ${s.cWho}</span></div></div>
            <div class="st-col ag"><div class="st-ch"><span class="pill-agentic">The agentic way</span><span class="st-clk">${ic('clock', 14)}<b data-c="a">0 min</b></span></div>
              <div class="mk af ${slack ? 'sl' : ''}"><div class="af-h">${head}</div><div class="af-body mk-body"><div class="af-empty">${slack ? 'Ask Slackbot about any client.' : 'Hi Eric. What can I help with?'}</div></div><div class="af-in"><span class="af-q"></span><span class="af-car"></span><span class="af-send">${ic('arrow', 13)}</span></div>${CUR}</div>
              <div class="st-cap ag"><span class="st-sn">1 request</span><span class="st-ct">${s.agentic.join(' · ')}</span></div>
              <div class="st-cf"><span>${ic('steps', 14)} 1 request</span><span>${ic('who', 14)} ${s.aWho}</span></div></div>
          </div>`;
      const extCols = `<div class="st-cols ext">
            <div class="st-col cl"><div class="st-ch"><span class="pill-classic">What you’ve set up</span></div><ol class="st-steps">${s.classic.map(t => `<li><i>${ic('tick', 11, 3)}</i><span>${t}</span></li>`).join('')}</ol><div class="st-cf"><span></span><span>${ic('who', 14)} ${s.cWho}</span></div></div>
            <div class="st-flow" aria-hidden="true"><i></i><i></i><i></i><b>Carries over to agents</b></div>
            <div class="st-col ag"><div class="st-ch"><span class="pill-agentic">What every agent inherits</span></div><ol class="st-steps ag">${s.agentic.map(t => `<li><i>${ic('tick', 11, 3)}</i><span>${t}</span></li>`).join('')}</ol><div class="st-cf"><span></span><span>${ic('who', 14)} ${s.aWho}</span></div></div></div>`;
      stage.innerHTML = `<div class="st-in">
        <div class="st-head"><div><span class="kicker">What you rely on</span><h3>${s.rely}</h3></div><span class="st-new">${ic('spark', 14)} New: ${s.now}</span></div>
        <p class="st-plain">${s.plain}</p>
        <div class="st-bar"><span class="st-task"><small>The job</small>${s.task}</span>
          <span class="st-seg">${ext ? '' : `<button type="button" class="on" data-v="race">Race them</button>`}${s.cmp ? `<button type="button" data-v="screens">See the real screens</button>` : ''}</span></div>
        <div class="st-view" data-view="race">
          ${ext ? '' : `<div class="st-score"><span class="sc-c">Classic <b data-sc="c">0 min</b> <em data-sk>step 1/${s.classic.length}</em></span><span class="sc-a">Agentic <b data-sc="a">0 min</b></span></div>`}
          ${ext ? extCols : raceCols}
          <div class="st-res" hidden></div>
          ${ext ? '' : `<div class="st-ctl"><button type="button" class="btn btn-primary st-go">${ic('play', 15)} Race them</button><span class="small muted">Recreated screens and simulated clocks; times are illustrative.</span></div>`}
        </div>
        <div class="st-view" data-view="screens" hidden><div class="st-scr"></div></div>
        <div class="st-why"><span class="st-wi">${ic('spark', 18)}</span><div><span class="kicker">Why it matters</span><p>${s.why}</p></div></div>
        ${ext ? '' : `<div class="st-mx"><div><small>${ic('steps', 13)} Steps</small><b><s>${s.classic.length}</s> ${ic('arrow', 14)} 1 request</b></div><div><small>${ic('clock', 13)} Typical time</small><b><s>${T(s.cMin)}</s> ${ic('arrow', 14)} ${T(s.aMin)}</b></div><div><small>${ic('who', 13)} Who can do it</small><b><s>${s.cw}</s> ${ic('arrow', 14)} ${s.aw}</b></div></div>`}
        <div class="st-cta"><a class="btn btn-primary btn-sm" href="${s.go}">Try it: ${s.goT} ${ic('arrow', 14)}</a><button type="button" class="btn btn-outline btn-sm st-next">Next: ${next.tab} ${ic('arrow', 14)}</button><span class="st-count">${i + 1} of ${S.length}</span></div></div>`;
      stage.querySelectorAll('[data-v]').forEach(b => b.onclick = () => view(b.dataset.v));
      stage.querySelector('.st-next').onclick = () => { show((i + 1) % S.length); root.querySelector('.st-nav').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
      if (ext) { mark(i); return; }
      const sc = SC().CLASSIC[s.id]; if (sc && sc[0]) { const b = stage.querySelector('.mk.classic .mk-body'); b.innerHTML = sc[0].h; }
      stage.querySelector('.st-go').onclick = () => race(s, i);
      if (auto || seen.has('auto-' + s.id)) return;
      const r0 = run; setTimeout(() => { if (r0 === run) { seen.add('auto-' + s.id); race(s, i); } }, 700);
    }
    function mark(i) { root.querySelector(`.st-nav [data-i="${i}"]`).classList.add('seen'); }
    function view(v) {
      if (v === 'screens') run++;
      stage.querySelectorAll('[data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === v));
      stage.querySelectorAll('.st-view').forEach(x => x.hidden = x.dataset.view !== v);
      if (v === 'screens') paintScreens(cur);
    }
    function paintScreens(s) {
      const box = stage.querySelector('.st-scr'); if (!box || !s.cmp || !cmp[s.cmp] || box.dataset.k === s.cmp) return; const c = cmp[s.cmp]; box.dataset.k = s.cmp;
      box.innerHTML = `<div class="cmp" data-classic="${c.classic}" data-agentic="${c.agentic}" data-lc="${c.lc}" data-la="${c.la}"></div><p class="small muted mt8">Drag the handle. Real screens from a Salesforce demo org${c.illustrative ? '; illustrative recreation' : ''}.</p>`;
      window.SFCompare && window.SFCompare.init(box);
    }
    async function race(s, i) {
      const my = ++run, W = ms => new Promise((res, rej) => setTimeout(() => my === run ? res() : rej(0), ms));
      const scenes = SC().CLASSIC[s.id] || [], ag = SC().AGENTIC[s.id] || { res: '' }, n = s.classic.length;
      const cols = stage.querySelector('.st-cols'), btn = stage.querySelector('.st-go'), res = stage.querySelector('.st-res');
      const cc = stage.querySelector('[data-c="c"]'), ac = stage.querySelector('[data-c="a"]'), scc = stage.querySelector('[data-sc="c"]'), sca = stage.querySelector('[data-sc="a"]'), sk = stage.querySelector('[data-sk]');
      const dots = stage.querySelectorAll('.st-dots i'), kEl = stage.querySelector('[data-k]'), ct = stage.querySelector('.st-col.cl .st-ct');
      const cm = Mock(stage.querySelector('.mk.classic'), W), af = stage.querySelector('.mk.af'), afb = af.querySelector('.af-body'), aq = af.querySelector('.af-q');
      res.hidden = true; cols.className = 'st-cols racing'; stage.querySelector('.st-score') && stage.querySelector('.st-score').classList.remove('adone');
      afb.innerHTML = `<div class="af-empty">${s.id === 'anywhere' ? 'Ask Slackbot about any client.' : 'Hi Eric. What can I help with?'}</div>`; aq.textContent = ''; af.classList.remove('typing', 'sent');
      dots.forEach(d => d.className = ''); btn.disabled = true; btn.innerHTML = `${ic('clock', 15)} Racing…`;
      let cStep = 0, aDone = false, cDone = false;
      const setC = (k, f) => { const t = T(s.cMin * Math.min(1, (k + f) / n)); cc.textContent = t; if (scc) { scc.textContent = t; sk.textContent = `step ${Math.min(n, k + 1)}/${n}`; } };
      const done = () => { if (!(aDone && cDone)) return; btn.disabled = false; btn.innerHTML = `${ic('redo', 15)} Race again`; cols.classList.remove('racing'); cols.classList.add('done'); mark(i);
        res.querySelector('[data-cl]') && (res.querySelector('[data-cl]').textContent = `The way you remember just finished: ${n} steps, about ${T(s.cMin)}. Both still work; now you get to choose.`); };
      // classic lane
      const classic = (async () => {
        for (let k = 0; k < n; k++) {
          cStep = k; kEl.textContent = k + 1; ct.textContent = s.classic[k].replace(/&amp;/g, '&'); ct.classList.remove('in'); void ct.offsetWidth; ct.classList.add('in');
          dots.forEach((d, j) => { d.classList.toggle('ok', j < k); d.classList.toggle('now', j === k); });
          const sc = scenes[k]; const t0 = performance.now();
          const clk = setInterval(() => { if (my !== run) return clearInterval(clk); setC(k, Math.min(.95, (performance.now() - t0) / 1400)); }, 60);
          try { if (sc) { if (k > 0) await cm.scene(sc.h); await cm.run(sc.acts || []); } else await W(900); await W(220); } finally { clearInterval(clk); }
          setC(k, 1);
        }
        dots.forEach(d => { d.classList.add('ok'); d.classList.remove('now'); }); cDone = true; cols.classList.add('cdone'); done();
      })();
      // agentic lane
      const agentic = (async () => {
        await W(300); af.classList.add('typing'); const A0 = performance.now(), AT = 3600;
        const clk = setInterval(() => { if (my !== run) return clearInterval(clk); const t = T(s.aMin * Math.min(.97, (performance.now() - A0) / AT)); ac.textContent = t; if (sca) sca.textContent = t; }, 60);
        try {
          const L = s.ask.length, st = L > 90 ? 3 : 2; for (let k = st; k < L + st; k += st) { aq.textContent = s.ask.slice(0, k); await W(Math.max(8, 900 / (L / st))); }
          af.classList.remove('typing'); af.classList.add('sent'); await W(160);
          afb.querySelector('.af-empty') && afb.querySelector('.af-empty').remove();
          const me = document.createElement('div'); me.className = 'af-msg me'; me.textContent = s.ask; afb.appendChild(me); aq.textContent = ''; af.classList.remove('sent');
          const th = document.createElement('div'); th.className = 'af-think'; afb.appendChild(th);
          const lines = s.agentic.slice(0, 2);
          for (const l of lines) { const d = document.createElement('span'); d.innerHTML = `<i class="sp"></i>${l}`; th.appendChild(d); afb.scrollTop = afb.scrollHeight; await W(520); d.classList.add('ok'); }
          await W(120); th.classList.add('fold');
          const r = document.createElement('div'); r.className = 'af-res'; r.innerHTML = ag.res; afb.appendChild(r); afb.scrollTop = afb.scrollHeight; await W(450);
          if (ag.after) { const am = Mock(af, W); for (const x of ag.after) { if (x.a === 'click') { const t = r.querySelector(`[data-t="${x.c}"]`); await am.click({ c: x.c }).catch(() => { }); t && t.classList.add('hit'); } else if (x.a === 'reveal') { r.querySelectorAll(`[data-r="${x.r}"]`).forEach(e => e.classList.add('on')); afb.scrollTop = afb.scrollHeight; await W(320); } else await W(x.ms || 300); } }
        } finally { clearInterval(clk); }
        ac.textContent = T(s.aMin); if (sca) { sca.textContent = T(s.aMin); stage.querySelector('.st-score').classList.add('adone'); }
        aDone = true; cols.classList.add('adone');
        res.hidden = false; res.innerHTML = `<span class="st-rb">${ic('tick', 16, 3)}</span><div><b>The agentic way is done: one request, ${T(s.aMin)}.</b><span data-cl>${cDone ? `The way you remember just finished: ${n} steps, about ${T(s.cMin)}.` : `The way you remember is on step ${cStep + 1} of ${n}, and it’s only getting started.`}</span></div>`;
        done();
      })();
      try { await Promise.all([classic, agentic]); } catch (e) { }
    }
    let started = false;
    new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting && !started) { started = true; show(0); } }), { rootMargin: '-25% 0px -45% 0px' }).observe(root);
    show(0, true);
  }
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-story]').forEach(mount));
})();
