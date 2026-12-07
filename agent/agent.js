// RemConnect Agent portal — static prototype in the admin design system.
// Figures mirror the live agent dashboard; anything you "do" here is simulated and resets on reload.
(function () {
  const KEY = 'rc-agent-session';
  let session = null;
  try { session = JSON.parse(sessionStorage.getItem(KEY) || localStorage.getItem(KEY)); } catch (e) {}
  session = session || { name: 'Mikias', email: 'agent@example.com' };
  const first = (session.name || 'Agent').split(' ')[0];

  /* ---------- icons ---------- */
  const P = {
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>', brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',
    cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>', clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>', out: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l-5-5 5-5M5 12h11"/>',
    chevs: '<path d="m11 17-5-5 5-5M18 17l-5-5 5-5"/>', bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', play: '<path d="M7 4v16l13-8z"/>', lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', down: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>', up: '<path d="M12 20V8M7 13l5-5 5 5M5 4h14"/>',
    gauge: '<path d="M4 16a8 8 0 1 1 16 0"/><path d="m12 16 4-5"/>', pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m14 6 4 4"/>'
  };
  const ic = (n, s) => `<svg class="icon" viewBox="0 0 24 24"${s ? ` style="width:${s}px;height:${s}px"` : ''}>${P[n] || ''}</svg>`;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- agent data (from the live agent dashboard) ---------- */
  const A = {
    name: first, role: 'Lead Generation Specialist', city: 'Addis Ababa', since: 'Nov 23, 2026', email: session.email,
    profilePct: 100, testsToday: 1, testsGoal: 4, twofa: false, roleRequest: null,
    lastTest: { down: 18.4, up: 9.6, ping: 142 }
  };
  const ASSESS = [
    { id: 1, t: 'The Remote Work Fundamentals Assessment', q: 5, pm: 80, state: 'todo' },
    { id: 2, t: 'Coaching for sales', q: 5, pm: 75, state: 'todo' },
    { id: 3, t: 'Backend engineer', q: 6, pm: 50, state: 'todo' },
    { id: 4, t: 'Sales Development Representative (SDR) Assessment', q: 3, pm: 65, state: 'todo' }
  ];
  const COURSES = [
    { id: 1, t: 'Remote Ready: Succeeding in Outsourced Client Roles', mod: 5, lv: 'Beginner', img: '../assets/hero.webp', pct: 0 },
    { id: 2, t: 'Getting Started with REM', mod: 4, lv: 'Beginner', img: '../assets/roles-team.webp', pct: 0 },
    { id: 3, t: 'Inside Sales Representative', mod: 2, lv: 'Advanced', img: '../assets/hero-ai.webp', pct: 0 },
    { id: 4, t: 'Sales Development Representative (SDR)', mod: 3, lv: 'Intermediate', img: '../assets/cta-ai.webp', pct: 0 },
    { id: 5, t: 'Back-office Operations Basics', mod: 3, lv: 'Beginner', img: '../assets/track-backoffice.webp', pct: 0 }
  ];
  const HISTORY = [['Mon', 3, 21.2], ['Tue', 4, 19.8], ['Wed', 2, 6.4], ['Thu', 4, 17.9], ['Fri', 3, 22.5], ['Sat', 1, 15.1], ['Today', 1, 18.4]];
  const ROLES = ['Customer Support', 'Technical Support', 'Virtual Assistant', 'Sales Development Representative (SDR)', 'Inside Sales Representative', 'Executive Virtual Assistant (EVA)', 'Lead Generation Specialist'];

  /* ---------- navigation ---------- */
  const TABS = [['home', 'Home'], ['profile', 'Profile'], ['assessments', 'Assessments'], ['training', 'Learning'], ['connection', 'Network']];
  const SIDE = [
    ['Workspace', [['home', 'Dashboard', 'home'], ['opps', 'Opportunities', 'brief']]],
    ['Grow', [['training', 'Training & courses', 'cap'], ['assessments', 'Assessments', 'clip'], ['certs', 'Certifications', 'award']]],
    ['You', [['profile', 'My profile', 'user'], ['connection', 'My connection', 'globe'], ['rolechange', 'Role change', 'swap'], ['security', 'Security', 'shield']]]
  ];
  const TITLES = {}; SIDE.forEach(g => g[1].forEach(([id, l]) => { TITLES[id] = l; }));
  const lbl = t => `<span class="lbl">${t}</span>`;
  document.getElementById('mainNav').innerHTML = TABS.map(([id, l]) => `<a href="#${id}" data-view="${id}">${l}</a>`).join('');
  document.getElementById('rail').innerHTML = `
    <div class="rail-group toggle-group">
      <button class="round theme-switch" id="themeSwitch" role="switch" aria-checked="false" data-tip="Dark mode" aria-label="Dark mode"><span class="ts-icon">${ic('moon')}</span>${lbl('Dark mode')}<span class="ts-track" aria-hidden="true"><i></i></span></button>
    </div>
    <div class="rail-group grow">${SIDE.map(([g, items], gi) => (gi ? '<span class="rail-sep"></span>' : '') + `<span class="rail-h">${g}</span>` +
      items.map(([id, t, i]) => `<a class="round" href="#${id}" data-side="${id}" data-tip="${t}" aria-label="${t}">${ic(i)}${lbl(t)}</a>`).join('')).join('')}</div>
    <div class="rail-group signout-group"><button class="round" id="railOut" data-tip="Sign out" aria-label="Sign out">${ic('out')}${lbl('Sign out')}</button></div>
    <button type="button" class="collapse-row" id="railToggle" data-tip="Open sidebar" aria-label="Open sidebar" aria-expanded="false"><span class="cr-ic">${ic('chevs')}</span><span class="lbl">Collapse sidebar</span></button>`;
  document.getElementById('userName').textContent = A.name;
  document.getElementById('userInitial').textContent = A.name[0].toUpperCase();
  document.getElementById('userRole').textContent = A.role;

  /* ---------- building blocks ---------- */
  const tile = (label, v, icon, sub, c, hero) => `<div class="stat-tab ${hero ? 'on' : ''}" style="--c:${c || 'var(--blue)'};cursor:default"><span class="h">${label}<span class="i">${ic(icon, 15)}</span></span><span class="v">${v}</span><span class="s">${sub}</span></div>`;
  const box = (title, sub, body, side = '') => `<section class="box"><div class="box-h"><div><h3>${title}</h3>${sub ? `<p>${sub}</p>` : ''}</div>${side}</div>${body}</section>`;
  const link = (href, t) => `<a class="tag-pill" href="${href}" style="--c:var(--blue)"><i></i>${t}</a>`;
  const head = (eyebrow, title, sub, actions = '') => `<div class="sc-head"><div class="greet"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1>${sub ? `<p class="meta-line">${sub}</p>` : ''}</div>${actions ? `<div class="sc-actions">${actions}</div>` : ''}</div>`;
  const state = s => s === 'done' ? '<span class="state done">Passed</span>' : s === 'prog' ? '<span class="state prog">In progress</span>' : '<span class="state">To take</span>';
  function gauge(pct, label) {
    const r = 80, len = Math.PI * r, val = pct / 100 * len;
    return `<div class="gauge"><svg viewBox="0 0 200 112" aria-hidden="true"><defs><linearGradient id="agg" x1="0" x2="1"><stop offset="0" stop-color="#0d4bb4"/><stop offset="1" stop-color="#60a5fa"/></linearGradient></defs>
      <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="var(--line)" stroke-width="18" stroke-linecap="round"/>
      <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="url(#agg)" stroke-width="18" stroke-linecap="round" stroke-dasharray="${val} ${len}"/></svg>
      <div class="gauge-c"><b>${pct}%</b><small>${label}</small></div></div>`;
  }
  const passed = () => ASSESS.filter(a => a.state === 'done').length;
  const coursesDone = () => COURSES.filter(c => c.pct >= 100).length;
  const started = () => COURSES.filter(c => c.pct > 0).length;
  const avgProg = () => Math.round(COURSES.filter(c => c.pct > 0).reduce((s, c) => s + c.pct, 0) / Math.max(1, started()));

  /* ---------- screens ---------- */
  function speedBanner() {
    const dots = Array.from({ length: A.testsGoal }, (_, i) => `<i class="${i < A.testsToday ? 'on' : ''}"></i>`).join('');
    const left = Math.max(0, A.testsGoal - A.testsToday);
    return `<div class="speed" id="speed"><span class="sp-ic">${ic('bolt', 20)}</span>
      <div><b>Today’s speed tests: ${A.testsToday} of ${A.testsGoal} <span class="sp-dots" aria-hidden="true">${dots}</span></b>
      <small>${left ? `${left} more today to stay on track. Testing 3–4 times a day builds the connection record clients are matched on.` : 'All done for today — your connection record is up to date.'}</small></div>
      <button type="button" class="btn-pill sc-btn" data-a="run-test" ${left ? '' : 'disabled'}>${left ? 'Run a test' : 'Done today'} ${ic('arrow', 14)}</button></div>`;
  }
  function home() {
    const todo = ASSESS.length - passed();
    return `<div class="sc-head"><div class="ag-hello"><span class="big-av">${esc(A.name[0])}</span><div class="greet"><p class="eyebrow">Your dashboard</p><h1>Welcome back, ${esc(A.name)}</h1><p class="meta-line">${esc(A.city)} · Member since ${A.since}</p></div></div></div>
      ${speedBanner()}
      ${todo ? `<div class="attn"><a href="#assessments"><span class="n">${todo}</span><span><b>Assessment${todo > 1 ? 's' : ''} you still need to pass</b><small>Passing them makes you bench-ready for opportunities</small></span><span class="go">Open →</span></a></div>` : ''}
      <div class="stat-tabs" style="--n:4">
        ${tile('Profile', A.profilePct + '%', 'user', 'Complete', 'var(--blue)', true)}
        ${tile('Assessments', `${passed()} / ${ASSESS.length}`, 'clip', todo ? `${todo} still to pass` : 'All passed', '#c27c0e')}
        ${tile('Courses done', `${coursesDone()} / ${started()}`, 'cap', `${avgProg()}% average progress`, 'var(--blue)')}
        ${tile('Certificates', coursesDone(), 'award', `${COURSES.length - started()} courses not started`, '#1b9d75')}
      </div>
      <div class="row r2">
        ${box('Profile completion', 'Every step is done — nothing is holding your profile back.', gauge(A.profilePct, 'complete'), link('#profile', 'Open'))}
        ${box('Assessment progress', `${passed()} of ${ASSESS.length} passed`, `<div class="ag-list">${ASSESS.map(a => `<div class="ag-row" data-sr="home" data-text="${esc(a.t.toLowerCase())}"><span class="ai">${ic('clip', 16)}</span><div><b>${esc(a.t)}</b><small>${a.q} questions · pass mark ${a.pm}%</small></div>${state(a.state)}</div>`).join('')}</div>`, link('#assessments', 'Open'))}
      </div>
      ${box('Your learning', `${COURSES.length - started()} courses not started`, `<div class="course-grid">${COURSES.slice(0, 2).map(courseCard).join('')}</div>`, link('#training', 'All courses'))}`;
  }
  function courseCard(c) {
    const st = c.pct >= 100 ? 'done' : c.pct > 0 ? 'prog' : '';
    return `<article class="course-card" data-sr="courses" data-text="${esc(c.t.toLowerCase())}"><div class="cov"><img src="${c.img}" alt="">${st === 'done' ? '<span class="st-pill green">Completed</span>' : st === 'prog' ? '<span class="st-pill">In progress</span>' : '<span class="st-pill gray">Not started</span>'}</div>
      <div class="cb2"><h3>${esc(c.t)}</h3><div class="tags"><span class="lv">${c.lv}</span><span>${c.mod} modules</span></div>
        <div class="bank-card" style="padding:0;box-shadow:none;background:none;gap:6px"><div class="pm"><span>Progress</span><span>${c.pct}%</span></div><div class="bar"><i style="width:${c.pct}%"></i></div></div>
        <div class="cf"><span>${c.pct >= 100 ? 'Certificate earned' : c.pct ? `${Math.round(c.pct / 100 * c.mod)} of ${c.mod} modules` : 'Not started yet'}</span>
        ${c.pct >= 100 ? '<span class="state done">Done</span>' : `<button type="button" class="btn-pill primary sc-btn" style="min-height:34px;padding:0 14px" data-a="course" data-id="${c.id}">${c.pct ? 'Continue' : 'Start'} ${ic('play', 12)}</button>`}</div></div></article>`;
  }
  function training() {
    return head('Grow', 'Training & courses', `${COURSES.length} courses assigned to you · ${coursesDone()} completed`) +
      `<div class="info" style="margin-bottom:16px">${ic('cap', 16)}<span>Finish a course to earn its certificate. In this prototype each <b>Continue</b> moves you one step forward.</span></div>
      <div class="course-grid">${COURSES.map(courseCard).join('')}</div>`;
  }
  function assessments() {
    return head('Grow', 'Assessments', `${passed()} of ${ASSESS.length} passed · pass all to become bench-ready`) +
      `<div class="bank-grid">${ASSESS.map(a => `<div class="bank-card" data-sr="assess" data-text="${esc(a.t.toLowerCase())}">
        <div class="bh"><span class="ai">${ic('clip')}</span><div style="min-width:0"><h3>${esc(a.t)}</h3><div class="scope">${a.q} questions · no time limit</div></div></div>
        <div class="bank-stats"><div><b>${a.q}</b><small>Questions</small></div><div><b>${a.pm}%</b><small>Pass mark</small></div><div><b>${a.state === 'done' ? '✓' : '—'}</b><small>Your score</small></div></div>
        <div class="bf">${state(a.state)}${a.state === 'done' ? '' : `<button type="button" class="btn-pill ${a.state === 'prog' ? 'outline' : 'primary'} sc-btn" style="min-height:36px" data-a="assess" data-id="${a.id}">${a.state === 'prog' ? 'Resume' : 'Start'} ${ic('arrow', 13)}</button>`}</div></div>`).join('')}</div>`;
  }
  function certs() {
    const earned = COURSES.filter(c => c.pct >= 100);
    return head('Grow', 'Certifications', `${earned.length} earned`) + (earned.length
      ? `<div class="fcards" style="overflow:visible;flex-wrap:wrap">${earned.map((c, i) => `<div class="fcard ${i % 2 ? 'blue' : 'dark'}" style="flex:0 0 320px"><div class="ft"><span class="badge2">Certified</span>${ic('award', 18)}</div><div><div class="fl">${esc(A.name)}</div><div class="fv" style="font-size:20px">${esc(c.t)}</div><div class="fm"><span>Issued<b>Today</b></span><span>Modules<b>${c.mod}</b></span><span>Level<b>${c.lv}</b></span></div></div></div>`).join('')}</div>`
      : `<div class="row r2"><div class="cert-lock"><span class="lock-badge">${ic('lock', 14)} Locked</span><div><small>RemConnect certificate</small><h3>Your first certificate</h3><p>Finish any course to unlock it. Certificates carry to every placement you take.</p></div></div>
         ${box('How to earn one', '', `<ol class="unlock"><li><span><b>Start a course</b><small>Remote Ready is a good first pick</small></span><a class="tag-pill" href="#training" style="--c:var(--blue)"><i></i>Courses</a></li><li><span><b>Finish every module</b><small>Your progress saves as you go</small></span></li><li><span><b>Certificate issued</b><small>It appears here and on your profile</small></span></li></ol>`)}</div>`);
  }
  function opps() {
    const steps = [['Complete your profile', `${A.profilePct}% done`, A.profilePct >= 100], ['Pass your assessments', `${passed()} of ${ASSESS.length} passed`, passed() === ASSESS.length], ['Finish a course', `${coursesDone()} completed`, coursesDone() > 0], ['Keep your connection healthy', `${A.testsToday} of ${A.testsGoal} tests today`, A.testsToday >= 3]];
    const done = steps.filter(s => s[2]).length;
    return head('Workspace', 'Opportunities', 'Client roles you’re matched with appear here') +
      `<div class="row r21"><section class="box"><div class="empty-box" style="box-shadow:none;padding:36px 12px">${ic('brief')}<b style="display:block;color:var(--text);font-size:15px;margin-bottom:4px">No opportunities yet</b>Once you’re bench-ready, client roles that match your profile land here — accept one and preboarding unlocks.</div></section>
       ${box('Become bench-ready', `${done} of ${steps.length} done`, `<ol class="unlock">${steps.map(([t, s, ok]) => `<li class="${ok ? 'ok' : ''}"><span><b>${t}</b><small>${s}</small></span></li>`).join('')}</ol>`)}</div>`;
  }
  function profile() {
    return head('You', 'My profile', 'How recruiters and clients see you') +
      `<div class="row r21"><section class="box prof-hero" style="padding:0;overflow:hidden"><div class="prof-banner"></div><div class="prof-body"><div class="prof-av" style="font:800 30px Manrope,sans-serif;color:var(--navy)">${esc(A.name[0])}</div>
         <div class="prof-id"><h2>${esc(A.name)}</h2><p>${esc(A.role)} · ${esc(A.city)}</p><div class="chips-row"><span class="st-pill green">Profile ${A.profilePct}%</span><span class="st-pill">Agent</span><span class="st-pill ${passed() === ASSESS.length ? 'green' : 'amber'}">${passed() === ASSESS.length ? 'Bench-ready' : 'In training'}</span></div></div>
         <button type="button" class="btn-pill outline sc-btn" data-a="edit-profile">${ic('edit', 14)} Edit</button></div>
         <div style="padding:0 22px 22px"><div class="kv-list"><div><span>Email</span><b>${esc(A.email)}</b></div><div><span>Primary role</span><b>${esc(A.role)}</b></div><div><span>City</span><b>${esc(A.city)}</b></div><div><span>Member since</span><b>${A.since}</b></div></div></div></section>
       ${box('Profile strength', 'Every step is done', gauge(A.profilePct, 'complete'))}</div>`;
  }
  function connection() {
    const max = Math.max(...HISTORY.map(h => h[2]));
    return head('You', 'My connection', 'Your speed tests while clocked in') + speedBanner() +
      `<div class="stat-tabs" style="--n:3">${tile('Download', `${A.lastTest.down}<small style="font-size:14px;opacity:.7"> Mbps</small>`, 'down', 'Last test', 'var(--blue)', true)}${tile('Upload', `${A.lastTest.up}<small style="font-size:14px;opacity:.7"> Mbps</small>`, 'up', 'Last test', '#1b9d75')}${tile('Ping', `${A.lastTest.ping}<small style="font-size:14px;opacity:.7"> ms</small>`, 'gauge', A.lastTest.ping > 150 ? 'A bit high — try a wired connection' : 'Good for calls', A.lastTest.ping > 150 ? '#c27c0e' : '#1b9d75')}</div>
      ${box('Last 7 days', 'Average download per day · sample history', `<div class="sp-hist">${HISTORY.map(([d, n, v]) => `<div class="${v < 10 ? 'bad' : ''}" style="height:${v / max * 100}%" data-tip="${d}: ${v} Mbps · ${n} test${n > 1 ? 's' : ''}"><span>${d}</span></div>`).join('')}</div><p class="note2">Red days were under 10 Mbps — clients look for a steady 10 Mbps or more.</p>`)}`;
  }
  function rolechange() {
    const r = A.roleRequest;
    return head('You', 'Role change', 'Ask to switch your primary role') +
      `<div class="row r2">${box('Current role', '', `<div class="ag-row"><span class="ai">${ic('brief', 16)}</span><div><b>${esc(A.role)}</b><small>Your primary role for matching</small></div><span class="state done">Active</span></div>`)}
       ${r ? box('Your request', 'A recruiter reviews requests within a few days', `<div class="ag-row"><span class="ai">${ic('swap', 16)}</span><div><b>${esc(A.role)} → ${esc(r.to)}</b><small>${esc(r.why)}</small></div><span class="state prog">Awaiting review</span></div><div style="margin-top:12px"><button type="button" class="btn-pill outline sc-btn" data-a="cancel-role">Withdraw request</button></div>`)
           : box('Request a change', 'Tell us which role fits you better and why', `<form id="roleForm" onsubmit="return false" style="display:grid;gap:12px"><label class="fld"><span>New role</span><select name="to">${ROLES.filter(x => x !== A.role).map(x => `<option>${esc(x)}</option>`).join('')}</select></label><label class="fld"><span>Why this role?</span><textarea name="why" placeholder="Your strengths and experience for this role…"></textarea></label><button type="button" class="btn-pill primary sc-btn" data-a="send-role" style="justify-self:start">Send request ${ic('arrow', 13)}</button><p class="msg" id="roleMsg" style="color:#d64545;font-size:12.5px;margin:0"></p></form>`)}</div>`;
  }
  function security() {
    return head('You', 'Security', 'Keep your agent account safe') +
      `<div class="sc-stack" style="max-width:900px"><section class="box sec-card"><span class="sec-ico ${A.twofa ? 'ok' : 'warn'}">${ic('lock', 20)}</span><div><h3>Two-factor authentication</h3><p>Ask for a code from your phone as well as your password.</p><div style="margin-top:14px"><button type="button" class="btn-pill ${A.twofa ? 'outline' : 'primary'} sc-btn" data-a="twofa">${A.twofa ? 'Turn off' : 'Turn on two-factor'}</button></div></div><span class="st-pill ${A.twofa ? 'green' : 'gray'}">${A.twofa ? 'On' : 'Off'}</span></section>
       <section class="box sec-card"><span class="sec-ico">${ic('key', 20)}</span><div><h3>Password</h3><p>Changing it signs you out on other devices.</p><div style="margin-top:14px"><button type="button" class="btn-pill outline sc-btn" data-a="password">Change password</button></div></div><span></span></section></div>`;
  }
  const VIEWS = { home, opps, training, assessments, certs, profile, connection, rolechange, security };

  /* ---------- modal (shares the admin dialog styles) ---------- */
  let modalEl;
  function modal(title, body, label, onOk) {
    if (!modalEl) { modalEl = document.createElement('div'); modalEl.className = 'sc-modal'; document.body.appendChild(modalEl); modalEl.addEventListener('click', e => { if (e.target === modalEl || e.target.closest('[data-close]')) modalEl.classList.remove('open'); }); }
    modalEl.innerHTML = `<form class="sc-dialog" role="dialog" aria-modal="true" aria-label="${esc(title)}" novalidate><div class="sc-dh"><h3>${title}</h3><button type="button" class="round" data-close aria-label="Close">${ic('x', 16)}</button></div>${body}<p class="sc-err" role="alert"></p><div class="sc-df"><button type="button" class="btn-pill ghost sc-btn" data-close>Cancel</button><button class="btn-pill primary sc-btn">${label}</button></div></form>`;
    modalEl.classList.add('open');
    const f = modalEl.querySelector('form');
    f.addEventListener('submit', e => { e.preventDefault(); const r = onOk(Object.fromEntries(new FormData(f)), f); if (typeof r === 'string') f.querySelector('.sc-err').textContent = r; else modalEl.classList.remove('open'); });
    setTimeout(() => f.querySelector('input,textarea,select')?.focus(), 30);
  }

  /* ---------- router ---------- */
  const content = document.getElementById('content');
  function render() {
    const v = (location.hash || '#home').slice(1), id = VIEWS[v] ? v : 'home';
    document.querySelectorAll('#mainNav [data-view]').forEach(a => a.classList.toggle('on', a.dataset.view === id));
    document.querySelectorAll('[data-side]').forEach(a => a.classList.toggle('on', a.dataset.side === id));
    document.title = `${TITLES[id] || 'Dashboard'} — RemConnect Agent`;
    content.innerHTML = VIEWS[id]();
  }
  addEventListener('hashchange', () => { render(); content.scrollTop = 0; });

  /* ---------- actions ---------- */
  function runTest() {
    const box = document.getElementById('speed'); if (!box || A.testsToday >= A.testsGoal) return;
    box.classList.add('testing'); const b = box.querySelector('[data-a="run-test"]'); b.disabled = true; b.innerHTML = 'Testing…';
    box.querySelector('small').textContent = 'Measuring download, upload and ping — this takes about ten seconds on the live site.';
    setTimeout(() => {
      A.testsToday++; A.lastTest = { down: +(14 + Math.random() * 12).toFixed(1), up: +(7 + Math.random() * 6).toFixed(1), ping: Math.round(110 + Math.random() * 60) };
      HISTORY[HISTORY.length - 1][1] = A.testsToday; HISTORY[HISTORY.length - 1][2] = A.lastTest.down;
      toast(`Test ${A.testsToday} of ${A.testsGoal}: ${A.lastTest.down} Mbps down · ${A.lastTest.ping} ms (simulated)`); render();
    }, 1600);
  }
  content.addEventListener('click', e => {
    const el = e.target.closest('[data-a]'); if (!el) return;
    const a = el.dataset.a, id = +el.dataset.id;
    if (a === 'run-test') runTest();
    if (a === 'course') { const c = COURSES.find(x => x.id === id); c.pct = Math.min(100, c.pct + Math.ceil(100 / c.mod)); toast(c.pct >= 100 ? `Course complete — certificate earned!` : `${c.t}: ${c.pct}%`); render(); }
    if (a === 'assess') {
      const x = ASSESS.find(y => y.id === id);
      modal(esc(x.t), `<p style="margin:0;color:var(--muted);font-size:14px;line-height:1.6">${x.q} questions · pass mark ${x.pm}% · no time limit.<br>You can pause and resume any time.</p><div class="info">${ic('clip', 16)}<span>The question screens run in the live app. Here, starting marks it <b>In progress</b>.</span></div>`, x.state === 'prog' ? 'Resume' : 'Begin assessment',
        () => { x.state = 'prog'; toast('Assessment started (prototype)'); render(); });
    }
    if (a === 'edit-profile') modal('Edit profile', `<label class="fld"><span>City</span><input name="city" value="${esc(A.city)}"></label>`, 'Save', fd => { if (!fd.city.trim()) return 'Enter your city.'; A.city = fd.city.trim(); toast('Profile saved'); render(); });
    if (a === 'send-role') { const f = document.getElementById('roleForm'); if (f.why.value.trim().length < 10) { document.getElementById('roleMsg').textContent = 'Add a sentence or two about why.'; return; } A.roleRequest = { to: f.to.value, why: f.why.value.trim() }; toast('Role change request sent'); render(); }
    if (a === 'cancel-role') { A.roleRequest = null; toast('Request withdrawn'); render(); }
    if (a === 'twofa') { A.twofa = !A.twofa; toast(A.twofa ? 'Two-factor turned on (prototype)' : 'Two-factor turned off'); render(); }
    if (a === 'password') modal('Change password', `<label class="fld"><span>New password</span><input name="pw" type="password" autocomplete="new-password" placeholder="8+ characters, with a number"></label>`, 'Update', fd => { if (fd.pw.length < 8 || !/\d/.test(fd.pw)) return 'Use 8+ characters with at least one number.'; toast('Password updated (prototype — nothing stored)'); });
  });

  // search palette (shared with the admin) + shortcuts
  const openSearch = () => window.RC_SEARCH && RC_SEARCH.open();
  document.getElementById('searchBtn').addEventListener('click', openSearch);
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); } if (e.key === 'Escape') modalEl?.classList.remove('open'); });
  document.getElementById('bell').addEventListener('click', () => toast(`${ASSESS.length - passed()} assessments waiting for you`));
  document.getElementById('helpBtn').addEventListener('click', () => toast('Need help? Email apply@remconnect.io'));

  // user menu, theme, sidebar, sign out
  document.addEventListener('click', e => {
    const pill = document.getElementById('userPill');
    if (pill.contains(e.target) && !e.target.closest('.user-menu')) document.getElementById('userMenu').classList.toggle('open');
    else if (!pill.contains(e.target)) document.getElementById('userMenu').classList.remove('open');
  });
  const signOut = () => { try { sessionStorage.removeItem(KEY); localStorage.removeItem(KEY); } catch (e) {} location.href = '../apply.html?screen=login'; };
  document.getElementById('signOut').addEventListener('click', signOut);
  document.getElementById('railOut').addEventListener('click', signOut);
  function setTheme(t) {
    if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark'); else document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem('rc-admin-theme', t); } catch (e) {}
    const sw = document.getElementById('themeSwitch'), dark = t === 'dark';
    sw.setAttribute('aria-checked', dark); sw.classList.toggle('on', dark); sw.querySelector('.ts-icon').innerHTML = ic(dark ? 'sun' : 'moon');
    sw.dataset.tip = dark ? 'Light mode' : 'Dark mode';
  }
  document.getElementById('themeSwitch').addEventListener('click', () => setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));
  document.getElementById('themeToggle').addEventListener('click', () => setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));
  setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  const wrap = document.querySelector('.body-wrap'), railToggle = document.getElementById('railToggle');
  function setRail(open) { wrap.classList.toggle('rail-open', open); railToggle.setAttribute('aria-expanded', open); railToggle.setAttribute('aria-label', open ? 'Collapse sidebar' : 'Open sidebar'); railToggle.dataset.tip = open ? 'Collapse sidebar' : 'Open sidebar'; try { localStorage.setItem('rc-agent-rail', open ? 'open' : 'closed'); } catch (e) {} }
  railToggle.addEventListener('click', () => setRail(!wrap.classList.contains('rail-open')));
  let saved = null; try { saved = localStorage.getItem('rc-agent-rail'); } catch (e) {}
  setRail(saved === 'open');

  let tt;
  function toast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 2600); }

  render();
})();
