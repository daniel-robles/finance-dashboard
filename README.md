## Smart Personal Finance Dashboard

Full-stack demo app built with:
- Next.js 14 (App Router)
- Tailwind CSS
- Chart.js + `react-chartjs-2`
- Lucide React
- TypeScript

### Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Notes

- The app ships with seeded mock transactions (10+ across Food, Transport, Entertainment, Health, Shopping, Bills).
- Adding an expense uses a simple Next.js Route Handler (`/api/expenses`) backed by an in-memory store (refresh resets data).

