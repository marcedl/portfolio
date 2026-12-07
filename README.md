# Marcela De Leon — portfolio

Personal site with career timeline, projects and learning log. Built with **React + Vite** and **D3.js**.

## Run locally

```bash
npm install
npm run dev
```

## Edit content

All text lives in `src/data.js` (roles, projects, learning log, education). Components read from it, so you rarely need to touch the JSX.

| File | What it does |
|---|---|
| `src/components/Bubbles.jsx` | Hero: D3 force simulation of bubbles clustering into career domains (reacts to the cursor) |
| `src/components/Timeline.jsx` | Career timeline in two lanes, with role details |
| `src/components/ProjectGraph.jsx` | Force graph linking projects and skills (hover, drag, filter) |
| `src/index.css` | Colors, type and layout |

Animations respect `prefers-reduced-motion`.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repository.
3. Vercel detects Vite automatically (build: `npm run build`, output: `dist`). Click **Deploy**.
