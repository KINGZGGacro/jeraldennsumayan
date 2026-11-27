// Reusable record tracker: dashboard stats, search, filters, sort, add/edit/view/delete,
// inline status change, localStorage persistence and reset. Used by Demo 05 and Demo 06.
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const today = () => iso(new Date());
  const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
  const daysFrom = s => s ? Math.round((new Date(s + 'T00:00') - new Date(today() + 'T00:00')) / 864e5) : null;
  const fmtDate = s => s ? new Date(s + 'T00:00').toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }) : '—';
  const fmtTime = t => t ? new Date('2000-01-01T' + t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '';
  const slug = s => s.toLowerCase().replace(/[^a-z]+/g, '-');

  window.Tracker = { addDays, daysFrom, today, fmtDate, fmtTime, esc, slug, create };

  function create(cfg) {
    const root = document.getElementById(cfg.root);
    if (!root) return;
    const load = () => { try { const v = JSON.parse(localStorage.getItem(cfg.key)); if (Array.isArray(v)) return v; } catch {} return null; };
    const save = () => { try { localStorage.setItem(cfg.key, JSON.stringify(rows)); } catch {} };
    const seed = () => cfg.seed().map((r, i) => ({ id: 'r' + Date.now().toString(36) + i, ...r }));
    let rows = load() || seed();
    const state = { q: '', filters: {}, sortAsc: true };

    root.classList.add('tool');
    root.innerHTML = `
      <div class="counts tool-stats" aria-live="polite"></div>
      ${cfg.highlight ? '<div class="tool-next"></div>' : ''}
      ${cfg.progress ? '<div class="tool-progress"><div class="bar"><span></span></div><p></p></div>' : ''}
      <div class="tool-bar">
        <input type="search" class="tool-q" placeholder="${esc(cfg.searchPlaceholder)}" aria-label="${esc(cfg.searchPlaceholder)}">
        ${cfg.filters.map(f => `<select data-filter="${f.field}" aria-label="Filter by ${esc(f.label)}"><option value="">All ${esc(f.plural)}</option>${f.options.map(o => `<option>${esc(o)}</option>`).join('')}</select>`).join('')}
        <button type="button" class="tool-btn ghost tool-sort" aria-label="Toggle sort by ${esc(cfg.sortLabel)}">${esc(cfg.sortLabel)} ↑</button>
      </div>
      <div class="tool-actions">
        <button type="button" class="btn small tool-add">+ ${esc(cfg.addLabel)}</button>
        <button type="button" class="tool-btn ghost tool-reset">Reset sample data</button>
      </div>
      <div class="tool-list" role="list"></div>
      <p class="tool-count"></p>
      <dialog class="tool-dialog" aria-labelledby="${cfg.root}-title"><form method="dialog" novalidate></form></dialog>`;

    const $ = s => root.querySelector(s);
    const dlg = $('.tool-dialog'), form = dlg.querySelector('form');

    function visible() {
      const q = state.q.toLowerCase();
      return rows
        .filter(r => !q || cfg.searchFields.some(f => String(r[f] || '').toLowerCase().includes(q)))
        .filter(r => Object.entries(state.filters).every(([k, v]) => !v || r[k] === v))
        .sort((a, b) => {
          const da = a[cfg.statusField] === 'Completed', db = b[cfg.statusField] === 'Completed';
          if (da !== db) return da ? 1 : -1;
          const x = a[cfg.sortField] || '9999', y = b[cfg.sortField] || '9999';
          return state.sortAsc ? x.localeCompare(y) : y.localeCompare(x);
        });
    }

    function render() {
      const list = visible();
      $('.tool-stats').innerHTML = cfg.stats(rows).map(([k, v, cls]) => `<div class="${cls || ''}"><b>${v}</b><span>${esc(k)}</span></div>`).join('');
      if (cfg.highlight) $('.tool-next').innerHTML = cfg.highlight(rows);
      if (cfg.progress) {
        const [done, total, label] = cfg.progress(rows), pct = total ? Math.round(done / total * 100) : 0;
        $('.tool-progress span').style.width = pct + '%';
        $('.tool-progress p').textContent = `${label}: ${done} of ${total} (${pct}%)`;
      }
      $('.tool-list').innerHTML = list.length ? list.map(r => {
        const flag = cfg.flag(r);
        return `<article class="rec ${flag ? 'is-' + flag.cls : ''}" role="listitem">
          <div class="rec-main">
            <p class="rec-title">${cfg.title(r)}</p>
            <p class="rec-meta">${cfg.meta(r)}</p>
          </div>
          <div class="rec-side">
            ${flag ? `<span class="flag ${flag.cls}">${esc(flag.text)}</span>` : ''}
            <select class="pill st-${slug(r[cfg.statusField])}" data-id="${r.id}" aria-label="Status for ${esc(r[cfg.nameField])}">
              ${cfg.statuses.map(s => `<option${s === r[cfg.statusField] ? ' selected' : ''}>${esc(s)}</option>`).join('')}
            </select>
            <div class="rec-btns">
              <button type="button" class="icon" data-act="view" data-id="${r.id}" aria-label="View ${esc(r[cfg.nameField])}">👁</button>
              <button type="button" class="icon" data-act="edit" data-id="${r.id}" aria-label="Edit ${esc(r[cfg.nameField])}">✎</button>
              <button type="button" class="icon" data-act="del" data-id="${r.id}" aria-label="Delete ${esc(r[cfg.nameField])}">✕</button>
            </div>
          </div>
        </article>`;
      }).join('') : '<p class="empty">No records match your search or filters.</p>';
      $('.tool-count').textContent = `Showing ${list.length} of ${rows.length} records. Changes are saved in this browser.`;
    }

    function openForm(rec) {
      const r = rec || cfg.blank();
      form.innerHTML = `
        <h3 id="${cfg.root}-title">${rec ? 'Edit' : 'New'} ${esc(cfg.noun)}</h3>
        <div class="form-grid">
          ${cfg.fields.map(f => {
            const v = esc(r[f.name] ?? '');
            const req = f.required ? ' required' : '';
            const input = f.type === 'select'
              ? `<select name="${f.name}"${req}>${f.options.map(o => `<option${o === r[f.name] ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`
              : f.type === 'textarea'
                ? `<textarea name="${f.name}" rows="3"${req}>${v}</textarea>`
                : `<input type="${f.type || 'text'}" name="${f.name}" value="${v}"${req}${f.placeholder ? ` placeholder="${esc(f.placeholder)}"` : ''}>`;
            return `<label class="${f.wide ? 'wide' : ''}">${esc(f.label)}${f.required ? ' <span aria-hidden="true">*</span>' : ''}${input}</label>`;
          }).join('')}
        </div>
        <p class="error" role="alert"></p>
        <div class="dlg-btns">
          <button type="button" class="tool-btn ghost" data-close>Cancel</button>
          <button type="submit" class="btn small">${rec ? 'Save changes' : 'Add ' + esc(cfg.noun)}</button>
        </div>`;
      form.dataset.id = rec ? rec.id : '';
      dlg.showModal();
      form.querySelector('input,select,textarea').focus();
    }

    function openView(r) {
      form.innerHTML = `
        <h3 id="${cfg.root}-title">${esc(r[cfg.nameField])}</h3>
        <dl class="view-list">${cfg.fields.map(f => `<dt>${esc(f.label)}</dt><dd>${f.type === 'date' ? fmtDate(r[f.name]) : f.type === 'time' ? fmtTime(r[f.name]) : esc(r[f.name] || '—')}</dd>`).join('')}</dl>
        <div class="dlg-btns">
          <button type="button" class="tool-btn ghost" data-close>Close</button>
          <button type="button" class="btn small" data-edit="${r.id}">Edit</button>
        </div>`;
      form.dataset.id = '';
      dlg.showModal();
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
      const missing = cfg.fields.filter(f => f.required && !data[f.name]);
      const err = cfg.validate?.(data);
      if (missing.length || err) {
        form.querySelector('.error').textContent = missing.length ? `Please fill in: ${missing.map(f => f.label).join(', ')}.` : err;
        return;
      }
      const id = form.dataset.id;
      if (id) rows = rows.map(r => r.id === id ? { ...r, ...data } : r);
      else rows.push({ id: 'r' + Date.now().toString(36), ...data });
      save(); render(); dlg.close();
    });
    form.addEventListener('click', e => {
      if (e.target.closest('[data-close]')) dlg.close();
      const ed = e.target.closest('[data-edit]');
      if (ed) { dlg.close(); openForm(rows.find(r => r.id === ed.dataset.edit)); }
    });
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

    root.addEventListener('click', e => {
      const b = e.target.closest('[data-act]');
      if (b) {
        const r = rows.find(x => x.id === b.dataset.id);
        if (b.dataset.act === 'view') openView(r);
        if (b.dataset.act === 'edit') openForm(r);
        if (b.dataset.act === 'del' && confirm(`Delete "${r[cfg.nameField]}"? This removes it from the demo.`)) { rows = rows.filter(x => x !== r); save(); render(); }
      }
      if (e.target.closest('.tool-add')) openForm(null);
      if (e.target.closest('.tool-reset') && confirm('Reset to the original sample records? Your changes will be removed.')) { rows = seed(); save(); render(); }
      if (e.target.closest('.tool-sort')) {
        state.sortAsc = !state.sortAsc;
        $('.tool-sort').textContent = `${cfg.sortLabel} ${state.sortAsc ? '↑' : '↓'}`;
        render();
      }
    });
    root.addEventListener('change', e => {
      if (e.target.matches('.pill')) { rows = rows.map(r => r.id === e.target.dataset.id ? { ...r, [cfg.statusField]: e.target.value } : r); save(); render(); }
      if (e.target.matches('[data-filter]')) { state.filters[e.target.dataset.filter] = e.target.value; render(); }
    });
    $('.tool-q').addEventListener('input', e => { state.q = e.target.value.trim(); render(); });
    render();
  }
})();

// ---------- Demo 06: Administrative Task Tracker ----------
(function () {
  const { addDays, daysFrom, fmtDate, esc, slug } = window.Tracker;
  const STATUS = ['Pending', 'In Progress', 'Completed', 'On Hold'];
  const PRIORITY = ['Low', 'Medium', 'High', 'Urgent'];
  const overdue = r => r.status !== 'Completed' && r.due && daysFrom(r.due) < 0;
  const T = (title, description, assignee, s, d, priority, status, remarks) => ({ title, description, assignee, start: addDays(s), due: addDays(d), priority, status, remarks });
  Tracker.create({
    root: 'taskTool', key: 'js-tasks-v1', noun: 'task', addLabel: 'Add task', nameField: 'title',
    statusField: 'status', statuses: STATUS, sortField: 'due', sortLabel: 'Due date',
    searchPlaceholder: 'Search tasks by title or keyword', searchFields: ['title', 'description', 'assignee', 'remarks'],
    filters: [{ field: 'status', label: 'status', plural: 'statuses', options: STATUS }, { field: 'priority', label: 'priority', plural: 'priorities', options: PRIORITY }],
    fields: [
      { name: 'title', label: 'Task title', required: true, wide: true },
      { name: 'description', label: 'Task description', type: 'textarea', wide: true },
      { name: 'assignee', label: 'Assigned person or department', required: true },
      { name: 'priority', label: 'Priority level', type: 'select', options: PRIORITY },
      { name: 'start', label: 'Start date', type: 'date' },
      { name: 'due', label: 'Due date', type: 'date', required: true },
      { name: 'status', label: 'Task status', type: 'select', options: STATUS },
      { name: 'remarks', label: 'Remarks', type: 'textarea', wide: true }],
    blank: () => ({ priority: 'Medium', status: 'Pending', start: addDays(0) }),
    validate: d => d.start && d.due && d.due < d.start ? 'The due date cannot be before the start date.' : '',
    title: r => `<span class="prio p-${slug(r.priority)}" title="${esc(r.priority)} priority">${esc(r.priority)}</span> ${esc(r.title)}`,
    meta: r => `${esc(r.assignee)} · Due ${fmtDate(r.due)}`,
    flag: r => overdue(r) ? { cls: 'overdue', text: `Overdue ${-daysFrom(r.due)}d` } : (r.status !== 'Completed' && daysFrom(r.due) <= 2 ? { cls: 'soon', text: daysFrom(r.due) === 0 ? 'Due today' : `Due in ${daysFrom(r.due)}d` } : null),
    stats: rows => [['Total tasks', rows.length], ['Pending', rows.filter(r => r.status === 'Pending').length], ['In progress', rows.filter(r => r.status === 'In Progress').length], ['Completed', rows.filter(r => r.status === 'Completed').length], ['Overdue', rows.filter(overdue).length, 'warn']],
    progress: rows => [rows.filter(r => r.status === 'Completed').length, rows.length, 'Task completion'],
    seed: () => [
      T('Confirm tomorrow\'s patient appointments', 'Call or text all patients booked for tomorrow and log responses in the tracker.', 'Front Desk', -1, 1, 'High', 'In Progress', '8 of 14 confirmed so far'),
      T('Draft holiday clinic schedule notice', 'Prepare an announcement of holiday clinic hours for email and the clinic page.', 'Admin Office', -3, -1, 'Medium', 'Pending', 'Waiting for final hours from the clinic manager'),
      T('Update supplier contact list', 'Verify phone numbers and emails of 12 suppliers and update the shared sheet.', 'Procurement', -5, 3, 'Low', 'In Progress', ''),
      T('Prepare weekly appointment report', 'Summarize completed, cancelled and no-show appointments for the week.', 'Admin Office', -2, 0, 'High', 'Pending', 'Use data from the appointment tracker'),
      T('Scan and file October intake forms', 'Scan paper forms, rename using the naming rule and file in Google Drive.', 'Records', -10, -3, 'Medium', 'On Hold', 'Scanner under repair'),
      T('Respond to HMO document request', 'Send the requested list of October patient visits to the HMO partner.', 'Billing', -4, -2, 'Urgent', 'Pending', 'Requires manager approval before sending'),
      T('Clean up shared Google Drive folders', 'Archive files older than one year and remove duplicates.', 'Admin Office', -7, 6, 'Low', 'Pending', ''),
      T('Inbox zero: clinic general inbox', 'Label, reply and archive all emails from the past week.', 'Front Desk', -6, -4, 'Medium', 'Completed', 'Done; 3 emails forwarded to the physician'),
      T('Send appointment reminder templates for review', 'Share the confirmation, reschedule and follow-up templates with the clinic manager.', 'Admin Office', -8, -5, 'Low', 'Completed', 'Approved with minor edits')]
  });
})();

// ---------- Demo 05: Patient Follow-up Tracker ----------
(function () {
  const { addDays, daysFrom, fmtDate, fmtTime, esc } = window.Tracker;
  const STATUS = ['Pending Follow-up', 'Contacted', 'Awaiting Response', 'Rescheduled', 'Completed', 'Unable to Reach'];
  const TYPES = ['Consultation', 'Follow-up Consultation', 'Chest X-ray', 'Mammogram', 'Ultrasound', 'Laboratory (CBC)', 'ECG', 'Prenatal Check-up'];
  const PROVIDERS = ['Dr. Andrea Lim', 'Dr. Paolo Ramos', 'Dr. Carla Reyes'];
  const open = r => r.status !== 'Completed';
  const overdue = r => open(r) && r.followUp && daysFrom(r.followUp) < 0;
  const upcoming = r => open(r) && r.followUp && daysFrom(r.followUp) >= 0 && daysFrom(r.followUp) <= 3;
  const P = (ref, name, a, time, type, provider, f, status, remarks) => ({ ref, name, apptDate: addDays(a), apptTime: time, type, provider, followUp: f === null ? '' : addDays(f), status, remarks });
  Tracker.create({
    root: 'fuTool', key: 'js-followups-v1', noun: 'patient record', addLabel: 'Add patient record', nameField: 'name',
    statusField: 'status', statuses: STATUS, sortField: 'followUp', sortLabel: 'Follow-up date',
    searchPlaceholder: 'Search by patient name or reference ID', searchFields: ['name', 'ref'],
    filters: [{ field: 'status', label: 'follow-up status', plural: 'follow-up statuses', options: STATUS }],
    fields: [
      { name: 'ref', label: 'Patient reference ID', required: true, placeholder: 'e.g. PT-0013' },
      { name: 'name', label: 'Patient name (fictional)', required: true },
      { name: 'apptDate', label: 'Appointment date', type: 'date', required: true },
      { name: 'apptTime', label: 'Appointment time', type: 'time' },
      { name: 'type', label: 'Appointment type', type: 'select', options: TYPES },
      { name: 'provider', label: 'Assigned healthcare provider', type: 'select', options: PROVIDERS },
      { name: 'followUp', label: 'Follow-up date', type: 'date' },
      { name: 'status', label: 'Follow-up status', type: 'select', options: STATUS },
      { name: 'remarks', label: 'Administrative remarks', type: 'textarea', wide: true }],
    blank: () => ({ apptDate: addDays(0), status: 'Pending Follow-up' }),
    validate: d => d.followUp && d.apptDate && d.followUp < d.apptDate ? 'The follow-up date cannot be before the appointment date.' : '',
    title: r => `<span class="ref">${esc(r.ref)}</span> ${esc(r.name)}`,
    meta: r => `${esc(r.type)} with ${esc(r.provider)} · ${fmtDate(r.apptDate)}${r.apptTime ? ', ' + fmtTime(r.apptTime) : ''} · Follow-up: ${fmtDate(r.followUp)}`,
    flag: r => overdue(r) ? { cls: 'overdue', text: `Overdue ${-daysFrom(r.followUp)}d` } : upcoming(r) ? { cls: 'soon', text: daysFrom(r.followUp) === 0 ? 'Due today' : `In ${daysFrom(r.followUp)}d` } : null,
    stats: rows => [['Total records', rows.length], ['Pending follow-ups', rows.filter(r => r.status === 'Pending Follow-up').length], ['Contacted', rows.filter(r => r.status === 'Contacted').length], ['Completed', rows.filter(r => r.status === 'Completed').length], ['Overdue', rows.filter(overdue).length, 'warn']],
    highlight: rows => {
      const next = rows.filter(r => open(r) && r.followUp && daysFrom(r.followUp) >= 0).sort((a, b) => a.followUp.localeCompare(b.followUp))[0];
      return next ? `<span class="next-label">Next scheduled follow-up</span><b>${esc(next.name)}</b> <span class="ref">${esc(next.ref)}</span> · ${fmtDate(next.followUp)} · ${esc(next.status)}`
        : '<span class="next-label">Next scheduled follow-up</span>None scheduled';
    },
    seed: () => [
      P('PT-0001', 'Maria Santos', -7, '08:30', 'Chest X-ray', 'Dr. Andrea Lim', 0, 'Pending Follow-up', 'Results ready; schedule review with physician'),
      P('PT-0002', 'Rafael Mendoza', -10, '10:00', 'Follow-up Consultation', 'Dr. Paolo Ramos', -2, 'Awaiting Response', 'SMS sent; no reply yet'),
      P('PT-0003', 'Ana Cruz', -3, '13:30', 'Ultrasound', 'Dr. Carla Reyes', 2, 'Contacted', 'Confirmed by phone'),
      P('PT-0004', 'Kristine Villanueva', -14, '09:00', 'Laboratory (CBC)', 'Dr. Paolo Ramos', -4, 'Unable to Reach', 'Two calls, no answer; try email'),
      P('PT-0005', 'Grace Tan', -5, '11:00', 'Mammogram', 'Dr. Carla Reyes', 9, 'Pending Follow-up', 'Annual screening reminder'),
      P('PT-0006', 'Liam Garcia', -2, '14:00', 'Consultation', 'Dr. Paolo Ramos', 5, 'Rescheduled', 'Moved at patient\'s request'),
      P('PT-0007', 'Bea Castillo', -6, '15:00', 'Prenatal Check-up', 'Dr. Carla Reyes', 1, 'Contacted', 'Reminded to bring lab results'),
      P('PT-0008', 'Daniel Aquino', -20, '08:00', 'ECG', 'Dr. Andrea Lim', -9, 'Completed', 'Follow-up visit done'),
      P('PT-0009', 'Sofia Navarro', -8, '10:30', 'Follow-up Consultation', 'Dr. Paolo Ramos', -1, 'Pending Follow-up', 'Bring blood pressure log'),
      P('PT-0010', 'Mark Bautista', -1, '09:30', 'Ultrasound', 'Dr. Carla Reyes', 14, 'Pending Follow-up', '')]
  });
})();
