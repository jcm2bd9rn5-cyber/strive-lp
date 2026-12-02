# Motion specification

## Shared timeline

SELENE's `onFrame` subscriber loop advances Lenis before DOM updates. Frame logic uses refs instead of rerendering React on every scroll tick. Fine-pointer wheel smoothing: lerp 0.09, wheelMultiplier 0.9. Touch uses native scrolling. Document-hidden updates pause. All effects clean up observers, listeners, rAF callbacks and GL resources.

## Hero

- Entry: 900ms cubic-bezier(.16,1,.3,1), 100ms stagger between headline, body and CTA; clipped upward reveal, not opacity alone.
- Actual LOG/HOME device layers: perspective, rear device at negative Z; mouse movement uses a 0.045 interpolation factor, max 15px translation and 7° Y rotation.
- Scroll exit: foreground phone translates up to 150px and rotates toward next scene, copy up to 65px, background brand moves down up to 90px.
- Lighting: Paper Smoke Ring GLSL, speed 0.18; four noise layers, 450,000 rendering pixels maximum.

## Proof

Official NumberFlow rolls to 1,600 when proof enters view; the final count persists. Prerendered HTML contains 1,600 for no-JS access. No fabricated metrics.

## Product journey

- Desktop: 600svh root, 100svh sticky viewport. Mobile: 550svh; compact stage on short screens.
- Source structure: SELENE Earthrise pinned progress, normalized subranges and layered transforms.
- Six distinct ranges: record, previous set, input, recovery, progress, compete.
- Device Y angles: -14°, 10°, -6°, 8°, -12°, 0°. Z angles: -8°, 6°, 0°, -5°, 5°, -2°.
- Position, scale, camera angle, screen crop, screen clipping, annotation and text update together. Screens are real app assets; the custom keyboard is described, not fabricated as a screenshot.
- Screen reveal uses clipped wipe plus transform; body text translates into place. The 1px progress bar spans the sequence. Feature buttons jump to the appropriate segment; no scroll trapping.

## Analytics

SELENE Trajectory stroke-path drawing and capsule marker become the sample chart line and moving endpoint. 1,300ms easeOutCubic on visible entry/metric change. Six metric selectors change values and path. Pointer inspection and a keyboard-operable range input scrub weeks. Official NumberFlow rolls the selected sample value. All sample data are labelled; the SVG has a full data text alternative.

## Competition

Manual PR action: 250ms preparation, 800ms WAAPI reorder with cubic-bezier(.16,1,.3,1); NumberFlow updates 102.5 → 107.5kg, YOU moves to #1. PR status uses role=status. No timer-driven ranking changes without user action. The actual app BATTLE screen accompanies the marked sample.

## Philosophy and closing

Gym photograph parallax is limited to ±30px. Closing Smoke Ring uses the same actual GLSL. Pulsing Border frames the two real store controls, speed 0.3 → 0.9 on hover, restrained bloom 0.22, maximum 90,000 pixels.

## Accessibility and resource budgets

- OS prefers-reduced-motion and manual pause: zero shader speed, no entry/mouse/camera/parallax animations, instant UI feedback.
- No WebGL2: static existing atmosphere asset plus fully usable HTML.
- Offscreen shader components unmount; hidden documents pause animation. All resize observers and resources are disposed.
- `KHR_parallel_shader_compile` avoids blocking shader-status queries while compilation is pending. Browsers without the extension use the upstream synchronous behavior; this remains a potential first-frame cost.
- No JavaScript: prerendered headings, all six feature descriptions, actual screenshots, store and legal links remain available. Interactive sample controls require JavaScript.
