# The Sales Ledger

A sales performance dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS v4** and **Recharts**, structured with **atomic design**. It compares mock sales data for **2022, 2023 and 2024**, modeled on the shape of Kaggle's well-known [Sample Superstore dataset](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final) (Furniture / Office Supplies / Technology, monthly order totals).

![Next.js 15](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8) ![Recharts](https://img.shields.io/badge/Recharts-3-8884d8)

## What this project is

A landing page (`/`) links to a dashboard (`/dashboard`) that shows:

- **Three-year KPI strip** — total sales for 2022 / 2023 / 2024 with year-over-year growth badges. Clicking a card selects that year everywhere else on the page.
- **A chart panel** for the selected year with:
  - **Bar chart** — stacked monthly sales by category (Furniture, Office Supplies, Technology).
  - **Line chart** — total monthly sales trend.
  - **Pie chart** — category share for the selected year.
- **Custom filter input** — a "minimum monthly sales" threshold field. Months (or categories, on the pie view) below the threshold drop out of the chart, and the panel tells you how many of the 12 months are currently shown.
- **Chart type switcher** — segmented Bar / Line / Pie control, all rendered with Recharts.
- **API-backed data** — the dashboard doesn't import mock data directly. It calls `GET /api/sales`, a real Next.js Route Handler, over `fetch`. That handler currently returns generated data, but because the component only knows about the HTTP contract, pointing it at a real backend/API is a one-file change (see [Swapping in a real API](#swapping-in-a-real-api)).

### Why "mock, modeled on Kaggle" instead of a downloaded CSV

Kaggle datasets require an authenticated account and API token to download, which isn't available in this environment. Rather than invent an unrelated dataset, the mock generator (`src/lib/mock-sales-data.ts`) reuses the real category names, order of magnitude, and seasonal shape (slow Q1, back-to-school bump, holiday peak) from the Superstore dataset, and synthesizes monthly rows with a seeded pseudo-random generator so the numbers are stable between page loads. Swap it for the real CSV any time — see below.

## Project structure (atomic design)

```
src/
  app/
    page.tsx                 # Landing page
    dashboard/page.tsx       # Thin route shell -> renders <SalesDashboard />
    api/sales/route.ts       # Mock "backend" endpoint the dashboard fetches from
    layout.tsx, globals.css  # Fonts + design tokens
  components/
    atoms/                   # Button, Badge, NumberField, SegmentedOption
    molecules/               # KpiCard, YearTabs, ChartTypeSwitcher, ThresholdFilter
    organisms/                # DashboardHeader, SalesSummaryStrip, SalesChartPanel,
                               # SalesChart (Recharts), SalesDashboard (data + state)
    templates/                # DashboardTemplate (layout skeleton, no data knowledge)
  lib/
    mock-sales-data.ts       # Seeded mock data generator (Kaggle-shaped)
    fetch-sales.ts           # fetch() wrapper the dashboard calls
    format.ts                # currency / percent formatting helpers
  types/
    sales.ts                 # Shared TypeScript types
```

**Atomic design mapping**: atoms are style-only primitives with no business logic; molecules combine a couple of atoms into one interactive unit (e.g. a labeled number field + reset button); organisms combine molecules (and, at the top, own data-fetching and state) into a full section of the page; the template arranges organisms into the page layout without knowing anything about sales data; the page (`dashboard/page.tsx`) wires the template to real content. The dashboard route started as an empty shell and the `<SalesDashboard />` organism was added into it afterwards — that seam is still visible as a comment in the file and in the git history (see commits below).

## Getting started

**Requirements:** Node.js 20+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the app
# http://localhost:3000           -> landing page
# http://localhost:3000/dashboard -> the dashboard
```

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # ESLint
```

> Fonts (Fraunces, Inter, IBM Plex Mono) are loaded via `next/font/google` and are fetched from Google Fonts **once**, on your first build/dev run, then self-hosted — this requires internet access the first time you build.

## Enhancements implemented

- **Custom filter input** — `src/components/molecules/ThresholdFilter.tsx`, wired up in `SalesDashboard.tsx`. Filters chart data live, with a "Reset" action.
- **API integration (architecture)** — the dashboard never imports mock data directly. It calls `GET /api/sales` (`src/app/api/sales/route.ts`) via `fetchSalesData()` (`src/lib/fetch-sales.ts`), exactly the way it would call a real backend or third-party API.
- **Multiple chart types** — `src/components/molecules/ChartTypeSwitcher.tsx` toggles Bar / Line / Pie, all rendered with Recharts in `src/components/organisms/SalesChart.tsx`.

### Swapping in a real API

To move from generated data to a live source, you only need to touch `src/app/api/sales/route.ts`:

```ts
// Example: replace the mock call with a real upstream fetch
export async function GET() {
  const upstream = await fetch("https://your-api.example.com/sales", {
    headers: { Authorization: `Bearer ${process.env.SALES_API_KEY}` },
  });
  const years = await upstream.json();
  return NextResponse.json({ source: "live", generatedAt: new Date().toISOString(), years });
}
```

No component code needs to change, since the dashboard only depends on the shape defined in `src/types/sales.ts`.

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router, Route Handlers)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Recharts](https://recharts.org/) for Bar / Line / Pie charts
- [clsx](https://github.com/lukeed/clsx) for conditional class names

## Deploying

The app is a standard Next.js project and deploys as-is to [Vercel](https://vercel.com/new) or any Node.js host that supports Next.js Route Handlers.

## License

MIT — see [LICENSE](./LICENSE).
