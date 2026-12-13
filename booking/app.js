import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// Public (publishable) key: safe to ship in the browser. Row level security decides what it can do.
const SUPABASE_URL = 'https://cyfkeoepfvsfuxxxadlf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Haukf23iyHIMGOKz4Iiumg_6UZiDXfK';
const db = createClient(SUPABASE_URL, SUPABASE_KEY);

const form = document.getElementById('booking');
const F = form.elements;
const dateInput = document.getElementById('date');
const slotsEl = document.getElementById('slots');
const hint = document.getElementById('slot-hint');
const msg = document.getElementById('msg');
const submitBtn = document.getElementById('submit');
let selectedTime = null;

// Opening hours: 10:00 to 20:00, every 30 minutes
const TIMES = [];
for (let h = 10; h < 20; h++) TIMES.push(`${String(h).padStart(2, '0')}:00`, `${String(h).padStart(2, '0')}:30`);

const toLocalISO = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const today = new Date();
const max = new Date(); max.setDate(max.getDate() + 60);
dateInput.min = toLocalISO(today);
dateInput.max = toLocalISO(max);

function say(text, kind = '') { msg.textContent = text; msg.className = 'msg ' + kind; }

async function loadSlots() {
  selectedTime = null;
  slotsEl.innerHTML = '';
  if (!dateInput.value) { hint.textContent = 'Choose a date to see free times.'; return; }
  hint.textContent = 'Checking free times...';
  const { data, error } = await db.rpc('taken_slots', { d: dateInput.value });
  if (error) { hint.textContent = 'Could not load times. Please try again.'; return; }
  const taken = new Set((data || []).map(t => String(t).slice(0, 5)));
  const isToday = dateInput.value === toLocalISO(new Date());
  const nowMins = new Date().getHours() * 60 + new Date().getMinutes();
  let free = 0;
  TIMES.forEach(t => {
    const [h, m] = t.split(':').map(Number);
    const past = isToday && h * 60 + m <= nowMins;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'slot'; b.textContent = t;
    b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false');
    b.disabled = taken.has(t) || past;
    if (!b.disabled) free++;
    b.addEventListener('click', () => {
      slotsEl.querySelectorAll('.slot').forEach(s => s.setAttribute('aria-checked', 'false'));
      b.setAttribute('aria-checked', 'true');
      selectedTime = t;
      hint.textContent = `Selected ${t}.`;
    });
    slotsEl.appendChild(b);
  });
  hint.textContent = free ? `${free} free times. Struck-out times are taken.` : 'Fully booked. Please try another day.';
}
dateInput.addEventListener('change', loadSlots);

form.addEventListener('submit', async e => {
  e.preventDefault();
  const name = F.name.value.trim();
  const phone = F.phone.value.trim();
  const notes = F.notes.value.trim();
  F.name.classList.toggle('invalid', name.length < 2);
  F.phone.classList.toggle('invalid', !/^[0-9+() -]{6,20}$/.test(phone));
  dateInput.classList.toggle('invalid', !dateInput.value);
  if (!dateInput.value || !selectedTime) return say('Please pick a date and a free time.', 'err');
  if (name.length < 2 || !/^[0-9+() -]{6,20}$/.test(phone)) return say('Please check your name and phone number.', 'err');

  submitBtn.disabled = true; say('Saving your booking...');
  const { error } = await db.from('bookings').insert({
    customer_name: name,
    phone,
    service: F.service.value,
    booking_date: dateInput.value,
    booking_time: selectedTime,
    notes: notes || null,
  });
  submitBtn.disabled = false;

  if (error) {
    if (error.code === '23505') { say('Sorry, someone just took that time. Please pick another.', 'err'); return loadSlots(); }
    return say('Something went wrong, the booking was not saved. Please try again.', 'err');
  }
  say(`Booked! ${F.service.value} on ${dateInput.value} at ${selectedTime}. See you, ${name}.`, 'ok');
  F.name.value = ''; F.phone.value = ''; F.notes.value = '';
  loadSlots();
});
