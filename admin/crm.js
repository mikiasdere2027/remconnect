// RemConnect Admin — Lead pipeline (CRM). Prototype: sample prospects, in-memory only.
// Stages mirror the live Leads module: Pending → Video ready → Token sent → Watched, plus Qualified / Unqualified.
window.RC_CRM = function (h) {
  const { ui, toast, rerender, session } = h;
  const { esc, head, fld, sel, area, modal, confirmBox, drawer, closeDrawer } = ui;
  const XI = {
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    note: '<path d="M5 4h10l4 4v12H5z"/><path d="M15 4v4h4M8 13h8M8 17h5"/>',
    send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    drag: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
    board: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="10" rx="1.5"/><rect x="17" y="4" width="4" height="13" rx="1.5"/>'
  };
  const ic = (n, s) => XI[n] ? `<svg class="icon" viewBox="0 0 24 24"${s ? ` style="width:${s}px;height:${s}px"` : ''}>${XI[n]}</svg>` : ui.ic(n, s);

  const STAGES = [
    ['pending', 'New', '#f5b301'], ['video', 'Video ready', '#1674e8'], ['sent', 'Link sent', '#60a5fa'],
    ['watched', 'Watched', '#7c5cff'], ['qualified', 'Qualified', '#1b9d75'], ['unqualified', 'Unqualified', '#9aa8bd']
  ];
  const STAGE = Object.fromEntries(STAGES.map(([k, l, c], i) => [k, { label: l, color: c, i }]));
  const NEXT = { pending: ['video', 'Mark video ready', 'video'], video: ['sent', 'Send video link', 'send'], sent: ['watched', 'Mark as watched', 'eye'], watched: ['qualified', 'Qualify lead', 'check'] };
  const OWNERS = [session.name, 'Bezamariam D.', 'Eyob S.'];
  const SOURCES = ['Website form', 'Referral', 'LinkedIn', 'Event'];
  const ROLES = ['Customer Support', 'Technical Support', 'Sales Development', 'Virtual Assistant', 'Live Chat & Email', 'Back Office'];
  const DAY = 864e5, today = new Date(); today.setHours(0, 0, 0, 0);
  const at = d => new Date(today.getTime() + d * DAY);
  let uid = 500;

  const mk = (company, industry, country, contact, title, seats, role, source, stage, score, owner, nextIn, ageDays, note) => {
    const slug = company.toLowerCase().replace(/[^a-z]+/g, '');
    const L = { id: ++uid, company, industry, country, contact, title, email: `${contact.split(' ')[0].toLowerCase()}@${slug}.example`, phone: '+1 (555) 01' + String(uid).slice(-2) + '-' + String(1000 + uid * 7).slice(-4),
      seats, role, source, stage, score, owner, notes: [], tasks: [], activity: [] };
    L.activity.push({ t: at(-ageDays), text: `Lead created from ${source}` });
    if (STAGE[stage].i > 0) L.activity.push({ t: at(-Math.max(1, ageDays - 3)), text: `Moved to ${STAGE[stage].label}` });
    if (note) L.notes.push({ t: at(-Math.max(1, ageDays - 2)), by: owner, text: note });
    if (nextIn != null) L.tasks.push({ id: ++uid, text: stage === 'qualified' ? 'Send proposal and start date options' : stage === 'watched' ? 'Book a discovery call' : stage === 'sent' ? 'Check if the video was opened' : 'Record personalised intro video', due: at(nextIn), done: false });
    return L;
  };
  const LEADS = [
    mk('Brightpath SaaS', 'Software', 'United States', 'Morgan Lee', 'VP Customer Success', 10, 'Technical Support', 'LinkedIn', 'pending', 62, OWNERS[0], 0, 3, 'Needs 24/7 tier-1 coverage for a product launch in Q1.'),
    mk('Harborline Logistics', 'Logistics', 'United Kingdom', 'Priya Shah', 'Operations Manager', 6, 'Back Office', 'Referral', 'pending', 48, OWNERS[1], 2, 2),
    mk('Kestrel Insurance', 'Insurance', 'Canada', 'Sam Okafor', 'Head of Claims', 8, 'Customer Support', 'Website form', 'video', 71, OWNERS[0], 1, 6, 'Prefers agents with phone experience; asked about US time zones.'),
    mk('Orbit Telecom', 'Telecom', 'United Arab Emirates', 'Lina Haddad', 'Support Director', 15, 'Live Chat & Email', 'Event', 'video', 58, OWNERS[2], -1, 9),
    mk('Nimbus Fintech', 'Fintech', 'Germany', 'Jonas Weber', 'COO', 5, 'Sales Development', 'Referral', 'sent', 77, OWNERS[0], -2, 11, 'Warm intro from an existing client. Budget approved for 5 SDRs.'),
    mk('Cedarpoint Health', 'Healthcare', 'United States', 'Ava Martinez', 'Patient Services Lead', 4, 'Back Office', 'Website form', 'sent', 54, OWNERS[1], 3, 8),
    mk('Bluewave Travel', 'Travel', 'Australia', 'Noah Clarke', 'Customer Experience Manager', 9, 'Customer Support', 'LinkedIn', 'watched', 81, OWNERS[2], 1, 14, 'Watched the video twice. Wants weekend coverage.'),
    mk('Summit Retail', 'E-commerce', 'United States', 'Grace Kim', 'Head of Support', 5, 'Virtual Assistant', 'Website form', 'watched', 66, OWNERS[0], 4, 12),
    mk('Granite Home Services', 'Home services', 'Canada', 'Ethan Brooks', 'Founder', 12, 'Customer Support', 'Referral', 'qualified', 92, OWNERS[0], 2, 21, 'Ready to start with 6 agents, scaling to 12 in 60 days.'),
    mk('Atlas Freight', 'Logistics', 'Netherlands', 'Sofia Jansen', 'Customer Service Lead', 4, 'Live Chat & Email', 'Event', 'qualified', 88, OWNERS[1], 5, 18),
    mk('Pixel Arcade', 'Gaming', 'United States', 'Leo Turner', 'Community Manager', 2, 'Technical Support', 'Website form', 'unqualified', 23, OWNERS[2], null, 16, 'Only needs 2 seats for one month — below the minimum engagement.')
  ];
  const S = { view: 'board', q: '', owner: '', source: '', sort: { k: 'score', dir: -1 }, open: null, tab: 'activity' };
  const byId = id => LEADS.find(l => l.id === id);
  const nextTask = l => l.tasks.filter(t => !t.done).sort((a, b) => a.due - b.due)[0];
  const daysTo = d => Math.round((d - today) / DAY);
  const dueLabel = d => { const n = daysTo(d); return n < 0 ? `Overdue ${-n}d` : n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`; };
  const ago = d => { const n = Math.round((today - new Date(d).setHours(0, 0, 0, 0)) / DAY); return n <= 0 ? 'Today' : n === 1 ? 'Yesterday' : `${n} days ago`; };
  const coAv = (name, size = 36) => { const PAL = ['#1674e8', '#0b1b3a', '#1b9d75', '#c27c0e', '#7c5cff', '#e5484d', '#0d9488', '#318bf5']; const c = PAL[[...name].reduce((a, ch) => a + ch.charCodeAt(0), 0) % PAL.length]; return `<span class="co-av" style="--s:${size}px;--c:${c}">${esc(name.split(/\s+/).slice(0, 2).map(w => w[0]).join(''))}</span>`; };
  const ownerAv = o => `<span class="own-av" title="Owner: ${esc(o)}">${esc(o.split(/\s+/).map(w => w[0]).join('').slice(0, 2))}</span>`;
  const visible = () => LEADS.filter(l => (!S.owner || l.owner === S.owner) && (!S.source || l.source === S.source) &&
    (!S.q || [l.company, l.contact, l.role, l.industry, l.country].join(' ').toLowerCase().includes(S.q.toLowerCase())));
  const log = (l, text) => l.activity.push({ t: new Date(), text });
  const setStage = (l, st) => { if (l.stage === st) return; log(l, `Moved from ${STAGE[l.stage].label} to ${STAGE[st].label}`); l.stage = st; };

  /* ---------------- view ---------------- */
  function view() {
    const open = LEADS.filter(l => !['qualified', 'unqualified'].includes(l.stage));
    const qual = LEADS.filter(l => l.stage === 'qualified');
    const due = LEADS.filter(l => { const t = nextTask(l); return t && daysTo(t.due) <= 0; });
    const avg = Math.round(open.reduce((s, l) => s + l.score, 0) / Math.max(1, open.length));
    const tile = (label, v, icon, sub, c, on) => `<div class="stat-tab ${on ? 'on' : ''}" style="--c:${c}"><span class="h">${label}<span class="i">${ic(icon, 15)}</span></span><span class="v">${v}</span><span class="s">${sub}</span></div>`;
    const rows = visible();
    return head('Sales', 'Lead pipeline', 'Employer leads from first contact to signed seats',
      `<div class="icon-toggle" role="group" aria-label="View"><button type="button" data-crm="view" data-v="board" class="${S.view === 'board' ? 'on' : ''}" aria-label="Board view">${ic('board', 15)}</button><button type="button" data-crm="view" data-v="list" class="${S.view === 'list' ? 'on' : ''}" aria-label="List view">${ic('rows', 15)}</button></div>
       <button type="button" class="btn-pill dark sc-btn" data-crm="new">${ic('plus', 15)}New lead</button>`) +
      `<div class="info crm-note">${ic('globe', 16)}<span><b>Sample pipeline.</b> The live Leads module has no leads yet, so these prospects are made up to show how the CRM works. Changes reset on reload.</span></div>
      <div class="stat-tabs" style="--n:5">
        ${tile('Open leads', open.length, 'inbox', 'In the pipeline now', 'var(--blue)', true)}
        ${tile('Seats in pipeline', open.reduce((s, l) => s + l.seats, 0), 'users', 'Agents requested', '#1674e8')}
        ${tile('Qualified', qual.length, 'check', `${qual.reduce((s, l) => s + l.seats, 0)} seats ready to sign`, '#1b9d75')}
        ${tile('Follow-ups due', due.length, 'cal', due.length ? 'Today or overdue' : 'All caught up', due.length ? '#e5484d' : '#1b9d75')}
        ${tile('Avg. lead score', avg, 'star', 'Open leads, out of 100', '#c27c0e')}
      </div>
      <div class="toolbar">
        <label class="search-pill sc-search">${ic('search', 15)}<input type="search" data-crm="search" placeholder="Search company, contact, role…" value="${esc(S.q)}" aria-label="Search leads"></label>
        <label class="sc-select"><select data-crm="owner" aria-label="Owner"><option value="">All owners</option>${OWNERS.map(o => `<option ${o === S.owner ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>${ic('dn')}</label>
        <label class="sc-select"><select data-crm="source" aria-label="Source"><option value="">All sources</option>${SOURCES.map(o => `<option ${o === S.source ? 'selected' : ''}>${o}</option>`).join('')}</select>${ic('dn')}</label>
        <span class="grow"></span><small class="muted" style="font-size:12.5px">${rows.length} of ${LEADS.length} leads${S.view === 'board' ? ' · drag cards between stages' : ''}</small>
      </div>
      ${S.view === 'board' ? board(rows) : list(rows)}`;
  }

  function card(l) {
    const t = nextTask(l), n = t ? daysTo(t.due) : null;
    return `<article class="lead-card" draggable="true" data-crm="open" data-id="${l.id}" tabindex="0" aria-label="${esc(l.company)}, ${STAGE[l.stage].label}">
      <div class="lc-top">${coAv(l.company)}<div class="lc-t"><b>${esc(l.company)}</b><small>${esc(l.contact)} · ${esc(l.title)}</small></div><span class="lc-drag" aria-hidden="true">${ic('drag', 14)}</span></div>
      <div class="lc-chips"><span>${l.seats} seats</span><span>${esc(l.role)}</span></div>
      <div class="lc-score" title="Lead score ${l.score}/100"><i style="width:${l.score}%;background:${l.score >= 75 ? '#1b9d75' : l.score >= 50 ? '#1674e8' : '#f5b301'}"></i></div>
      <div class="lc-foot">${t ? `<span class="fu ${n < 0 ? 'late' : n === 0 ? 'today' : ''}">${ic('cal', 12)}${dueLabel(t.due)}</span>` : '<span class="fu muted">No follow-up</span>'}<span class="lc-score-n">${l.score}</span>${ownerAv(l.owner)}</div>
    </article>`;
  }
  function board(rows) {
    return `<div class="crm-board">${STAGES.map(([k, label, color]) => {
      const items = rows.filter(l => l.stage === k);
      return `<section class="crm-col" data-stage="${k}" style="--sc:${color}">
        <header><span class="dot"></span><b>${label}</b><span class="n">${items.length}</span><small>${items.reduce((s, l) => s + l.seats, 0)} seats</small></header>
        <div class="crm-drop" data-stage="${k}">${items.map(card).join('') || '<p class="crm-empty">Drop a lead here</p>'}</div>
        ${k === 'pending' ? `<button type="button" class="add-role" data-crm="new">${ic('plus', 14)}Add lead</button>` : ''}
      </section>`;
    }).join('')}</div>`;
  }
  function list(rows) {
    const { k, dir } = S.sort;
    const val = (l, key) => key === 'next' ? (nextTask(l)?.due.getTime() ?? Infinity) : key === 'stage' ? STAGE[l.stage].i : l[key];
    const sorted = [...rows].sort((a, b) => { const x = val(a, k), y = val(b, k); return (typeof x === 'string' ? x.localeCompare(y) : x - y) * dir; });
    const th = (key, label, cls = '') => `<th class="sort ${cls} ${k === key ? 'on' : ''}" data-crm="sort" data-k="${key}">${label}${ic(k === key && dir > 0 ? 'sortu' : 'sortd')}</th>`;
    return `<section class="box"><div class="ft-wrap"><table class="ft"><thead><tr>${th('company', 'Company')}${th('stage', 'Stage')}${th('seats', 'Seats', 'n')}${th('score', 'Score', 'n')}${th('owner', 'Owner')}${th('next', 'Next follow-up')}${th('source', 'Source')}</tr></thead><tbody>
      ${sorted.map(l => { const t = nextTask(l), n = t ? daysTo(t.due) : null; return `<tr class="crm-row" data-crm="open" data-id="${l.id}" tabindex="0">
        <td><div class="cell">${coAv(l.company, 32)}<div><div class="t1">${esc(l.company)}</div><div class="t2">${esc(l.contact)} · ${esc(l.country)}</div></div></div></td>
        <td><span class="dot-status" style="--c:${STAGE[l.stage].color}">${STAGE[l.stage].label}</span></td>
        <td class="n">${l.seats}</td><td class="n"><b>${l.score}</b></td><td>${esc(l.owner)}</td>
        <td>${t ? `<span class="fu ${n < 0 ? 'late' : n === 0 ? 'today' : ''}">${dueLabel(t.due)}</span>` : '<span class="muted">—</span>'}</td><td>${esc(l.source)}</td></tr>`; }).join('') ||
        '<tr class="ft-empty"><td colspan="7">No leads match these filters.</td></tr>'}
    </tbody></table></div></section>`;
  }

  /* ---------------- detail panel ---------------- */
  function panel(l) {
    const st = STAGE[l.stage], nx = NEXT[l.stage];
    const tabs = [['activity', 'Activity', l.activity.length], ['notes', 'Notes', l.notes.length], ['tasks', 'Tasks', l.tasks.filter(t => !t.done).length]];
    let body = '';
    if (S.tab === 'activity') body = `<ol class="timeline">${[...l.activity].sort((a, b) => b.t - a.t).map(a => `<li><span></span><div><b>${esc(a.text)}</b><small>${ago(a.t)}</small></div></li>`).join('')}</ol>`;
    if (S.tab === 'notes') body = `<div class="note-add"><textarea data-crm="note-text" placeholder="Add a note about this lead…" aria-label="New note"></textarea><button type="button" class="btn-pill primary sc-btn" data-crm="note-add" disabled>Add note</button></div>
      ${l.notes.length ? [...l.notes].sort((a, b) => b.t - a.t).map(n => `<div class="note"><p>${esc(n.text)}</p><small>${esc(n.by)} · ${ago(n.t)}</small></div>`).join('') : '<p class="cat-empty">No notes yet.</p>'}`;
    if (S.tab === 'tasks') body = `<div class="task-add"><input data-crm="task-text" placeholder="e.g. Book a discovery call" aria-label="New follow-up"><select data-crm="task-due" aria-label="Due"><option value="0">Today</option><option value="1" selected>Tomorrow</option><option value="3">In 3 days</option><option value="7">Next week</option></select><button type="button" class="btn-pill primary sc-btn" data-crm="task-add" disabled>Add</button></div>
      ${l.tasks.length ? [...l.tasks].sort((a, b) => a.done - b.done || a.due - b.due).map(t => { const n = daysTo(t.due); return `<label class="task ${t.done ? 'done' : ''}"><input type="checkbox" data-crm="task-done" data-t="${t.id}" ${t.done ? 'checked' : ''}><span>${esc(t.text)}</span><small class="fu ${t.done ? '' : n < 0 ? 'late' : n === 0 ? 'today' : ''}">${t.done ? 'Done' : dueLabel(t.due)}</small></label>`; }).join('') : '<p class="cat-empty">No follow-ups yet.</p>'}`;
    return `<div class="dh"><span class="st-pill" style="--c:${st.color};--c-bg:color-mix(in srgb, ${st.color} 14%, transparent)">${st.label}</span><button type="button" class="round" data-close aria-label="Close">${ic('x', 16)}</button></div>
      <div class="crm-head">${coAv(l.company, 56)}<div><h3>${esc(l.company)}</h3><p>${esc(l.industry)} · ${esc(l.country)}</p></div></div>
      <div class="crm-actions">${nx ? `<button type="button" class="btn-pill primary sc-btn" data-crm="advance" data-id="${l.id}">${ic(nx[2], 15)}${nx[1]}</button>` : ''}
        ${l.stage !== 'unqualified' ? `<button type="button" class="btn-pill outline sc-btn" data-crm="disqualify" data-id="${l.id}">Disqualify</button>` : `<button type="button" class="btn-pill outline sc-btn" data-crm="reopen" data-id="${l.id}">Reopen lead</button>`}</div>
      <div class="kv-list crm-kv">
        <div><span>Contact</span><b>${esc(l.contact)} · ${esc(l.title)}</b></div>
        <div><span>Email</span><b><a href="mailto:${esc(l.email)}" style="color:var(--blue)">${esc(l.email)}</a></b></div>
        <div><span>Phone</span><b>${esc(l.phone)}</b></div>
        <div><span>Seats · role</span><b>${l.seats} · ${esc(l.role)}</b></div>
        <div><span>Source</span><b>${esc(l.source)}</b></div>
      </div>
      <div class="crm-edit">
        <label class="fld"><span>Stage</span><select data-crm="set-stage" data-id="${l.id}">${STAGES.map(([k, lb]) => `<option value="${k}" ${k === l.stage ? 'selected' : ''}>${lb}</option>`).join('')}</select></label>
        <label class="fld"><span>Owner</span><select data-crm="set-owner" data-id="${l.id}">${OWNERS.map(o => `<option ${o === l.owner ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></label>
        <label class="fld crm-score"><span>Lead score <b data-score-v>${l.score}</b></span><input type="range" min="0" max="100" value="${l.score}" data-crm="set-score" data-id="${l.id}"></label>
      </div>
      <div class="chipbar crm-tabs" role="tablist">${tabs.map(([k, lb, n]) => `<button type="button" data-crm="tab" data-v="${k}" class="${S.tab === k ? 'on' : ''}">${lb}<span>${n}</span></button>`).join('')}</div>
      <div class="crm-tab-body">${body}</div>
      <div class="crm-foot"><button type="button" class="text-btn" style="color:#d64545" data-crm="delete" data-id="${l.id}">Delete lead</button></div>`;
  }
  function openPanel(id) {
    const l = byId(id); if (!l) return;
    S.open = id; drawer(panel(l));
    document.querySelector('.drawer')?.classList.add('drawer-wide');
  }
  const refreshPanel = () => { if (S.open && document.querySelector('.drawer.open')) { const l = byId(S.open); if (l) { document.querySelector('.drawer').innerHTML = panel(l); } else closeDrawer(); } };
  const refresh = () => { rerender(); refreshPanel(); };

  function newLead() {
    modal('New lead', `${fld('Company *', 'company', '', 'text', 'placeholder="e.g. Kestrel Insurance"')}
      <div class="form-grid">${fld('Contact name *', 'contact')}${fld('Job title', 'title')}</div>
      <div class="form-grid">${fld('Email', 'email', '', 'email', 'placeholder="name@company.com"')}${fld('Country', 'country')}</div>
      <div class="form-grid">${fld('Seats needed', 'seats', 5, 'number', 'min="1"')}${sel('Role', 'role', ROLES, ROLES[0])}</div>
      <div class="form-grid">${sel('Source', 'source', SOURCES, SOURCES[0])}${sel('Owner', 'owner', OWNERS, session.name)}</div>
      ${area('First note', 'note', '', 'placeholder="What do they need? (optional)"')}`, 'Add lead', fd => {
      if (!fd.company.trim() || !fd.contact.trim()) return 'Add a company and a contact name.';
      if (fd.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fd.email)) return 'That email doesn’t look right.';
      const l = { id: ++uid, company: fd.company.trim(), industry: '—', country: fd.country.trim() || '—', contact: fd.contact.trim(), title: fd.title.trim() || '—', email: fd.email.trim() || '—', phone: '—',
        seats: Math.max(1, parseInt(fd.seats, 10) || 1), role: fd.role, source: fd.source, stage: 'pending', score: 50, owner: fd.owner, notes: [], tasks: [{ id: ++uid, text: 'Record personalised intro video', due: at(1), done: false }], activity: [{ t: new Date(), text: `Lead created by ${session.name}` }] };
      if (fd.note.trim()) l.notes.push({ t: new Date(), by: session.name, text: fd.note.trim() });
      LEADS.unshift(l); toast(`${l.company} added to New`); rerender(); setTimeout(() => openPanel(l.id), 60);
    }, form => { const b = form.querySelector('[data-submit]'), c = form.elements.company, n = form.elements.contact; const u = () => { b.disabled = !c.value.trim() || !n.value.trim(); }; c.addEventListener('input', u); n.addEventListener('input', u); u(); });
  }

  /* ---------------- events (content + drawer) ---------------- */
  const inCrm = el => el.closest('#content .crm-scope, .drawer');
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-crm]'); if (!el || !inCrm(el) && !el.closest('#content')) return;
    const a = el.dataset.crm, id = +el.dataset.id, l = id ? byId(id) : byId(S.open);
    switch (a) {
      case 'view': S.view = el.dataset.v; rerender(); break;
      case 'new': newLead(); break;
      case 'open': S.tab = 'activity'; openPanel(id); break;
      case 'sort': { const k = el.dataset.k; S.sort = { k, dir: S.sort.k === k ? -S.sort.dir : (k === 'company' || k === 'owner' || k === 'source' ? 1 : -1) }; rerender(); break; }
      case 'tab': S.tab = el.dataset.v; refreshPanel(); break;
      case 'advance': { const nx = NEXT[l.stage]; setStage(l, nx[0]); if (nx[0] === 'qualified') l.score = Math.max(l.score, 80); toast(`${l.company}: ${STAGE[l.stage].label}`); refresh(); break; }
      case 'disqualify': setStage(l, 'unqualified'); toast(`${l.company} disqualified`); refresh(); break;
      case 'reopen': setStage(l, 'pending'); toast(`${l.company} reopened`); refresh(); break;
      case 'note-add': { const ta = document.querySelector('.drawer [data-crm="note-text"]'); if (!ta.value.trim()) return; l.notes.push({ t: new Date(), by: session.name, text: ta.value.trim() }); log(l, 'Note added'); refresh(); break; }
      case 'task-add': { const inp = document.querySelector('.drawer [data-crm="task-text"]'), due = +document.querySelector('.drawer [data-crm="task-due"]').value; if (!inp.value.trim()) return; l.tasks.push({ id: ++uid, text: inp.value.trim(), due: at(due), done: false }); log(l, `Follow-up added: ${inp.value.trim()}`); refresh(); break; }
      case 'delete': confirmBox(`Delete ${esc(l.company)}?`, 'The lead, its notes and follow-ups will be removed.', 'Delete lead', () => { LEADS.splice(LEADS.indexOf(l), 1); S.open = null; closeDrawer(); toast('Lead deleted'); rerender(); }); break;
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.querySelector('.drawer.open') && !document.querySelector('.sc-modal.open, .dd.open')) closeDrawer(); });
  document.addEventListener('keydown', e => { const el = e.target.closest?.('[data-crm="open"]'); if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); S.tab = 'activity'; openPanel(+el.dataset.id); } });
  document.addEventListener('input', e => {
    const a = e.target.dataset?.crm; if (!a) return;
    if (a === 'search') { S.q = e.target.value; const pos = e.target.selectionStart; rerender(); const s = document.querySelector('#content [data-crm="search"]'); if (s) { s.focus(); s.setSelectionRange(pos, pos); } }
    if (a === 'note-text') document.querySelector('.drawer [data-crm="note-add"]').disabled = !e.target.value.trim();
    if (a === 'task-text') document.querySelector('.drawer [data-crm="task-add"]').disabled = !e.target.value.trim();
    if (a === 'set-score') { const l = byId(+e.target.dataset.id); l.score = +e.target.value; e.target.closest('.fld').querySelector('[data-score-v]').textContent = l.score; }
  });
  document.addEventListener('change', e => {
    const a = e.target.dataset?.crm; if (!a) return;
    if (a === 'owner') { S.owner = e.target.value; rerender(); }
    if (a === 'source') { S.source = e.target.value; rerender(); }
    if (a === 'set-stage') { const l = byId(+e.target.dataset.id); setStage(l, e.target.value); toast(`${l.company}: ${STAGE[l.stage].label}`); refresh(); }
    if (a === 'set-owner') { const l = byId(+e.target.dataset.id); log(l, `Owner changed to ${e.target.value}`); l.owner = e.target.value; refresh(); }
    if (a === 'set-score') { const l = byId(+e.target.dataset.id); log(l, `Score set to ${l.score}`); rerender(); }
    if (a === 'task-done') { const l = byId(S.open), t = l.tasks.find(x => x.id === +e.target.dataset.t); t.done = e.target.checked; if (t.done) log(l, `Follow-up done: ${t.text}`); refresh(); }
  });

  // drag & drop between stages
  let dragId = null;
  document.addEventListener('dragstart', e => { const c = e.target.closest?.('.lead-card'); if (!c) return; dragId = +c.dataset.id; c.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(dragId)); });
  document.addEventListener('dragend', e => { e.target.closest?.('.lead-card')?.classList.remove('dragging'); document.querySelectorAll('.crm-drop.over').forEach(d => d.classList.remove('over')); });
  document.addEventListener('dragover', e => { const d = e.target.closest?.('.crm-drop'); if (!d || dragId == null) return; e.preventDefault(); document.querySelectorAll('.crm-drop.over').forEach(x => x !== d && x.classList.remove('over')); d.classList.add('over'); });
  document.addEventListener('drop', e => {
    const d = e.target.closest?.('.crm-drop'); if (!d || dragId == null) return; e.preventDefault();
    const l = byId(dragId); dragId = null; if (!l || l.stage === d.dataset.stage) { rerender(); return; }
    setStage(l, d.dataset.stage); toast(`${l.company} → ${STAGE[l.stage].label}`); refresh();
  });

  return { view: () => `<div class="crm-scope">${view()}</div>`, leads: LEADS, stages: STAGES };
};
