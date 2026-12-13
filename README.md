# Web demos by Yus

Four small client-style projects that show what I build on Fiverr: landing pages, mobile fixes, forms with a real database, and React apps. The businesses are fictional, the code is real and every demo is live.

**Live:** https://yus-web-demos.netlify.app/

## Demos

| | Demo | What it shows | Built with |
|---|---|---|---|
| 1 | [Ember & Oat Coffee House](https://yus-web-demos.netlify.app/cafe/) | Business landing page: sticky nav, menu tabs, live open or closed hours, reservation form | HTML, CSS, JavaScript |
| 2 | [Kinetic Care, before and after](https://yus-web-demos.netlify.app/layout-fix/) | A desktop-only site fixed for phones, shown side by side with a list of every fix | HTML, CSS (flexbox, grid) |
| 3 | [Sharp & Co. Barbers](https://yus-web-demos.netlify.app/booking/) | Booking form that saves to a database, shows taken times live and blocks double bookings | JavaScript, Supabase |
| 4 | [Leafy Lane dashboard](https://yus-web-demos.netlify.app/dashboard/) | Sales dashboard with stats, a revenue chart, top products and a searchable, sortable orders table | React, Tailwind CSS, Vite |

## Folder guide

```
cafe/              Landing page (demo 1)
layout-fix/        Compare page, with before/ and after/ versions (demo 2)
booking/           Booking page and schema.sql for Supabase (demo 3)
react-dashboard/   React source for the dashboard (demo 4)
dashboard/         Production build of react-dashboard, served as is
index.html         Hub page linking all demos
```

## Notes on the Supabase demo

- `booking/schema.sql` holds the table, the row level security policy and the `taken_slots` helper function.
- The browser only uses Supabase's publishable key. Row level security lets that key add a booking and nothing else, so nobody can read, edit or delete other people's bookings.
- Database checks validate the phone number, date range and opening hours, and a unique constraint stops two bookings in the same slot.

## Running locally

Demos 1 to 3 need no build step: serve the folder with any static server, for example `npx serve .`

Demo 4:

```bash
cd react-dashboard
npm install
npm run dev      # local dev server
npm run build    # writes the production build to ../dashboard
```

## Deploying

The repository root is the site. Drag the folder (or a zip of it) onto Netlify, or connect this repository with no build command and `.` as the publish directory.

## Contact

Available for small web projects on Fiverr: **yus_rel**
