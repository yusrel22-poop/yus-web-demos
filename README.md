# Web demos by Yus

Three small websites built by hand with HTML, CSS and vanilla JavaScript, each showing a service I offer. The businesses are fictional.

Live hub: https://yus-web-demos.netlify.app/

| Demo | What it shows | Live link | Code |
|---|---|---|---|
| Ember & Oat Coffee House | Business landing page from a design: sticky nav, menu tabs, live open/closed hours, reservation form, fully responsive | https://yus-web-demos.netlify.app/cafe/ | [`cafe/`](cafe/) |
| Kinetic Care Physio, before and after | A desktop-only site fixed for mobile: viewport, fluid widths, grid and flex, price table that stacks into cards on phones, larger tap targets | https://yus-web-demos.netlify.app/layout-fix/ | [`layout-fix/`](layout-fix/) |
| Sharp & Co. Barbers | Booking form backed by Supabase: taken times greyed out live, double bookings blocked by the database | https://yus-web-demos.netlify.app/booking/ | [`booking/`](booking/) |

## Booking demo and Supabase

- `booking/schema.sql` holds the table, row level security policy and the `taken_slots` helper.
- The browser uses only Supabase's publishable key. Row level security lets that key add a booking and nothing else: it can't read, edit or delete anyone's data.
- Database checks validate the phone number, date range and opening hours, and a unique constraint stops two bookings in the same slot.

## Running it

No build step. Open `index.html` with any static server, for example `npx serve .`, or deploy the folder to Netlify as is.
