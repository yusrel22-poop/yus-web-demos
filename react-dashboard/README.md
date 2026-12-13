# Leafy Lane dashboard (React + Tailwind)

A sales dashboard for a fictional plant shop. Live: https://yus-web-demos.netlify.app/dashboard/

- Stat cards compare the chosen range (7, 30 or 45 days) with the period before it
- Weekly revenue chart drawn in plain SVG, no chart library
- Top products with progress bars
- Orders table with search, status filters, sorting and pages; it turns into cards on phones
- Dark mode that remembers your choice

Sample data is generated from a fixed seed in `src/data.js`, so everyone sees the same shop.

```bash
npm install
npm run dev
npm run build   # outputs to ../dashboard
```
