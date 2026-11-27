const KEY = 'js-portfolio-appts';
const $ = s => document.querySelector(s);
document.getElementById('year').textContent = new Date().getFullYear();

const ABBR = {
  HTN: 'Hypertension', DM2: 'Type 2 diabetes mellitus', SOB: 'Shortness of breath',
  CP: 'Chest pain', URI: 'Upper respiratory infection', UTI: 'Urinary tract infection',
  BP: 'Blood pressure', CBC: 'Complete blood count', ECG: 'Electrocardiogram',
  EKG: 'Electrocardiogram', PRN: 'As needed', NPO: 'Nothing by mouth', HX: 'History',
  FX: 'Fracture', CHF: 'Congestive heart failure', COPD: 'Chronic obstructive pulmonary disease',
  OB: 'Obstetrics', PE: 'Physical exam', PNA: 'Pneumonia', CXR: 'Chest X-ray', CT: 'Computed tomography', MRI: 'Magnetic resonance imaging', STAT: 'Immediately'
};

// ---------- Scheduler ----------
const today = new Date();
const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const plus = n => { const d = new Date(today); d.setDate(d.getDate() + n); return iso(d); };
const SAMPLE = [
  { patient: 'Maria Santos', date: plus(0), time: '09:00', dept: 'Radiology', reason: 'CXR, r/o PNA' },
  { patient: 'Jose Reyes', date: plus(0), time: '10:30', dept: 'General Medicine', reason: 'URI, cough x 5 days' },
  { patient: 'Ana Cruz', date: plus(1), time: '14:00', dept: 'OB-GYN', reason: 'Prenatal check-up' },
  { patient: 'Liam Garcia', date: plus(2), time: '08:30', dept: 'Cardiology', reason: 'Follow-up for HTN' }
].map((a, i) => ({ ...a, id: Date.now() + i, done: false }));

let appts;
try { appts = JSON.parse(localStorage.getItem(KEY)) || SAMPLE; } catch { appts = SAMPLE; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(appts)); } catch {} };

const form = $('#apptForm');
form.date.min = iso(today);
[...form.dept.options].slice(1).forEach(o => $('#filterDept').add(new Option(o.value, o.value)));

const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmtTime = t => new Date(`2000-01-01T${t}`).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const fmtDate = d => new Date(d + 'T00:00').toLocaleDateString([], { month: 'short', day: 'numeric' });

function render() {
  const q = $('#search').value.trim().toLowerCase();
  const dept = $('#filterDept').value;
  const list = appts
    .filter(a => (!dept || a.dept === dept) && (a.patient + ' ' + a.reason).toLowerCase().includes(q))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  const t = iso(today);
  $('#stats').innerHTML =
    `<span><b>${appts.length}</b> total</span><span><b>${appts.filter(a => a.date === t).length}</b> today</span><span><b>${appts.filter(a => a.done).length}</b> completed</span>`;

  $('#apptList').innerHTML = list.length ? list.map(a => `
    <li class="appt${a.done ? ' done' : ''}">
      <div class="when"><b>${fmtTime(a.time)}</b>${fmtDate(a.date)}</div>
      <div><div class="who">${esc(a.patient)}</div>
        <div class="meta"><span class="tag">${esc(a.dept)}</span>${esc(a.reason)}</div></div>
      <div class="actions">
        <button class="icon" data-act="done" data-id="${a.id}" aria-label="${a.done ? 'Mark not done' : 'Mark done'}: ${esc(a.patient)}">${a.done ? '↺' : '✓'}</button>
        <button class="icon" data-act="del" data-id="${a.id}" aria-label="Remove ${esc(a.patient)}">✕</button>
      </div>
    </li>`).join('') : '<li class="empty">No appointments match.</li>';
}

form.reason.addEventListener('input', () => {
  const found = (form.reason.value.toUpperCase().match(/\b[A-Z0-9]{2,5}\b/g) || []).filter(w => ABBR[w]);
  $('#termHint').textContent = found.length ? found.map(w => `${w} = ${ABBR[w]}`).join(' · ') : '';
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const a = Object.fromEntries(new FormData(form));
  Object.keys(a).forEach(k => a[k] = a[k].trim());
  const err = $('#formError');
  if (Object.values(a).some(v => !v)) { err.textContent = 'Please fill in every field.'; return; }
  if (appts.some(x => x.dept === a.dept && x.date === a.date && x.time === a.time)) {
    err.textContent = `${a.dept} already has a patient at ${fmtTime(a.time)} on ${fmtDate(a.date)}. Pick another time.`;
    return;
  }
  err.textContent = '';
  appts.push({ ...a, id: Date.now(), done: false });
  save(); render(); form.reset(); $('#termHint').textContent = '';
  form.patient.focus();
});

$('#apptList').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const id = +b.dataset.id;
  if (b.dataset.act === 'del') appts = appts.filter(a => a.id !== id);
  else appts = appts.map(a => a.id === id ? { ...a, done: !a.done } : a);
  save(); render();
});
$('#search').addEventListener('input', render);
$('#filterDept').addEventListener('change', render);
render();


// ---------- Appointment tracker (Demo 03) ----------
// Fallback copy for when the page is opened as a local file (fetch is blocked there)
const TRK_FALLBACK = [["Maria Santos","2026-11-30","08:30","Chest X-ray","Dr. Andrea Lim","Completed","2026-12-07","Results forwarded to physician"],["Jose Reyes","2026-11-30","10:00","ECG","Dr. Paolo Ramos","Completed","","Normal sinus rhythm per report"],["Ana Cruz","2026-11-30","13:30","Pelvic ultrasound","Dr. Carla Reyes","Confirmed","","Full bladder prep reminded"],["Liam Garcia","2026-12-01","09:00","Consultation","Dr. Paolo Ramos","Rescheduled","2026-12-03","Patient request"],["Grace Tan","2026-12-01","11:00","Mammogram","Dr. Carla Reyes","Confirmed","","No deodorant on exam day"],["Rafael Mendoza","2026-12-01","14:00","Knee X-ray","Dr. Andrea Lim","No-show","2026-12-04","Call and send reminder"],["Kristine Villanueva","2026-12-02","08:00","CBC","Dr. Paolo Ramos","Pending","","Awaiting confirmation"],["Mark Bautista","2026-12-02","10:30","Abdominal ultrasound","Dr. Carla Reyes","Confirmed","","NPO 8 hours before"],["Sofia Navarro","2026-12-02","15:00","Follow-up for HTN","Dr. Paolo Ramos","Pending","2026-12-16","Bring BP log"],["Daniel Aquino","2026-12-03","09:30","Chest X-ray","Dr. Andrea Lim","Cancelled","","Patient rebooked elsewhere"],["Bea Castillo","2026-12-03","13:00","Prenatal check-up","Dr. Carla Reyes","Confirmed","2026-12-31","Second trimester"],["Miguel Torres","2026-12-04","10:00","Spine X-ray","Dr. Andrea Lim","Pending","","Needs referral copy"]];
(async () => {
  const body = $('#trkBody'); if (!body) return;
  const STATUSES = ['Pending', 'Confirmed', 'Completed', 'Rescheduled', 'No-show', 'Cancelled'];
  const CLS = { Pending: 'pend', Confirmed: 'conf', Completed: 'ok', Rescheduled: 'res', 'No-show': 'no', Cancelled: 'res' };
  let rows;
  try { rows = await (await fetch('samples/appointments.json')).json(); }
  catch { rows = TRK_FALLBACK; }
  rows = rows.map(([name, date, time, service, provider, status, follow, remarks]) => ({ name, date, time, service, provider, status, follow, remarks }));
  const fmt = (d, t) => new Date(`${d}T${t || '00:00'}`).toLocaleString([], t ? { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' } : { month: 'short', day: 'numeric' });
  STATUSES.forEach(v => $('#trkStatus').add(new Option(v, v)));
  [...new Set(rows.map(r => r.provider))].forEach(v => $('#trkProvider').add(new Option(v, v)));

  function draw() {
    const st = $('#trkStatus').value, pr = $('#trkProvider').value;
    body.innerHTML = rows.map((r, i) => (st && r.status !== st) || (pr && r.provider !== pr) ? '' : `
      <tr class="st-${CLS[r.status]}">
        <td>${esc(r.name)}</td><td>${fmt(r.date, r.time)}</td><td>${esc(r.service)}</td><td>${esc(r.provider)}</td>
        <td><select class="s ${CLS[r.status]}" data-i="${i}" aria-label="Status for ${esc(r.name)}">${STATUSES.map(s => `<option${s === r.status ? ' selected' : ''}>${s}</option>`).join('')}</select></td>
        <td>${r.follow ? fmt(r.follow) : '—'}</td><td>${esc(r.remarks)}</td>
      </tr>`).join('') || '<tr><td colspan="7" class="empty">No appointments match.</td></tr>';
    const n = s => rows.filter(r => r.status === s).length;
    $('#trkCounts').innerHTML = [['Total', rows.length], ['Confirmed', n('Confirmed')], ['Pending', n('Pending')], ['Completed', n('Completed')], ['No-show', n('No-show')]]
      .map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`).join('');
  }
  body.addEventListener('change', e => { const i = e.target.dataset.i; if (i != null) { rows[i].status = e.target.value; draw(); } });
  $('#trkStatus').addEventListener('change', draw);
  $('#trkProvider').addEventListener('change', draw);
  draw();
})();
