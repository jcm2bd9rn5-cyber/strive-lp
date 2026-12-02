# Verification evidence

## Build and browser checks

- `npm run build`: TypeScript check, Vite production build, server prerender all passed.
- `git diff --check`: passed.
- npm dependency audit: zero reported vulnerabilities when installed.
- `npm test`: actual Chromium 151 headless, five viewport sizes: 1440×900, 1024×768, 390×844, 375×667, 320×568.
- Every viewport: no horizontal document overflow; six product scenes selectable; six chart metrics selectable; range-input week selection updates the actual displayed number; PR action changes sample weight and moves YOU to #1; animation pause works; store CTA keyboard focus works; no page errors or local HTTP errors.
- Actual WebGL shader instance was initialized and its animation frame advanced. This verifies that a live GLSL renderer is running rather than only the static fallback.
- Additional modes: OS reduced motion, WebGL unavailable, JavaScript disabled all passed. No-JS version exposes all six feature descriptions and the correct 1,600+ count.
- Existing App Store, Google Play, privacy policy and terms destinations each returned HTTP 200 on 2026-12-02. Contact `mailto:` preserved byte-for-byte.
- Hero store links are within the first viewport at 1440×900, 1024×768 and 390×844. On 375×667 and 320×568 they follow the hero content; the header GET THE APP shortcut remains visible.

## Lighthouse

Measured against the local **production build** at http://127.0.0.1:4173/ with Lighthouse 13, Chromium 151, default mobile simulated throttling and desktop preset respectively. These are lab measurements, not deployed field Core Web Vitals; hosting latency, device and GPU may change results. Full HTML/JSON reports are included in the handoff outputs. The exact run settings and metrics are in `verification.json`.

| Category       | Desktop | Mobile |
| -------------- | ------: | -----: |
| Performance    |     100 |     94 |
| Accessibility  |     100 |    100 |
| Best Practices |     100 |    100 |
| SEO            |     100 |    100 |

Mobile LCP: 3.2s, TBT: 20ms, CLS: 0. Initial synchronous-renderer baseline: Performance 63 mobile / 72 desktop, mobile TBT 2,630ms. The asynchronous KHR shader-compilation change removed the main blocking task without removing the real shader or hiding it from the audit.

This Lighthouse release also reports an experimental Agentic Browsing category (50). That category is separate from the four standard categories above; no score is substituted for another. The page has no ARD/llms.txt manifest because the request concerns an app-download LP.

## Manual visual review

Reviewed the rendered hero and product journey in the browser, then inspected desktop/mobile Chromium screenshots. Reduced hero device height on mobile so paired store links appear in a standard 390×844 viewport. Reserved room below product controls so the persistent pause button cannot cover feature #6. Raised inactive feature-number contrast and aligned store accessible names with their visible labels.

## Known limits / production review

- SELENE's source was delivered free by the official UI; its general commercial terms mention paid plans. The applicable free-item site-use grant should be confirmed before commercial production release. No subscription or purchase was made.
- Scroll Shaders and uberdesigner commercial assets were not acquired; actual Apache/MIT alternatives are documented, not misreported as Ember/uberdesigner components.
- The repository does not include an actual custom-keyboard screenshot; that scene uses the real LOG screen, explicitly described as such, and invites the user to experience input in the app.
- Ranking names, weights and analytics series are illustrative samples, visibly marked. The supplied download/award claims were not independently audited.
- Real iOS Safari / Android hardware and production field telemetry have not been measured. Responsive Chromium tests and reduced-motion/fallback tests cover the available environment.
- Browsers lacking KHR_parallel_shader_compile retain the upstream synchronous compilation path. The static image fallback covers no-WebGL devices, and rendering pixel caps reduce GPU load.
- The production domain and production branch were not changed.
