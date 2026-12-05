/* "Build at the speed of a conversation": vibe coding (Agentforce Vibes) + MeshMesh in your org. Illustrative recreations. */
(function () {
  const STOP = Symbol('stop');
  const P = { tick: '<path d="M5 12.5l4.2 4.2L19 7"/>', file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>', folder: '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>', play: '<path d="M7 4l13 8-13 8z"/>', redo: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>', doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', box: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>', flow: '<rect x="3" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="16" width="7" height="5" rx="1.5"/><path d="M6.5 8v4a2 2 0 0 0 2 2h7a2 2 0 0 1 2 2"/>', bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', flask: '<path d="M9 3h6M10 3v6L4 20h16L14 9V3"/>', book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', rocket: '<path d="M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M9 15l-3-3c1-4 5-9 12-9 0 7-5 11-9 12z"/><circle cx="15" cy="9" r="1.5"/>' };
  const ic = (n, s = 14, sw = 2) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
  const MESH = (s = 22) => `<svg class="mm-logo" viewBox="0 0 32 32" width="${s}" height="${s}" aria-hidden="true"><g stroke="currentColor" stroke-width="1.6" fill="none" opacity=".85"><path d="M6 8l10-4 10 4M6 8v16l10 4 10-4V8M6 8l10 6 10-6M16 14v14M6 24l10-10 10 10"/></g><g fill="currentColor"><circle cx="16" cy="4" r="2.2"/><circle cx="6" cy="8" r="2.2"/><circle cx="26" cy="8" r="2.2"/><circle cx="16" cy="14" r="2.4"/><circle cx="6" cy="24" r="2.2"/><circle cx="26" cy="24" r="2.2"/><circle cx="16" cy="28" r="2.2"/></g></svg>`;
  const CUR = '<span class="bd-cur"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 2l15 9.5-6.6 1.4L16 21l-3 1.4-3.6-8L4 18z" fill="#0B1A3A" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></span>';

  /* ---------- code (pre-highlighted, streamed line by line) ---------- */
  const k = t => `<i class="k">${t}</i>`, s = t => `<i class="s">${t}</i>`, f = t => `<i class="f">${t}</i>`, c = t => `<i class="c">${t}</i>`, ty = t => `<i class="t">${t}</i>`, d = t => `<i class="d">${t}</i>`;
  const FILES = [
    { path: 'classes/ClientHealthController.cls', name: 'ClientHealthController.cls', code: [
      `${k('public with sharing class')} ${ty('ClientHealthController')} {`,
      `  ${c('// with sharing: only returns what the running user can see')}`,
      `  ${d('@AuraEnabled')}(cacheable=${k('true')})`,
      `  ${k('public static')} ${ty('Health')} ${f('getHealth')}(${ty('Id')} accountId) {`,
      `    ${ty('Health')} h = ${k('new')} ${ty('Health')}();`,
      `    h.openCases = [${k('SELECT')} COUNT() ${k('FROM')} Case`,
      `      ${k('WHERE')} AccountId = :accountId ${k('AND')} IsClosed = ${k('false')}];`,
      `    h.renewal = [${k('SELECT')} Amount, CloseDate ${k('FROM')} Opportunity`,
      `      ${k('WHERE')} AccountId = :accountId ${k('AND')} IsClosed = ${k('false')} ${k('LIMIT')} 1];`,
      `    h.score = ${ty('HealthScore')}.${f('calculate')}(h);`,
      `    ${k('return')} h;`,
      `  }`,
      `  ${d('@AuraEnabled')}`,
      `  ${k('public static void')} ${f('logCheckIn')}(${ty('Id')} accountId) {`,
      `    ${k('insert')} ${k('new')} ${ty('Task')}(WhatId = accountId, Subject = ${s("'Client check-in'")});`,
      `  }`,
      `}`] },
    { path: 'lwc/clientHealth/clientHealth.js', name: 'clientHealth.js', code: [
      `${k('import')} { LightningElement, api, wire } ${k('from')} ${s("'lwc'")};`,
      `${k('import')} getHealth ${k('from')} ${s("'@salesforce/apex/ClientHealthController.getHealth'")};`,
      `${k('import')} logCheckIn ${k('from')} ${s("'@salesforce/apex/ClientHealthController.logCheckIn'")};`,
      ``,
      `${k('export default class')} ${ty('ClientHealth')} ${k('extends')} ${ty('LightningElement')} {`,
      `  ${d('@api')} recordId;`,
      `  ${d('@wire')}(getHealth, { accountId: ${s("'$recordId'")} }) health;`,
      `  ${k('async')} ${f('handleCheckIn')}() {`,
      `    ${k('await')} ${f('logCheckIn')}({ accountId: ${k('this')}.recordId });`,
      `    ${k('this')}.${f('dispatchEvent')}(${k('new')} ${ty('ShowToastEvent')}({ title: ${s("'Check-in logged'")} }));`,
      `  }`,
      `}`] },
    { path: 'lwc/clientHealth/clientHealth.html', name: 'clientHealth.html', code: [
      `&lt;${ty('template')}&gt;`,
      `  &lt;${ty('lightning-card')} title=${s('"Client health"')} icon-name=${s('"standard:account"')}&gt;`,
      `    &lt;${ty('c-health-gauge')} score={health.data.score}&gt;&lt;/${ty('c-health-gauge')}&gt;`,
      `    &lt;${ty('lightning-button')} label=${s('"Log check-in"')} onclick={handleCheckIn}&gt;&lt;/${ty('lightning-button')}&gt;`,
      `  &lt;/${ty('lightning-card')}&gt;`,
      `&lt;/${ty('template')}&gt;`] },
    { path: 'classes/ClientHealthControllerTest.cls', name: 'ClientHealthControllerTest.cls', code: [
      `${d('@IsTest')}`,
      `${k('private class')} ${ty('ClientHealthControllerTest')} {`,
      `  ${d('@IsTest')} ${k('static void')} ${f('scoresHealthyClient')}() { ${c('/* … */')} }`,
      `  ${d('@IsTest')} ${k('static void')} ${f('respectsSharing')}() { ${c('/* runs as a limited user */')} }`,
      `  ${d('@IsTest')} ${k('static void')} ${f('logsCheckIn')}() { ${c('/* … */')} }`,
      `}`] },
  ];

  const VIBE_ASK = 'Build a client health card for the Account page: open cases, the next renewal, a health score, and a button to log a check-in. Respect sharing, and write tests.';
  const MM_ASK = 'In our UAT sandbox, add conflict checking to new-client intake: a Conflict Check record, automation that flags matching parties, and an action so the Client Intake Agent can run it. Test it, then show me what changed.';

  function mount(root) {
    root.innerHTML = `<div class="bd-tabs" role="tablist"><button type="button" class="on" data-b="vibe">${ic('bolt', 16)} Vibe coding <em>Agentforce Vibes</em></button><button type="button" data-b="mesh">${MESH(18)} An AI agent in your org <em>MeshMesh</em></button></div><div class="bd-stage"></div>`;
    const stage = root.querySelector('.bd-stage'); let run = 0, cur = 'vibe'; const seen = new Set();
    root.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { root.querySelectorAll('[data-b]').forEach(x => x.classList.toggle('on', x === b)); show(b.dataset.b, true); });
    function show(id, auto) { run++; cur = id; stage.innerHTML = id === 'vibe' ? vibeHTML() : meshHTML(); stage.querySelector('.bd-go').onclick = () => (id === 'vibe' ? vibe() : mesh()); if (auto && !seen.has(id)) { const r0 = run; setTimeout(() => { if (r0 === run) { seen.add(id); id === 'vibe' ? vibe() : mesh(); } }, 500); } }
    const Wf = my => ms => new Promise((res, rej) => setTimeout(() => (my === run ? res() : rej(STOP)), ms));
    const $ = sel => stage.querySelector(sel);
    async function typeTo(el, text, W, total = 1400) { const st = text.length > 120 ? 3 : 2, per = Math.max(8, total / (text.length / st)); for (let i = st; i < text.length + st; i += st) { el.textContent = text.slice(0, i); await W(per); } }
    async function point(box, target, W) { const cur = box.querySelector('.bd-cur'); const r = box.getBoundingClientRect(), q = target.getBoundingClientRect(); cur.style.opacity = 1; cur.style.transform = `translate(${q.left - r.left + q.width / 2}px,${q.top - r.top + q.height / 2}px)`; await W(650); const rp = document.createElement('i'); rp.className = 'bd-rip'; rp.style.left = (q.left - r.left + q.width / 2) + 'px'; rp.style.top = (q.top - r.top + q.height / 2) + 'px'; box.appendChild(rp); setTimeout(() => rp.remove(), 650); target.classList.add('hit'); await W(220); }

    /* ---------- vibe coding ---------- */
    function vibeHTML() {
      return `<div class="bd-grid"><div class="vs">
        <div class="vs-top"><span class="vs-dots"><i></i><i></i><i></i></span><b>Agentforce Vibes</b><span>client-health</span><span class="vs-org">${ic('shield', 12)} Org: dev sandbox</span></div>
        <div class="vs-main"><aside class="vs-tree"><small>EXPLORER</small><span class="vs-dir">${ic('folder', 12)} force-app</span><div class="vs-files"></div></aside>
          <div class="vs-ed"><div class="vs-tabs"></div><pre class="vs-code"><span class="vs-empty">Describe what you want to build →</span></pre>
            <div class="vs-prev" hidden><div class="vp-bar">${ic('play', 11)} Preview · Account: City of Brookhaven Water Utility</div><div class="vp-card"><div class="vp-h"><span class="vp-ic"></span><b>Client health</b><span class="vp-score"><b>82</b>/100</span></div>
              <div class="vp-gauge"><i style="--w:82%"></i></div><div class="vp-kp"><span><b>4</b>open cases</span><span><b>$186K</b>renewal Dec 22</span><span><b>Nov 28</b>last touch</span></div><button type="button" class="vp-btn">Log check-in</button><div class="vp-toast" hidden>${ic('tick', 12)} Check-in logged</div></div></div>
            <div class="vs-out"><b>OUTPUT</b><div class="vs-log"></div></div></div>
          <aside class="vs-chat"><div class="vc-h"><img src="assets/brand/agentforce_icon.png" alt=""><b>Agentforce</b><small>coding agent</small></div><div class="vc-body"></div><div class="vc-in"><span class="vc-q"></span><span class="vc-car"></span><span class="vc-send">${ic('up', 12, 2.6)}</span></div></aside></div>
        ${CUR}</div>
        <div class="bd-side"><span class="kicker">Vibe coding, for the enterprise</span><h3>Describe the app. Get working, tested code.</h3>
          <p>Agentforce Vibes is Salesforce’s AI coding environment. A coding agent reads your org, writes the Apex and Lightning components, writes the tests, and deploys them, inside the governance of the Salesforce Platform and Trust Layer.</p>
          <ul class="bd-pts"><li>${ic('tick', 13, 3)} Knows your org’s objects, fields and permissions</li><li>${ic('tick', 13, 3)} Writes tests and respects sharing by default</li><li>${ic('tick', 13, 3)} Builds Lightning components, Apex and React apps</li><li>${ic('tick', 13, 3)} Works in VS Code-compatible editors or the browser</li></ul>
          <div class="bd-badges"><span class="badge ga">Generally available</span><span class="bd-b">Free in Developer Edition orgs</span></div>
          <div class="row mt16"><button type="button" class="btn btn-glow btn-sm bd-go">${ic('play', 13)} Run the demo</button></div></div></div>`;
    }
    async function vibe() {
      const my = ++run, W = Wf(my); stage.innerHTML = vibeHTML(); stage.querySelector('.bd-go').onclick = () => vibe();
      const go = $('.bd-go'); go.disabled = true; go.innerHTML = `${ic('redo', 13)} Building…`;
      const body = $('.vc-body'), q = $('.vc-q'), files = $('.vs-files'), tabs = $('.vs-tabs'), code = $('.vs-code'), log = $('.vs-log');
      const say = (cls, html) => { const d = document.createElement('div'); d.className = 'vc-m ' + cls; d.innerHTML = html; body.appendChild(d); body.scrollTop = body.scrollHeight; return d; };
      const step = (t) => { const d = say('st', `<i class="sp"></i><span>${t}</span>`); return () => d.classList.add('ok'); };
      const out = (t, cls = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = t; log.appendChild(d); log.scrollTop = log.scrollHeight; };
      try {
        $('.vc-in').classList.add('typing'); await typeTo(q, VIBE_ASK, W, 1700); $('.vc-in').classList.remove('typing'); await W(250);
        say('me', VIBE_ASK); q.textContent = ''; await W(400);
        let done = step('Reading your org: Account, Case, Opportunity, Task'); await W(900); done();
        say('ai', 'Plan: one Apex controller (with sharing), one Lightning web component, and a test class. Writing it now.'); await W(500);
        code.innerHTML = '';
        for (const F of FILES) {
          const fi = document.createElement('span'); fi.className = 'vs-f new'; fi.innerHTML = `${ic('file', 11)} ${F.path.replace('classes/', 'classes / ').replace('lwc/clientHealth/', 'lwc / clientHealth / ')}`; files.appendChild(fi);
          tabs.querySelectorAll('span').forEach(t => t.classList.remove('on')); const tb = document.createElement('span'); tb.className = 'on'; tb.textContent = F.name; tabs.appendChild(tb);
          code.innerHTML = ''; const end = step(`Writing ${F.name}`);
          for (let i = 0; i < F.code.length; i++) { const ln = document.createElement('span'); ln.className = 'vs-ln'; ln.innerHTML = `<em>${i + 1}</em>${F.code[i] || ' '}`; code.appendChild(ln); code.scrollTop = code.scrollHeight; await W(F.code.length > 12 ? 70 : 95); }
          end(); await W(250);
        }
        done = step('Running 3 Apex tests'); out('Running tests…'); await W(900); out(`${ic('tick', 11, 3)} 3 of 3 tests passed · 94% code coverage`, 'ok'); done();
        done = step('Deploying to your dev sandbox'); out('Deploying 4 components…'); await W(900); out(`${ic('tick', 11, 3)} Deployed to dev sandbox · 0 errors`, 'ok'); done();
        say('ai', 'Done. The card is live on the Account page in your dev sandbox. Want me to add it to the Service console too?');
        await W(400); $('.vs-prev').hidden = false; await W(700);
        const btn = $('.vp-btn'); await point($('.vs'), btn, W); $('.vp-toast').hidden = false; out(`${ic('tick', 11, 3)} Task created: Client check-in`, 'ok');
        await W(600); $('.bd-cur').style.opacity = 0;
        go.disabled = false; go.innerHTML = `${ic('redo', 13)} Run it again`;
      } catch (e) { if (e !== STOP) console.error(e); }
    }

    /* ---------- MeshMesh in your org ---------- */
    const PHASES = [
      ['box', 'Data model', ['Created the Conflict Check object with 6 fields', 'Linked it to Lead and Account', 'Gave the intake team read and edit access']],
      ['flow', 'Automation', ['Built a flow that compares new parties with existing clients', 'Flags possible conflicts for review', 'Notifies the conflicts team in Slack']],
      ['bolt', 'Agent action', ['Added “Run conflict check” to the Client Intake Agent', 'Updated its instructions: check before booking']],
      ['flask', 'Test and verify', ['Ran 12 test scenarios: 12 passed', 'Opened the agent in the browser and ran a live intake']],
    ];
    function meshHTML() {
      return `<div class="bd-grid"><div class="mm">
        <div class="mm-top">${MESH(20)}<b>MeshMesh</b><span class="mm-env"><i></i>UAT sandbox</span><span class="mm-env pr"><i></i>Production · approval required</span></div>
        <div class="mm-main"><div class="mm-chat"><div class="mm-body"></div><div class="mm-in"><span class="mm-q"></span><span class="mm-car"></span><span class="mm-send">${ic('up', 12, 2.6)}</span></div></div>
          <div class="mm-work"><div class="mm-empty">${MESH(34)}<b>Brief it like a senior consultant.</b><span>It researches your org, proposes a plan, and only builds after you approve.</span></div></div></div>
        ${CUR}</div>
        <div class="bd-side"><span class="kicker">An AI agent in your org</span><h3>Brief it in plain English. Approve the plan. Watch it build.</h3>
          <p>MeshMesh works in your Salesforce org the way you’d brief a senior consultant. It researches what’s already there, proposes a phased plan, builds and tests in your sandbox, documents every change, and promotes to production only with your approval.</p>
          <ul class="bd-pts"><li>${ic('tick', 13, 3)} Sandbox first; production only with your approval</li><li>${ic('tick', 13, 3)} Checks what exists before it builds anything</li><li>${ic('tick', 13, 3)} Data model, Flow, Agentforce agents, Data 360, Marketing Cloud</li><li>${ic('tick', 13, 3)} Every change documented; save it as a reusable recipe</li></ul>
          <p class="bd-proof">${MESH(16)} This microsite, its film, and every change to the demo org behind it were built with MeshMesh, by conversation.</p>
          <div class="row mt16"><button type="button" class="btn btn-glow btn-sm bd-go">${ic('play', 13)} Run the demo</button></div></div></div>`;
    }
    async function mesh() {
      const my = ++run, W = Wf(my); stage.innerHTML = meshHTML(); stage.querySelector('.bd-go').onclick = () => mesh();
      const go = $('.bd-go'); go.disabled = true; go.innerHTML = `${ic('redo', 13)} Working…`;
      const body = $('.mm-body'), q = $('.mm-q'), work = $('.mm-work'), box = $('.mm');
      const say = (cls, html) => { const d = document.createElement('div'); d.className = 'mm-m ' + cls; d.innerHTML = cls === 'ai' ? `${MESH(16)}<div>${html}</div>` : html; body.appendChild(d); body.scrollTop = body.scrollHeight; return d; };
      try {
        $('.mm-in').classList.add('typing'); await typeTo(q, MM_ASK, W, 1900); $('.mm-in').classList.remove('typing'); await W(250);
        say('me', MM_ASK); q.textContent = ''; await W(350);
        const r = say('ai', 'I’ll work in your <b>UAT sandbox</b>. First, a look at what’s already there.<div class="mm-res"></div>'); const res = r.querySelector('.mm-res');
        for (const t of ['Found the Client Intake Agent (6 subagents)', 'Found 2 existing flows on Lead; none check conflicts', 'Checked who can see Lead and Account data']) { const d = document.createElement('span'); d.innerHTML = `${ic('search', 11)} ${t}`; res.appendChild(d); body.scrollTop = body.scrollHeight; await W(520); }
        await W(300);
        work.innerHTML = `<div class="mm-plan"><div class="mm-ph"><b>Plan: conflict checking for intake</b><span>4 phases · UAT sandbox</span></div>${PHASES.map((p, i) => `<div class="mm-phase" data-p="${i}"><span class="mm-pi">${ic(p[0], 14)}</span><div><b>${i + 1}. ${p[1]}</b><div class="mm-items">${p[2].map(t => `<span>${t}</span>`).join('')}</div><i class="mm-bar"><i></i></i></div><span class="mm-st">Planned</span></div>`).join('')}<div class="mm-acts"><button type="button" class="mm-btn pri" data-ap>Approve plan</button><button type="button" class="mm-btn">Edit</button></div></div>`;
        say('ai', 'Here’s my plan. Nothing changes until you approve it.'); await W(900);
        await point(box, work.querySelector('[data-ap]'), W); work.querySelector('.mm-acts').innerHTML = `<span class="mm-ok">${ic('tick', 12, 3)} Approved by Eric Dalton</span>`; say('me sm', 'Approved.'); await W(300);
        for (let i = 0; i < PHASES.length; i++) {
          const ph = work.querySelector(`[data-p="${i}"]`); ph.classList.add('run'); work.scrollTo({ top: Math.max(0, ph.offsetTop - 60), behavior: 'smooth' }); ph.querySelector('.mm-st').textContent = 'Building';
          const items = ph.querySelectorAll('.mm-items span'); for (let j = 0; j < items.length; j++) { items[j].classList.add('on'); ph.querySelector('.mm-bar i').style.width = ((j + 1) / items.length * 100) + '%'; await W(560); }
          ph.classList.replace('run', 'ok'); ph.querySelector('.mm-st').innerHTML = `${ic('tick', 11, 3)} Done`; await W(200);
        }
        say('ai', 'All four phases are done in UAT. 12 of 12 test scenarios passed, and I verified a live intake in the browser.');
        work.insertAdjacentHTML('beforeend', `<div class="mm-rep"><div class="mm-rh">${ic('doc', 14)}<b>What changed in UAT</b><span>Report</span></div><div class="mm-kp"><span><b>9</b>components</span><span><b>12/12</b>tests passed</span><span><b>0</b>existing changed</span></div><div class="mm-acts"><button type="button" class="mm-btn pri" data-pr>${ic('rocket', 12)} Promote to production</button><button type="button" class="mm-btn">${ic('book', 12)} Save as recipe</button></div></div>`);
        work.scrollTop = work.scrollHeight; await W(900);
        await point(box, work.querySelector('[data-pr]'), W);
        work.querySelector('.mm-rep .mm-acts').innerHTML = `<span class="mm-ok amb">${ic('shield', 12)} Sent to your release manager for approval</span>`;
        say('ai', 'Production is protected: I’ve packaged the same 9 components and sent them for approval. I’ll deploy the moment it’s approved, and log every change.');
        $('.bd-cur').style.opacity = 0;
        go.disabled = false; go.innerHTML = `${ic('redo', 13)} Run it again`;
      } catch (e) { if (e !== STOP) console.error(e); }
    }
    let started = false;
    new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting && !started) { started = true; show(cur, true); } }), { rootMargin: '-25% 0px -40% 0px' }).observe(root);
    show('vibe');
  }
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-build]').forEach(mount));
})();
