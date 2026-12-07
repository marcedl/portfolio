# Marcela De Leon: portfolio

Personal site with career timeline, projects and learning log. Built with **React + Vite** and **D3.js**.

## Run locally

```bash
npm install
npm run dev
```

## Edit content

All text lives in `src/data.js` (profile, roles, projects, learning log, education). Components read from it, so you rarely need to touch the JSX.

| File | What it does |
|---|---|
| `src/components/NetworkMap.jsx` | Hero: D3 world map that replays the career from Monterrey to a global network |
| `src/components/Timeline.jsx` | Career timeline in two lanes; driven by scroll on larger screens, by click on phones |
| `src/components/ProjectGraph.jsx` | Force graph linking projects and skills (hover, drag, filter) |
| `src/useScrollEffects.js` | Scroll-driven timeline step and hero depth effect |
| `src/index.css` | Palette (black, gold, beige), type (Bodoni Moda + Raleway) and layout |

Fonts are self-hosted through `@fontsource`. Animations respect `prefers-reduced-motion`.

## Deploy on Vercel

1. In Vercel: **Add New → Project → Import** this repository.
2. Vercel detects Vite automatically (build: `npm run build`, output: `dist`).
3. Click **Deploy**.
