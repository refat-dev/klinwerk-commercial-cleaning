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

## Photography

All photos are free images from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license) and served from the Unsplash CDN in WebP/AVIF with responsive `srcset` and lazy loading. They are listed in `src/js/images.js`; replace the ids there to use your own photos.

| Image | Photographer (Unsplash) | File |
|---|---|---|
| Cleaner in blue scrubs mopping a white floor | [@mycellhub](https://unsplash.com/@mycellhub) | [image](https://images.unsplash.com/photo-1669101602108-fa5ba89507ee) |
| Operator using a floor scrubber inside a building | [@whitebin](https://unsplash.com/@whitebin) | [image](https://images.unsplash.com/photo-1744681984533-ce43dce4cc70) |
| Technician on a scissor lift cleaning a facade | [@priscilladupreez](https://unsplash.com/@priscilladupreez) | [image](https://images.unsplash.com/photo-1482449609509-eae2a7ea42b7) |
| Cleaner in protective coveralls mopping a floor | [@mycellhub](https://unsplash.com/@mycellhub) | [image](https://images.unsplash.com/photo-1669101602124-f5b78895d91c) |
| Tidy office cubicles with empty chairs | [@kate_sade](https://unsplash.com/@kate_sade) | [image](https://images.unsplash.com/photo-1549637642-90187f64f420) |
| Window cleaner working on a white building | [@nmsilva](https://unsplash.com/@nmsilva) | [image](https://images.unsplash.com/photo-1421940943431-d392fcc1079f) |
| Team in gloves and masks sanitising a room | [@mycellhub](https://unsplash.com/@mycellhub) | [image](https://images.unsplash.com/photo-1669101283561-642d16d924ba) |
| Industrial floor cleaning machine | [@ashenone77](https://unsplash.com/@ashenone77) | [image](https://images.unsplash.com/photo-1632475855984-dc56de2af5f5) |
| Room under renovation with support poles | [@st_lehner](https://unsplash.com/@st_lehner) | [image](https://images.unsplash.com/photo-1634586648651-f1fb9ec10d90) |
| Bright living room with a sofa chair by the window | [@spacejoy](https://unsplash.com/@spacejoy) | [image](https://images.unsplash.com/photo-1631510390389-c1e4fb20ff31) |
| Modern lobby with a marble reception desk | [@aalolens](https://unsplash.com/@aalolens) | [image](https://images.unsplash.com/photo-1758448656987-cfae6bf225e4) |
| Clean clinic treatment room | [@karibjorn](https://unsplash.com/@karibjorn) | [image](https://images.unsplash.com/photo-1704455306925-1401c3012117) |
| Rope-access team cleaning high-rise windows | [@simonedna](https://unsplash.com/@simonedna) | [image](https://images.unsplash.com/photo-1693497160196-f96968d26790) |
| Modern retail store interior with display shelves | [@zooeyli](https://unsplash.com/@zooeyli) | [image](https://images.unsplash.com/photo-1771033834141-023d630b3965) |
| Modern apartment building with glass balconies | [@tobiasw](https://unsplash.com/@tobiasw) | [image](https://images.unsplash.com/photo-1624204386084-dd8c05e32226) |
| Portrait of Lena Hoffmann | [@darceystone](https://unsplash.com/@darceystone) | [image](https://images.unsplash.com/photo-1685760259914-ee8d2c92d2e0) |
| Portrait of Jonas Becker | [@tonyluginsland](https://unsplash.com/@tonyluginsland) | [image](https://images.unsplash.com/photo-1652471943570-f3590a4e52ed) |
| Portrait of Aylin Demir | [@tonyluginsland](https://unsplash.com/@tonyluginsland) | [image](https://images.unsplash.com/photo-1655249481446-25d575f1c054) |
| Portrait of Marco Rossi | [@dargonesti](https://unsplash.com/@dargonesti) | [image](https://images.unsplash.com/photo-1590086782957-93c06ef21604) |
| Portrait of Fatima Noor | [@jyotirmoy](https://unsplash.com/@jyotirmoy) | [image](https://images.unsplash.com/photo-1552113125-81af17f36b57) |
| Portrait of Tom Krüger | [@tekimax](https://unsplash.com/@tekimax) | [image](https://images.unsplash.com/photo-1588178454780-441fa5b99fa5) |
| Portrait of Ines Sousa | [@ydcphotography](https://unsplash.com/@ydcphotography) | [image](https://images.unsplash.com/photo-1764971591006-b6eb67a8f0cb) |
| Portrait of Paul Weber | [@joaccord](https://unsplash.com/@joaccord) | [image](https://images.unsplash.com/photo-1531558297330-791932f4f398) |
| Gloved hand holding a spray bottle | [@towfiqu999999](https://unsplash.com/@towfiqu999999) | [image](https://images.unsplash.com/photo-1628177142898-93e36e4e3a50) |
| Bright office with rows of desks | [@hdbernd](https://unsplash.com/@hdbernd) | [image](https://images.unsplash.com/photo-1718220216044-006f43e3a9b1) |
| Worker on a ladder inside a room | [@mimithecook](https://unsplash.com/@mimithecook) | [image](https://images.unsplash.com/photo-1517581177682-a085bb7ffb15) |
