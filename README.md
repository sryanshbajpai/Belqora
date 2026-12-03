# Belqora

**One Ecosystem. Every Industry. Smarter Operations.**

The official Belqora corporate website — a multi-industry technology ecosystem under
**Belvo Ventures Group (BVG)**. 101 software products across 12 categories, 6 portal
environments, and a 20-category connected business ecosystem.

A persistent WebGL layer (Three.js) renders the "dual-horizon" scene — graded sky, sunset
horizon, reflective ground plane, a faceted Belqora Core emblem, an ecosystem constellation
and a parallax dust field — behind the DOM. Every route change triggers a coordinated
camera warp in WebGL and a tilted horizon wipe in the DOM, so the two read as one move.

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
│   └── SceneCanvas.jsx   the WebGL scene (sky, ground, clouds, emblem, network, dust)
├── components/      # nav, mega-menus, search, footer, page transition, cards, UI kit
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
self-hosted Fontsource variable fonts.
