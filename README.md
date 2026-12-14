# Klinwerk — Commercial Cleaning (Clinox-inspired)

> **Live demo:** https://refat-dev.github.io/klinwerk-commercial-cleaning/  
> **Repository:** https://github.com/refat-dev/klinwerk-commercial-cleaning

## GitHub Pages deployment

The live demo is a static build published from the `gh-pages` branch:

```bash
npm install
npm run build:pages   # static build for https://refat-dev.github.io/klinwerk-commercial-cleaning/
```

`build:pages` builds the site under the `/klinwerk-commercial-cleaning/` base path and runs `scripts/gh-pages.mjs`, which prefixes the base path and adds `scripts/gh-shim.js`.

GitHub Pages can't run server code, so on the live demo the shim handles the `/api/*` calls in the browser. Forms, validation and the other flows still work, but the data is saved in your browser's localStorage, and every message says "(Demo mode: saved in your browser.)". To store real submissions on a server, deploy the normal Node build (`npm run build` + `npm start`), as described below.


A multi-page commercial cleaning website. The layout follows the **Clinox** reference: top bar, dot-grid off-canvas button, nav with dropdowns and a pill CTA, centred hero with a highlighted word, rotating experience badge and paint splashes, quick-quote bar, numbered service cards, about block, project slider, 3-step process, info + stats panel, team grid, vertical-tab "objectives" with a video play button, consult CTA strip, testimonials, a giant outlined text marquee, news cards and a "We'd like to talk" footer. Brand, copy, illustrations and code are original.

## Pages
`index` · `about` · `services` · `service?s=…` (6 services) · `projects` (filterable) · `team` · `pricing` · `faq` (Bootstrap accordion) · `contact` · `booking` · `blog` · `post?p=…` · `404`

Header and footer live in `src/partials/` and are inlined into every page at build time by a small Vite plugin (`vite.config.js`). The output is plain static HTML, which is good for SEO.

## Working features
| Form | Endpoint | Notes |
|---|---|---|
| Quick quote bar (home) | `POST /api/quote` | email + service |
| Booking | `POST /api/booking` | validation, future-date check, booking reference returned; preselects `?service=` |
| Contact | `POST /api/contact` | honeypot |
| Newsletter (footer) | `POST /api/newsletter` | — |

Every form shows loading, success and error states. Data is stored in `DATA_FILE` (JSON).

## Motion
- **Page transitions**: a teal curtain covers the screen on internal link clicks and wipes away on load
- **Lenis** smooth scroll + **GSAP ScrollTrigger**
- **SplitType** line/word reveals (`data-split`), fade/stagger (`data-reveal`), count-ups (`data-count`), parallax (`data-parallax`)
- Highlight bar that grows under "homes", a self-drawing squiggle, **morphing SVG paint splashes** (SMIL), a rotating experience badge, spray particles
- Magnetic buttons, card hover fills (teal wipe + icon tilt), project cards zoom with a caption slide, a drag-to-scroll project slider (mouse) with native swipe (touch)
- Hide-on-scroll header, animated dropdowns, Bootstrap off-canvas menus, pulsing play button, auto-rotating testimonials, giant outlined marquee

`prefers-reduced-motion` disables all of it.

## Stack
Vite 5 (multi-page) · Bootstrap 5.3 (SCSS-customised) · GSAP 3 + ScrollTrigger · SplitType · Lenis · Express 4.

## Run
```bash
npm install
npm run dev      # Vite :5173 + API :4004 (proxied)
npm run build    # → dist/
npm start        # Express serves dist/ + /api on PORT (default 4004)
```
