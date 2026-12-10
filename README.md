# Suhaib Abuafifeh — AI & Data Science Portfolio

Bilingual (English LTR / Arabic RTL) personal portfolio website for **Suhaib Abuafifeh**, an Artificial Intelligence & Data Science undergraduate at **Tafila Technical University**, Jordan.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Icons:** `lucide-react` + custom SVG brand icons
- **Fonts:** `Syne`, `Plus Jakarta Sans`, `IBM Plex Sans Arabic`, and `JetBrains Mono` via `next/font/google`

## Key Features

- **Bilingual EN / AR Experience:** Full left-to-right (English) and right-to-left (Arabic) layout switching with `localStorage` persistence and pre-paint direction initialization.
- **Interactive AI Workspace:** Hero developer keycap cluster and SVG workflow graph with pointer tilt and reduced-motion static fallback.
- **Code-Formed Portrait Reveal:** Client-side HTML5 Canvas animation that samples the local portrait (`/images/suhaib-portrait.jpg`) in-browser, assembles code particles into the portrait silhouette, and transitions cleanly to the original photo with replay, hide, reduced-motion, and `<noscript>` support.
- **Projects & Case Studies:** Featured editorial spreads (**Murattab**, **FinX**) and additional projects (**FinX Marketing**, **ATHAR**, **MB Barber Shop**, **Ranosh Casting Agency**, **Mohammad Joudeh**, **Haneen Baccouch**) with an accessible case study dialog.
- **Education & Leadership:** Interactive timeline cards covering Tafila Technical University and Fintech Rally 2026 — University Edition.
- **Certificates & Digital Badges:** All 16 credentials with category filtering, matched local badge artwork, issuer placeholders where artwork is unavailable, and transparent verification indicators.
- **Services & Contact:** Toggleable services linking into a `mailto:` email composer, one-click email copy, and interactive signal visual.

## Getting Started

1. **Install dependencies:**

```bash
npm install
```

2. **Run the development server:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Lint & Production Build:**

```bash
npm run lint
npm run build
npm run start
```

## Content Maintenance

All portfolio data is centralized under `src/data/` (`profile.ts`, `skills.ts`, `projects.ts`, `certificates.ts`, `services.ts`, `translations.ts`). See [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) for step-by-step instructions on updating your academic year, projects, certificates, portrait, or public CV link.
