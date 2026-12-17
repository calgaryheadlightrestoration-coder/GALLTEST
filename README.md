# Local Handyman Services — Prototype

Clean two-page website prototype (`Home` and `About`) for a solo, owner-operated local handyman service.

## Pages & Navigation
- `/` — Main landing page (Hero, Showcase Placeholders, Before/After Slider Preview, About Highlight, Comparison & Scope Helper, Services, Client Review Placeholders, and Contact / Free Quote Form)
- `/about` — Owner-operated About page
- Header links for **Services** and **Contact** scroll directly to `#services` and `#quote-form` at the bottom of the main page (and navigate cleanly back from `/about`).

## Run Locally

```bash
npm install
npm run dev
```

## Build & Deploy to Vercel
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **SPA Routing:** Configured via `vercel.json`
