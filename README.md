# Kumon Learn 🦁

A Kumon-style maths web app for young children (designed for a 4-year-old). Visual-only — bright colours and animations, no audio.

Live site: **https://mkb-123.github.io/kumonlearn/**

## What it covers

Six early-years Kumon levels with progressive difficulty:

| Level | Focus |
|-------|-------|
| 7A 🦁 | Counting numbers 1 → 30 (tap them in order) |
| 6A 🐬 | Number recognition & ordering to 50 |
| 5A 🚀 | Missing numbers in sequences + tracing digits |
| 4A 🦖 | Longer sequences up to 220 |
| 3A 🚒 | Beginning addition (+1, +2, +3) with visual dots |
| 2A 🤖 | Sums up to 10 |

Each level has 10 worksheets that get progressively harder. Complete 8 worksheets at 8/10 or better to unlock the next level. Every completed worksheet earns a sticker; collect them all in the sticker book.

## Development

```bash
npm install
npm run dev          # http://localhost:5173/kumonlearn/
npm run build        # production build to dist/
npm run preview      # serve the built bundle
npm run typecheck    # tsc --noEmit
```

## Deployment to GitHub Pages

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and deploys on every push to `main`.

**One-time setup in the repo on GitHub:** go to **Settings → Pages → Build and deployment → Source** and select **"GitHub Actions"**. Without this, the workflow's deploy step will fail.

The app uses `HashRouter`, so deep links like `/#/level/7A` work on GitHub Pages without any 404 fallback.

## Parent zone

The parent zone (reset progress, view per-level stats) is reachable via a **long-press** (~1.2s) on the small gear icon in the bottom nav. The short tap does nothing — this keeps small children from accidentally landing there.

## Storage

All progress lives in `localStorage` under the key `kumonlearn:v1`. No backend, no accounts, no data leaves the device.

## Tech

Vite · React 18 · TypeScript · React Router (HashRouter) · framer-motion · canvas-confetti
