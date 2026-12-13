// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
  links.classList.toggle('open', !open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false');
  links.classList.remove('open');
}));

// Menu tabs (keyboard friendly)
const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(tab) {
  tabs.forEach(t => {
    const on = t === tab;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  tab.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') selectTab(tabs[(i + 1) % tabs.length]);
    if (e.key === 'ArrowLeft') selectTab(tabs[(i - 1 + tabs.length) % tabs.length]);
  });
});

// Open / closed status based on visitor's clock
(function () {
  const hours = { 0: [8, 17], 6: [8, 21] };
  const now = new Date();
  const [o, c] = hours[now.getDay()] || [7, 20];
  const h = now.getHours() + now.getMinutes() / 60;
  const el = document.getElementById('open-status');
  el.textContent = h >= o && h < c ? `Open now, until ${c}:00` : `Closed now, opens at ${o}:00`;
})();

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Demo reservation form
const form = document.getElementById('reserve-form');
const F = form.elements;
const note = document.getElementById('reserve-note');
F.date.min = new Date().toISOString().split('T')[0];
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  [F.name, F.date].forEach(f => {
    const bad = !f.value.trim();
    f.classList.toggle('invalid', bad);
    if (bad) ok = false;
  });
  note.textContent = ok
    ? `Thanks ${F.name.value.trim()}! Table for ${F.guests.value} requested (demo only, nothing was sent).`
    : 'Please fill in your name and a date.';
});

document.getElementById('year').textContent = new Date().getFullYear();
