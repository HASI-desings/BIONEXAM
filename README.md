# BioNexam

> Your nexus for bioinformatics solutions.

Marketing + catalog site for **BioNexam**, a bioinformatics education and
research-services platform (a project of the Naveed-e-Pakistan welfare
organisation). Design concept: **"biology told through ink in water"** — a
particle DNA double-helix rendered in WebGL flows behind a Swiss-clinical,
minimalist interface.

## Stack

- **Vite + React 18 + TypeScript** with **React Router** (SPA, deep-linkable)
- **three** — custom `ShaderMaterial` particle helix
- **gsap + ScrollTrigger** — scroll/reveal/pin motion system
- **lenis** — smooth scroll
- **react-helmet-async** — per-route SEO
- Plain CSS with design tokens (`src/styles/global.css` + `components.css`)

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # typecheck + production build to /dist
npm run preview    # preview the production build
```

## Folder structure

```
public/
  images/          # WebP lab/science photos (used by the pointer photo-trail & cards)
  helix-fallback.webp, og-image.png, favicon.svg, robots.txt, sitemap.xml
src/
  main.tsx         # app bootstrap (Router, Helmet, Currency providers)
  App.tsx          # route table (all routes lazy-loaded)
  components/      # Navbar, Footer, Layout, ui, sections, forms, course, ScrubRail, DragRail, WorldMap, PhotoTrail, icons
  three/           # HelixScene.ts (engine), helixShaders.ts (GLSL), Helix.tsx (React wrapper + fallbacks)
  lib/             # currency.tsx (PKR⇄USD), submit.ts (form choke-point), motion.ts (gsap hooks)
  pages/           # one file per route
  data/            # ALL content lives here as JSON (see below)
  styles/          # global.css (tokens/typography/buttons), components.css (everything else)
scripts/           # one-off generators for courses.json / services.json
```

## Editing content

All copy and catalog data is data-driven — edit the JSON, the UI re-renders:

| File | Controls |
|------|----------|
| `src/data/courses.json` | The 51 courses (catalog + detail pages). Regenerate via `node scripts/emitCourses.cjs`. |
| `src/data/services.json` | The 44 services. Regenerate via `node scripts/emitServices.cjs`. |
| `src/data/team.json` | Leadership + experts (About page) |
| `src/data/mentors.json` | Mentor marquees (Home + About) |
| `src/data/blog.json` | Blog articles (list + `/community/blog/:slug`) |
| `src/data/faqs.json` | FAQ accordion |
| `src/data/tools.json` / `datasets.json` | Resource directories |
| `src/data/worldDots.json` | Dotted world-map coordinates (About) |

> The two generators keep syllabi/pricing consistent. Edit the source tables
> in `scripts/buildCourses.cjs` / `scripts/emitServices.cjs` and re-run to
> rebuild the JSON, **or** hand-edit the JSON directly for one-off tweaks.

## Forms (no backend yet)

Every form validates on the client and funnels through a single function:
**`src/lib/submit.ts`**. Today it opens a pre-filled `mailto:bionexam@gmail.com`
as a fallback and resolves the animated success state. To wire a real backend
(Formspree, Supabase, etc.), replace the body of `submitForm` — the signature
is stable, so no component changes are needed. A `TODO(backend)` marks the spot.

## Currency

A global **PKR ⇄ USD** toggle (`src/lib/currency.tsx`) converts at
`1 USD = 280 PKR`, persisted in `localStorage` (wrapped in try/catch). Prices
format as `RS 10,020` / `$35.79`.

## Motion & accessibility

- Signature **particle helix**: DPR capped at 1.5, ~half the particles on
  mobile, pauses when the tab is hidden, and falls back to a static image for
  `prefers-reduced-motion` or when WebGL is unavailable.
- All pinning, scrubbing, counters, the photo-trail and the helix noise respect
  `prefers-reduced-motion`.
- Semantic landmarks, labelled inputs, teal focus rings, keyboard-operable
  dropdowns / accordion / modal.

## Deployment (Vercel)

Framework **Vite**, build `npm run build`, output `dist`. `vercel.json`
rewrites all routes to `/index.html` so deep links (e.g.
`/courses/genome-annotation`) don't 404.

## Known limitations / next steps

- Forms have no backend yet (mailto fallback) — plug one into `src/lib/submit.ts`.
- Auth / student dashboard is UI-only (`/login` shows a "launching soon" toast).
- PayFast is referenced only; no real payment integration.
- Team/expert cards use elegant monogram placeholders, not photos.
- A CMS could later drive the blog instead of `blog.json`.
