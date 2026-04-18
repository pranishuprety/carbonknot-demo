# Carboknot — Demo Dashboard

Live, deployable demo of the **Carboknot** carbon-receipt experience.
A bold green-and-black editorial dashboard that visualizes the data the
Carboknot browser extension produces at checkout.

> Companion to the Carboknot extension repo:
> [github.com/Binayak012/CarboKnot](https://github.com/Binayak012/CarboKnot)

## What it is

- A **Next.js 14 (App Router)** site that runs on mock data — no backend
  required. Anyone can open it and see the full product surface.
- The same component contracts (`ViewRow`, `Trace`, `useHistory`,
  `useCacheStats`) used by the real extension. Swapping the mock layer
  for a live data adapter is a one-file change in `lib/`.
- An editorial design system: oversized typography, hard-edged tiles,
  acid-green accent on near-black, scroll-triggered bottom dock instead
  of a conventional navbar.

## Sections

| #  | Section          | What it shows                                        |
|----|------------------|------------------------------------------------------|
| 01 | Trend            | 30-day daily emission curve (area / bar)             |
| 02 | Budget           | Monthly cap usage, top emitter, heaviest / lightest |
| 03 | Categories       | Ledger-style ranked carbon inventory                 |
| 04 | Recent           | Sortable activity log with merchant / source chips   |
| 05 | Privacy receipt  | Audit printout — what was shared this session       |
| 06 | Methodology      | EXIOBASE / Climatiq version + scope                  |

## Local development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Edit `app/page.tsx` for layout, `app/globals.css` for the tile / dock
styling.

## Deploy on Vercel

The fastest path:

1. Push this repo to GitHub.
2. Go to <https://vercel.com/new>, **Import** the repo.
3. Framework preset: **Next.js** (auto-detected). Click **Deploy**.

That's it. No env vars required for the demo.

If you want a custom domain, add it under Vercel → Project → Settings →
Domains. Update `metadataBase` in `app/layout.tsx` to match.

## Data flow

```
hooks/useHistory.ts       → MOCK_ROWS (lib/mock.ts)
hooks/useCacheStats.ts    → constant mock
lib/types.ts              → ViewRow, Trace, ClimatiqCacheStats
lib/utils-dashboard.ts    → buildDailyTrend, buildCategoryTotals, …
```

To wire to the real extension data, replace the body of
`hooks/useHistory.ts` with a call into your storage / API layer. The
rest of the UI is decoupled.

## Stack

- Next.js 14 · React 18 · TypeScript
- Tailwind CSS 3 (custom token system in `globals.css`)
- Recharts for charts
- Lucide icons
- shadcn primitives (`components/ui/*`) where useful

## License

MIT — see the parent repo for details.
