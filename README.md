# Muhammad Fariz Afiq — Editorial Portfolio Website

Static portfolio website built with **TypeScript + Vite**, styled in a **Modern Editorial** aesthetic using **Poppins** and a custom indigo/navy/black-white color system, ready for 1-click deployment to **Vercel**.

## Highlights
- **Top 1:1 Editorial Profile Card** (`public/media/profile/profil.webp`) & Instagram `@fariz_afk`
- **Pure-Image Interactive Hover Gallery** directly below the Hero section
- **10 Curated Portfolio Works** including the **11-Slide Presentation Deck (AMH 2026)**, MABIMS, Wisuda & Event, Daily PIH, RDKFM, and Personal Project (`@parisGFX`)
- **6 Grouped Deep-Dive Case Studies** (`MABIMS 2026`, `Personal Project`, `RDKFM`, `Daily PIH`, `Wisuda & Event`, and `Presentation Deck` with built-in 11-slide interactive viewer)
- **Published Journalism & Writings (`src/data/writings.ts`)** linking to Kompasiana & Kumparan articles
- **Skills & Tools**: Figma, CapCut, Presentation Deck, Adobe Photoshop, InDesign, Lightroom, and Journalism

## Local Development
```bash
npm install
npm run dev
```

## Updating Raw Assets
Original high-resolution assets live in `asset/`. After adding or renaming files there, regenerate the optimized WebP images and rendered deck slides in `public/media/`:
```bash
python scripts/optimize-assets.py
```

## Production Build & Typecheck
```bash
npm run typecheck
npm run build
npm run preview
```

## Deploy to Vercel
`vercel.json` is preconfigured for Vite (`buildCommand: "npm run build"`, `outputDirectory: "dist"`):
1. Push `e:\ts7\web` (including `public/media/`) to GitHub/GitLab/Bitbucket and import at [vercel.com/new](https://vercel.com/new).
2. Or deploy directly via CLI:
   ```bash
   npx vercel --prod
   ```
