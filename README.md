# Belqora

**One Ecosystem. Every Industry. Smarter Operations.**

The official Belqora corporate website — a multi-industry technology ecosystem under
**Belvo Ventures Group (BVG)**. 101 software products across 12 categories, 6 portal
environments, and a 20-category connected business ecosystem.

A persistent WebGL layer (Three.js) renders the "dual-horizon" scene — graded sky, sunset
horizon, reflective ground plane, the **Belqora brand mark as a live 3D particle field**,
an ecosystem constellation and a parallax dust field — behind the DOM. Every route change
triggers a coordinated camera warp in WebGL and a tilted horizon wipe in the DOM, so the two
read as one move.

The brand mark itself is built from the supplied artwork: `npm run brand` extracts the mark
from the brand sheet, keys out the page background, and writes `public/images/brand/mark.png`.
That single asset is the source of truth for **every** particle rendering — the nav logo, the
footer logo, the page-transition flash and the 3D mark in the hero. Each is a live particle
field that scatters away from the cursor and springs back when hovered.

---

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # serve the production build
```

## Verify it

```bash
npm run audit    # headless (jsdom) render + content audit — 35 checks
npm run smoke    # headless render of every route — error check
npm run brand    # re-extract the brand mark from the supplied artwork
npm run shots    # headless Chromium screenshots of every route (visual QA)
node src/__smoke__/brand.mjs   # verify the brand particle sampling — 22 checks
```

Both run without a browser. `audit` asserts the site satisfies the Belvo Ventures Group
development brief: all 101 products, 12 categories, 26 named portals, 6 portal environments,
20 ecosystem categories, 40 reference platforms, the official tagline, the planned-status
labels and the brand-integrity flags.

---

## Structure

```
src/
├── data/            # the brief, as data
│   ├── products.js    12 categories · 101 products
│   ├── portals.js     6 portal environments · 26 named portals
│   ├── ecosystem.js   20 categories · 40 reference platforms
│   ├── site.js        brand, navigation, mega-menus, brand-integrity flags
│   ├── blog.js        articles
│   ├── careers.js     teams, roles, benefits, hiring process
│   └── team.js        leadership, development timeline
├── three/
│   ├── SceneCanvas.jsx   the WebGL scene (sky, ground, clouds, brand mark, network, dust)
│   └── brandParticles.js samples the brand mark into coloured particle targets
├── scripts/
│   ├── extract-brand.mjs extracts the mark from the supplied brand artwork
│   └── screenshot.mjs    headless-Chromium visual QA
├── components/      # nav, mega-menus, search, footer, page transition, cards, UI kit
│   └── ParticleLogo.jsx  the cursor-reactive brand mark (canvas particle field)
├── pages/           # 15 routes
├── styles/          # design tokens → site chrome → pages
└── __smoke__/       # headless verification harness
```

## Pages

`/` · `/about` · `/vision` · `/ecosystem` · `/industries` · `/products` ·
`/products/:slug` · `/portals` · `/connected-ecosystem` · `/ai-innovation` · `/blog` ·
`/blog/:slug` · `/careers` · `/contact`

## Scope

This is the **corporate website and its informational content** only. All products, portals
and platforms are shown as conceptual representations. No SaaS application, portal,
authentication, subscription, billing, backend or integration is built. Products that have
not launched are labelled *In Development* or *Planned*, and third-party platforms are
presented strictly as ecosystem references.

See [`BELQORA-DELIVERABLES.md`](./BELQORA-DELIVERABLES.md) for the sitemap, the
brand-integrity items flagged for confirmation, and the development timeline.

## Stack

React 18 · Vite 5 · React Router 6 · Framer Motion 11 · Three.js (raw WebGL) ·
self-hosted Fontsource variable fonts (Plus Jakarta Sans, JetBrains Mono, Caveat) ·
Poppins for the brand wordmark.

`npm run shots` renders the built site in headless Chromium (bundled via
`@sparticuz/chromium`, no system browser required) and writes screenshots to
`screenshots/`. It also fails the run if any route logs a browser error.
