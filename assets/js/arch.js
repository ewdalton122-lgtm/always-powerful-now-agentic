/* Interactive Agentic Enterprise Architecture: 3D glass layers + talk track. */
(function () {
  const L = [
    { id: 'context', logos: ['snowflake', 'databricks', 'amazonwebservices', 'amazons3', 'microsoftazure', 'microsoftfabric', 'googlecloud', 'mulesoft', 'tableau'], n: 1, sys: 'System of context', name: 'Data 360', tag: 'Your data foundation',
      say: 'Every signal from across the business (CRM data, project data, financial data, email, field reports) unified in one place. Data 360 turns raw data into actionable intelligence for your AI agents.',
      chips: ['CDP', 'Federation', 'MuleSoft', 'Informatica', 'Tableau', 'Structured &amp; unstructured', 'Zero Copy', 'Real-time'],
      open: 'Any data lake or warehouse', openList: ['AWS', 'Snowflake', 'Databricks', 'Google Cloud', 'Microsoft Fabric'], mission: 'data', missionT: 'One view of every client' },
    { id: 'work', logos: ['salesforce', 'sap', 'oracle', 'workday', 'microsoft', 'adobe', 'google'], n: 2, sys: 'System of work', name: 'Customer 360', tag: 'Codified best practices',
      say: '26 years of Salesforce\'s codified best practices for how businesses run. Sales processes, service workflows, field operations: all pre-built and configurable.',
      chips: ['Sales', 'Service', 'Field Service', 'IT &amp; HR Service', 'Marketing', 'Commerce', 'Revenue', 'Industries'],
      open: 'Any app', openList: ['SAP', 'Oracle', 'Workday', 'Microsoft', 'Adobe', 'Google'], mission: 'setup', missionT: 'Change your org by asking' },
    { id: 'agency', logos: ['modelcontextprotocol', 'a2a'], n: 3, sys: 'System of agency', name: 'Agentforce', tag: 'Agents that take action',
      say: 'Where you build, deploy and manage AI agents that take action on your behalf across the business.',
      chips: ['Voice, web, mobile &amp; messaging', 'Agent Script', 'Builder', 'Observability', 'Orchestration'],
      open: 'Any agent', openList: ['MCP', 'Agent-to-agent (A2A)'], mission: 'agent', missionT: 'Build an agent by describing it' },
    { id: 'engagement', logos: ['slack', 'microsoftteams', 'microsoftcopilot', 'openai', 'claude'], n: 4, sys: 'System of engagement', name: 'Slack', tag: 'One workspace for everyone',
      say: 'It all comes together in Slack, where your people, your agents, your apps and your data are unified in a single workspace. And through AIforce, the same Salesforce shows up in Microsoft Copilot, Teams, ChatGPT and the other AI assistants your people already use.',
      chips: ['Slackbot', 'Canvas', 'Enterprise Search', 'Messaging &amp; huddles', 'Tableau viz &amp; data Q&amp;A'],
      open: 'Any workspace or AI assistant', openList: ['Microsoft Teams', 'Microsoft Copilot', 'ChatGPT', 'Mobile'], mission: 'anywhere', missionT: 'Salesforce wherever you work' },
  ];
  const TRUST = { name: 'Trust layer', say: 'Underneath every layer: the Einstein Trust Layer. Permissions, grounding, an audit trail and zero data retention with the model of your choice.', models: ['OpenAI', 'Google Gemini', 'Meta Llama', 'Mistral', 'Open source'], logos: ['openai', 'anthropic', 'googlegemini', 'meta', 'mistralai'] };

  const LOGO = (arr, cls = 'ag-logos') => `<span class="${cls}">${(arr || []).map(n => `<img src="assets/logos/${n}.svg" alt="" loading="lazy">`).join('')}</span>`;
  function mount(root) {
    const planes = L.map((l, i) => `<button class="ag-plane p${i}" data-l="${l.id}" style="--i:${i}" type="button" aria-label="${l.sys}: ${l.name}">
        <span class="ag-face"><span class="ag-grid"></span>${LOGO(l.logos)}<b>${l.name}</b><em>${l.tag}</em></span></button>`).join('');
    const labels = L.slice().reverse().map((l) => `<button class="ag-lbl" data-l="${l.id}" type="button"><span class="dot"></span><span class="ln"></span><span><small>${l.sys}</small><b>${l.name}</b></span></button>`).join('');
    root.innerHTML = `
      <div class="ag-stage">
        <div class="ag-3d"><div class="ag-stack"><div class="ag-plane trust" style="--i:-1"><span class="ag-face"><span class="ag-grid"></span>${LOGO(TRUST.logos)}<b>Trust layer</b></span></div>${planes}</div></div>
        <div class="ag-lbls">${labels}<div class="ag-lbl trust"><span class="dot"></span><span class="ln"></span><span><small>Underneath it all</small><b>Trust layer</b></span></div></div>
      </div>
      <div class="ag-ctl"><button class="btn btn-glow btn-sm ag-play" type="button">&#9654; Walk me through it</button><span class="small muted">or click any layer</span></div>
      <div class="ag-panel glass" aria-live="polite"></div>`;
    const panel = root.querySelector('.ag-panel');
    let cur = null, tour = null;
    function show(id, fromTour) {
      if (!fromTour && tour) { clearInterval(tour); tour = null; root.querySelector('.ag-play').innerHTML = '&#9654; Walk me through it'; }
      cur = id; root.classList.toggle('has-sel', !!id);
      root.querySelectorAll('[data-l]').forEach(e => e.classList.toggle('on', e.dataset.l === id));
      if (id === 'trust') {
        panel.innerHTML = `<span class="kicker">Underneath it all</span><h3 class="h3">${TRUST.name}</h3><p>${TRUST.say}</p><div class="ag-open"><span class="kicker">Open: any model</span>${LOGO(TRUST.logos, 'ag-plogos')}<div class="row">${TRUST.models.map(m => `<span class="chip">${m}</span>`).join('')}</div></div><a class="btn btn-ghost btn-sm mt16" href="trust.html">How trust works &rarr;</a>`;
        return;
      }
      const l = L.find(x => x.id === id);
      panel.innerHTML = `<div class="ag-ph"><span class="ag-num">${l.n}</span><div><span class="kicker">${l.sys}</span><h3 class="h3">${l.name}</h3></div></div>
        <p class="ag-say">&ldquo;${l.say}&rdquo;</p>
        <div class="row ag-chips">${l.chips.map(c => `<span class="chip">${c}</span>`).join('')}</div>
        <div class="ag-open"><span class="kicker">Open at this layer: ${l.open}</span>${LOGO(l.logos, 'ag-plogos')}<div class="row">${l.openList.map(c => `<span class="chip open">${c}</span>`).join('')}</div></div>
        <a class="btn btn-ghost btn-sm mt16" href="mission.html?id=${l.mission}">See it: ${l.missionT} &rarr;</a>`;
    }
    root.querySelectorAll('.ag-plane[data-l], .ag-lbl[data-l]').forEach(b => { b.addEventListener('click', () => show(b.dataset.l)); b.addEventListener('mouseenter', () => { if (!tour) root.querySelectorAll('.ag-plane').forEach(p => p.classList.toggle('hov', p.dataset.l === b.dataset.l)); }); b.addEventListener('mouseleave', () => root.querySelectorAll('.ag-plane').forEach(p => p.classList.remove('hov'))); });
    root.querySelectorAll('.trust').forEach(t => { t.style.cursor = 'pointer'; t.addEventListener('click', () => show('trust')); });
    root.querySelector('.ag-play').addEventListener('click', e => {
      if (tour) { clearInterval(tour); tour = null; e.currentTarget.innerHTML = '&#9654; Walk me through it'; return; }
      const seq = ['context', 'work', 'agency', 'engagement', 'trust']; let k = 0; show(seq[0], true);
      e.currentTarget.innerHTML = '&#10073;&#10073; Pause';
      tour = setInterval(() => { k++; if (k >= seq.length) { clearInterval(tour); tour = null; root.querySelector('.ag-play').innerHTML = '&#8635; Walk me through it again'; return; } show(seq[k], true); }, 6500);
    });
    // explode on scroll into view
    new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { root.classList.add('exploded'); } }), { threshold: .35 }).observe(root);
    show('context');
  }
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-arch]').forEach(mount));
})();
