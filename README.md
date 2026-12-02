# Strive — BEAT YESTERDAY.

Cinematic, prerendered React/TypeScript landing page for the existing Strive iOS/Android app. Actual app screens, six-scene scroll choreography, real Paper Shaders WebGL2 lighting, sample analytics and interactive sample ranking.

## Develop

Node 22.12+ (verified on Node 26), npm.

```sh
npm ci
npm run dev
npm run build
npm run preview -- --port 4173
```

Build generates static HTML with React DOM server rendering after Vite compilation. No backend, new account, runtime secret or database is needed. `public/` preserves `/assets/*`, `/app-ads.txt`, `/robots.txt` and `/sitemap.xml`. Canonical and OGP remain the existing production URL.

## Verification

Start the preview at 127.0.0.1:4173, install Chromium with `npx playwright install chromium` if needed, then `npm test`. Tests cover five viewport sizes, six product scenes, six analytics controls, sample ranking reorder, store URLs, pause, reduced motion, no WebGL, no JS, and browser errors. `BASE_URL`, `OUTPUT_DIR` and `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` are optional overrides. Screenshots/results default to ignored `test-results/`.

## Source and design

- `DESIGN.md`: Strive design system and integrated Refero guidance.
- `design/references.md`: original site/PR research and all requested suppliers.
- `design/components.md`: actual distributions, versions, terms and modifications.
- `design/animations.md`: motion, accessibility and resource budgets.
- `THIRD_PARTY_LICENSES.md`, `licenses/`: original licenses and usage limits.

The full original SELENE ZIP is not redistributed. No Scroll Shaders or uberdesigner Pro code was copied. Consult the recorded Scrolltide free-item license ambiguity before commercial production release.

## Deployment

`vercel.json` builds `npm run build` and serves `dist`. Work stays on a new redesign branch; create a Vercel **preview** from that exact Git revision. Never promote or merge this branch to production without owner review.
