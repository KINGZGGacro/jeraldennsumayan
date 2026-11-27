// Subtle, professional motion: fade-up on scroll with a light stagger.
// Skipped entirely for reduced-motion users; content is visible if JS fails.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('motion');
  const groups = [
    '.section-head', '.split > :not(.section-head)', '.proof > div', '.grid > *', '.chips li',
    '.timeline', '.checks li', '.project .p-info', '.project .p-visual', '.steps li', '.contact > *'
  ];
  const els = [];
  groups.forEach(sel => document.querySelectorAll(sel).forEach((el, i) => {
    if (el.closest('.cover') || el.dataset.reveal) return;
    el.dataset.reveal = '';
    el.style.setProperty('--d', Math.min(i % 8, 6) * 70 + 'ms');
    els.push(el);
  }));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  // Left/right slides: text columns come from the left, visuals and right columns from the right,
  // and cards in a row alternate.
  const dir = (sel, d) => document.querySelectorAll(sel).forEach(el => { if (el.dataset.reveal !== undefined) el.dataset.dir = d; });
  dir('.section-head, .project .p-info, .split > .section-head, .timeline, .checks li', 'left');
  dir('.project .p-visual, .split > :not(.section-head)', 'right');
  document.querySelectorAll('.grid, .steps, .proof').forEach(g => [...g.children].forEach((c, i) => { if (c.dataset.reveal !== undefined) c.dataset.dir = i % 2 ? 'right' : 'left'; }));
  els.forEach(el => io.observe(el));
})();
