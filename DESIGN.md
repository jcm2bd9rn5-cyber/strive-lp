# STRIVE — BEAT YESTERDAY.

負けたくない。だから、また行く。

## Direction

A precise performance instrument on a cinematic black stage. The product is the hero: use the actual app UI, large carved typography, a restrained crimson light source, and deliberate camera movement. No bento feature wall, neon rainbow, fake testimonials, or invented adoption figures.

## Reference integration

Downloaded WHOOP's Extended DESIGN.md through Refero's official export control on 2026-12-02: https://styles.refero.design/style/05053a60-1964-4154-9d58-ebdf6352ed3a . Original research download remains outside the public repository. It is design guidance, not WHOOP's original source code.

Integrated: oversized tightly tracked display type, achromatic surfaces with one accent, 1200px+ content well, 80–120px section rhythm, confident full-width product scenes, readable left-aligned body copy, flat elevation for controls. Adapted: crimson replaces violet; matte dark sections replace WHOOP's black/white alternation; Japanese headings use 1.5–1.65 line height for legibility. We do not use WHOOP logos, proprietary fonts, photography, or reconstructed HTML as licensed source components.

## Tokens

| Role            | Value                                               |
| --------------- | --------------------------------------------------- |
| Canvas          | `#08080a`                                           |
| Product stage   | `#0b0a0d`                                           |
| Raised surface  | `#131015`                                           |
| Crimson         | `#df2942`                                           |
| Deep red light  | `#7b0920`, `#390710`                                |
| Text            | `#f3f1ed`                                           |
| Secondary       | `#a8a6ac`                                           |
| Hairline        | white at 13%                                        |
| Display         | Barlow Condensed 700 / 800 / 900, self-hosted OFL   |
| Japanese / body | platform sans-serif, 16px desktop, 13–16px mobile   |
| Max width       | 1440px                                              |
| Page gutters    | 24px mobile; 5vw desktop, max 88px                  |
| Section spacing | 85px mobile; 90–170px desktop                       |
| Shapes          | 3–8px control/panel corners; 24–38px device corners |

Small 8–12px telemetry is secondary only. Primary links and controls have accessible names and focus rings. A single metallic CSS text treatment is used for the brand; it is not presented as a shader. All animated atmospheric lighting is actual WebGL2.

## Composition

1. Cinematic hero: huge STRIVE wordmark, live licensed Smoke Ring, actual LOG/HOME screens, mouse parallax, paired store links.
2. Proof: 1,600+ downloads (November 2026, user supplied), 技育展2026決勝出場, iOS/Android.
3. Product journey: six scroll-controlled scenes; one phone with continuous position, angle, zoom and crop changes. Direct scene buttons also work with keyboard.
4. Growth: selectable metrics, SVG path drawing, rolling numbers and scrubber. Explicit sample data.
5. Competition: actual BATTLE screen alongside a labelled sample ranking; manual PR update reorders the ranking.
6. Developer philosophy: real existing gym asset and concise founder copy. The image is atmosphere, not a claimed founder portrait.
7. Final CTA: live Smoke Ring and Pulsing Border around the store controls.
8. Footer: store, privacy, terms, contact, copyright.

## Responsive and motion rules

Fine pointer: layered mouse parallax and Lenis wheel smoothing. Touch: native scroll. Mobile has a smaller phone, a compact two-row feature selector, and no dependency on hover. Short screens use a compact side-by-side product stage. Motion pause has reserved space above the selector, so it cannot block a feature control.

Respect OS reduced motion and the in-page pause button. Keep copy visible without JavaScript via prerendered HTML and a noscript layout. Hide/unmount offscreen shader instances; pause the global scroll updates when the document is hidden. Fall back to the existing static atmosphere image when WebGL2 cannot initialize.
