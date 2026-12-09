// Domain 03: Animations, Motion Choreography & Modern Web Motion Engineering (58 authentic skills)
module.exports = {
  id: '03-animations-motion',
  label: 'Animations & Motion',
  description: 'Compositor-only GPU motion, spring physics, FLIP, View Transitions API, Scroll-Driven Animations, @starting-style, WAAPI, SVG/Lottie/Rive, and reduced-motion accessibility.',
  skills: [
    {
      id: 'gpu-compositor-only-animations',
      title: 'Compositor-Only GPU Animations (`transform`, `opacity`)',
      subdomain: 'Motion Performance',
      difficulty: 'Foundational',
      summary: 'Restrict continuous UI animations to `transform`, `opacity`, `clip-path`, and `filter` so the browser compositor runs smoothly at 60–120fps without layout or paint thrashing.',
      standards: ['CSS Transforms Level 2', 'web.dev RenderingNG'],
      tags: ['gpu', 'compositor', '60fps', 'transform'],
      reference: 'https://web.dev/articles/animations-guide',
      lang: 'css',
      code: `.drawer {
  transform: translateX(100%);
  opacity: 0;
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease;
}
.drawer[data-open="true"] { transform: translateX(0); opacity: 1; }`,
      pitfalls: [
        'Animating `top`, `left`, `width`, `height`, or `margin` triggers full layout recalculation every frame',
        'Animating `box-shadow` directly on 20 cards repaints layers continuously—animate opacity on a pseudo-element shadow instead'
      ],
      checklist: [
        'Chrome DevTools Performance shows zero Layout Shift or Paint flashes during transitions',
        'Transitions remain strictly below 350ms for routine UI controls'
      ]
    },
    {
      id: 'cubic-bezier-easing-curves',
      title: 'Purposeful Easing Curves (Decelerate, Accelerate, Standard)',
      subdomain: 'Motion Foundations',
      difficulty: 'Foundational',
      summary: 'Use ease-out curves for entering elements (fast response, gentle landing), ease-in for exits, and asymmetric ease-in-out for on-screen state moves.',
      standards: ['Material Design 3 Motion', 'CSS Easing Functions'],
      tags: ['easing', 'cubic-bezier', 'timing', 'choreography'],
      reference: 'https://m3.material.io/styles/motion/easing-and-duration/tokens-specs',
      lang: 'css',
      code: `:root {
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);    /* Entering overlays & panels */
  --ease-in-exit: cubic-bezier(0.4, 0, 1, 1);       /* Dismissing toasts & menus */
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);      /* On-screen layout transitions */
}`,
      pitfalls: [
        'Using `linear` easing on UI drawers and modals makes motion feel robotic and abrupt',
        'Using `ease-in` on entering dialogs makes them feel sluggish and unresponsive on click'
      ],
      checklist: [
        'Entering elements always use an ease-out curve; exits use faster ease-in curves',
        'Linear easing is reserved exclusively for continuous spinners, progress sweeps, and marquees'
      ]
    },
    {
      id: 'css-linear-spring-easing',
      title: 'CSS `linear()` Multi-Point Spring & Bounce Easing',
      subdomain: 'Motion Foundations',
      difficulty: 'Intermediate',
      summary: 'Express authentic damped spring curves natively in pure CSS via the `linear()` easing function without shipping a JavaScript physics runtime.',
      standards: ['CSS Easing Functions Level 2'],
      tags: ['linear-easing', 'spring', 'css-motion', 'zero-js'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/linear',
      lang: 'css',
      code: `:root {
  --ease-spring: linear(
    0, 0.009, 0.035 2.1%, 0.141, 0.281 6.7%, 0.723 12.9%, 0.938 16.7%,
    1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%,
    1.129 32.8%, 1.051 39.6%, 1.017 43.1%, 0.991, 0.977 51%, 0.974 53.8%,
    0.975 57.1%, 0.997 69.8%, 1.003 76.9%, 1.004 83.8%, 1
  );
}
.popover-enter { transition: transform 420ms var(--ease-spring); }`,
      pitfalls: [
        'Using overly bouncy under-damped springs on utilitarian enterprise dropdowns feels cartoonish',
        'Forgetting a graceful `cubic-bezier` fallback declaration before `linear()` for older browsers'
      ],
      checklist: [
        'Includes a standard `cubic-bezier` fallback prior to `linear()`',
        'Spring overshoot stays subtle (<= 4%) for everyday productivity controls'
      ]
    },
    {
      id: 'spring-physics-dynamics',
      title: 'Interruptible Spring Physics (Stiffness, Damping, Mass)',
      subdomain: 'Physics Motion',
      difficulty: 'Intermediate',
      summary: 'Configure velocity-preserving springs so rapid user interruptions (canceling a drag or toggling a menu mid-flight) redirect smoothly without teleporting.',
      standards: ['Apple HIG Motion', 'Framer Motion / React Spring'],
      tags: ['spring-physics', 'interruptible', 'velocity', 'damping'],
      reference: 'https://developer.apple.com/design/human-interface-guidelines/motion',
      lang: 'ts',
      code: `export const UI_SPRINGS = {
  snappy: { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.8 },
  gentle: { type: 'spring' as const, stiffness: 220, damping: 26, mass: 1.0 },
  tactile: { type: 'spring' as const, stiffness: 520, damping: 28, mass: 0.6 },
};`,
      pitfalls: [
        'Setting low damping (<15) makes panels wobble endlessly and delays pointer targeting after settle',
        'Duration-based timelines reset velocity to zero on mid-flight reversal instead of preserving momentum'
      ],
      checklist: [
        'Interactive gestures (drag, swipe, toggle) preserve release velocity into spring settle',
        'Critically damped or slightly under-damped springs settle cleanly in <= 350ms'
      ]
    },
    {
      id: 'flip-layout-animation-technique',
      title: 'FLIP Technique (First, Last, Invert, Play)',
      subdomain: 'Layout Motion',
      difficulty: 'Advanced',
      summary: 'Animate expensive layout changes (reordering lists, expanding cards, moving active tabs) at 60fps by measuring start/end rects, inverting via `transform`, and playing back to identity.',
      standards: ['Web Animations API', 'Rendering Performance'],
      tags: ['flip', 'layout-animation', 'reorder', '60fps'],
      reference: 'https://aerotwist.com/blog/flip-your-animations/',
      lang: 'ts',
      code: `export function animateFlip(el: HTMLElement, mutateDom: () => void) {
  const first = el.getBoundingClientRect();
  mutateDom();
  const last = el.getBoundingClientRect();
  const dx = first.left - last.left;
  const dy = first.top - last.top;
  el.animate(
    [{ transform: \`translate(\${dx}px, \${dy}px)\` }, { transform: 'translate(0, 0)' }],
    { duration: 240, easing: 'cubic-bezier(0.2, 0, 0, 1)' }
  );
}`,
      pitfalls: [
        'Forgetting to read `getBoundingClientRect()` for ALL moving siblings before mutating the DOM triggers interleaved layout thrashing',
        'Applying non-uniform `scaleX`/`scaleY` FLIP to text containers squishes typography visibly unless counter-scaled'
      ],
      checklist: [
        'Batches all `First` reads before DOM mutation and all `Last` reads before starting animations',
        'Skips FLIP motion when `prefers-reduced-motion: reduce` is active'
      ]
    },
    {
      id: 'css-view-transitions-spa',
      title: 'Same-Document View Transitions API (`startViewTransition`)',
      subdomain: 'Browser Native Motion',
      difficulty: 'Intermediate',
      summary: 'Smoothly cross-fade and morph shared elements across SPA route or tab switches using `document.startViewTransition()` with progressive fallback.',
      standards: ['CSS View Transitions Module Level 1'],
      tags: ['view-transitions', 'morph', 'spa', 'native-api'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API',
      lang: 'ts',
      code: `export function transitionState(updateDom: () => void) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduced) {
    updateDom();
    return;
  }
  document.startViewTransition(updateDom);
}`,
      pitfalls: [
        'Assigning duplicate `view-transition-name` values to two visible elements simultaneously aborts the entire view transition',
        'Forgetting feature detection (`if (!document.startViewTransition)`) breaks state updates in unsupported browsers'
      ],
      checklist: [
        'Every `view-transition-name` is strictly unique on screen during the snapshot phase',
        'Degrades immediately to synchronous state updates when unsupported or reduced-motion is enabled'
      ]
    },
    {
      id: 'css-view-transitions-mpa',
      title: 'Cross-Document View Transitions (`@view-transition`)',
      subdomain: 'Browser Native Motion',
      difficulty: 'Intermediate',
      summary: 'Enable seamless multi-page HTML navigation transitions with pure CSS `@view-transition { navigation: auto; }` and named hero element pairs.',
      standards: ['CSS View Transitions Level 2'],
      tags: ['mpa', 'view-transitions', 'navigation', 'css'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@view-transition',
      lang: 'css',
      code: `@view-transition { navigation: auto; }
.article-hero { view-transition-name: article-hero; }
::view-transition-old(root), ::view-transition-new(root) { animation-duration: 220ms; }`,
      pitfalls: [
        'Forgetting to put `@view-transition { navigation: auto; }` on BOTH the source and destination documents prevents activation',
        'Overly long cross-document transitions (>400ms) make multi-page navigation feel slower than instant loads'
      ],
      checklist: [
        'Both source and target same-origin documents opt in via `@view-transition`',
        'Wrapped inside `@media (prefers-reduced-motion: no-preference)`'
      ]
    },
    {
      id: 'css-scroll-driven-scroll-timeline',
      title: 'CSS Scroll-Driven Animations (`animation-timeline: scroll()`)',
      subdomain: 'Scroll Motion',
      difficulty: 'Intermediate',
      summary: 'Drive progress bars, header compaction, and parallax offsets directly on the compositor thread using native CSS `scroll()` timelines with zero JS scroll listeners.',
      standards: ['Scroll-Driven Animations Spec'],
      tags: ['scroll-driven', 'animation-timeline', 'scroll', 'compositor'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/scroll',
      lang: 'css',
      code: `@keyframes header-compact {
  from { box-shadow: none; }
  to { box-shadow: 0 8px 24px rgb(0 0 0 / 35%); }
}
.site-header {
  animation: header-compact linear both;
  animation-timeline: scroll(root block);
  animation-range: 0px 120px;
}`,
      pitfalls: [
        'Declaring `animation-timeline` BEFORE the `animation` shorthand resets `animation-timeline` back to `auto`',
        'Forgetting `@supports (animation-timeline: scroll())` leaves fallback browsers stuck at final or initial keyframe'
      ],
      checklist: [
        'Always place `animation-timeline` and `animation-range` AFTER `animation` shorthand',
        'Guard scroll-driven animations behind `@supports` and `prefers-reduced-motion: no-preference`'
      ]
    },
    {
      id: 'css-scroll-driven-view-timeline',
      title: 'CSS Viewport-Entry Animations (`animation-timeline: view()`)',
      subdomain: 'Scroll Motion',
      difficulty: 'Intermediate',
      summary: 'Reveal sections and imagery smoothly as they cross the viewport using `animation-timeline: view()` and `animation-range: entry 0% cover 30%`.',
      standards: ['Scroll-Driven Animations Spec'],
      tags: ['view-timeline', 'scroll-reveal', 'css-motion'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/view',
      lang: 'css',
      code: `@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal-card {
      animation: fade-rise linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 28%;
    }
  }
}
@keyframes fade-rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }`,
      pitfalls: [
        'Setting `opacity: 0` outside `@supports` leaves content permanently invisible in browsers without `view()` support',
        'Revealing content only at `cover 60%` leaves fast scrollers staring at blank voids'
      ],
      checklist: [
        'Elements default to fully visible (`opacity: 1`) when scroll-driven animations are unsupported',
        'Completion finishes early (`cover 25%-35%`) so text is sharp before reaching eye level'
      ]
    },
    {
      id: 'css-starting-style-entry',
      title: 'CSS `@starting-style` Entry Animations from `display: none`',
      subdomain: 'Browser Native Motion',
      difficulty: 'Intermediate',
      summary: 'Animate native `<dialog>`, `[popover]`, and newly mounted elements directly from `display: none` into view using `@starting-style` and `transition-behavior: allow-discrete`.',
      standards: ['CSS Transitions Level 2'],
      tags: ['starting-style', 'allow-discrete', 'dialog', 'popover'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style',
      lang: 'css',
      code: `dialog[open] {
  opacity: 1;
  transform: scale(1);
  transition: opacity 180ms ease, transform 220ms cubic-bezier(0.2, 0, 0, 1), display 180ms allow-discrete, overlay 180ms allow-discrete;
}
@starting-style {
  dialog[open] { opacity: 0; transform: scale(0.96); }
}`,
      pitfalls: [
        'Omitting `overlay 180ms allow-discrete` causes top-layer dialogs/popovers to vanish immediately before their exit fade finishes',
        'Placing `@starting-style` before the open-state rule loses specificity order'
      ],
      checklist: [
        'Includes `transition-behavior: allow-discrete` (or shorthand `allow-discrete`) on `display` and `overlay`',
        'Works cleanly even in browsers without `@starting-style` (snaps open without breaking)'
      ]
    },
    {
      id: 'css-interpolate-size-auto-height',
      title: 'Animating to `height: auto` (`interpolate-size` & Grid `0fr→1fr`)',
      subdomain: 'Layout Motion',
      difficulty: 'Intermediate',
      summary: 'Smoothly expand accordions and disclosures to intrinsic `auto` height using CSS Grid `grid-template-rows: 0fr → 1fr` or modern `interpolate-size: allow-keywords`.',
      standards: ['CSS Values Level 5', 'CSS Grid'],
      tags: ['height-auto', 'interpolate-size', 'accordion', 'grid-0fr'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/interpolate-size',
      lang: 'css',
      code: `.disclosure-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 220ms cubic-bezier(0.2, 0, 0, 1);
}
.disclosure-panel[data-open="true"] { grid-template-rows: 1fr; }
.disclosure-inner { overflow: hidden; min-height: 0; }`,
      pitfalls: [
        'Using the legacy `max-height: 0 → 9999px` hack ruins easing timing and clips panels taller than the arbitrary cap',
        'Forgetting `min-height: 0` and `overflow: hidden` on the inner grid child prevents collapsing to 0px'
      ],
      checklist: [
        'Inner panel sets `overflow: hidden; min-height: 0;` and avoids vertical padding directly on the collapsing wrapper',
        'Hidden focusable links inside collapsed panels receive `inert` or `visibility: hidden`'
      ]
    },
    {
      id: 'web-animations-api-waapi',
      title: 'Web Animations API (`element.animate()`) Control & Playback',
      subdomain: 'Browser Native Motion',
      difficulty: 'Intermediate',
      summary: 'Orchestrate cancelable, reversible, promise-awaited compositor animations directly in TypeScript via `element.animate()` with `.finished`, `.reverse()`, and `.cancel()`.',
      standards: ['W3C Web Animations API'],
      tags: ['waapi', 'element-animate', 'javascript-motion', 'promises'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API',
      lang: 'ts',
      code: `export async function fadeOutAndRemove(el: HTMLElement): Promise<void> {
  const anim = el.animate(
    [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-8px)' }],
    { duration: 160, easing: 'ease-in', fill: 'forwards' }
  );
  await anim.finished;
  el.remove();
}`,
      pitfalls: [
        'Leaving `fill: "forwards"` animations lingering on permanent elements locks properties at higher cascade priority than CSS hover rules—call `anim.commitStyles(); anim.cancel()` instead',
        'Forgetting to catch rejected `.finished` promises when an animation is canceled mid-flight causes unhandled promise rejections'
      ],
      checklist: [
        'Handles `.finished.catch(() => {})` gracefully on interruption',
        'Cleans up `fill: "forwards"` or commits styles cleanly after completion'
      ]
    },
    {
      id: 'prefers-reduced-motion-fallback',
      title: 'Accessible `prefers-reduced-motion` Choreography',
      subdomain: 'Motion Accessibility',
      difficulty: 'Foundational',
      summary: 'Respect vestibular comfort by replacing large translations, parallax, and zooms with instant state updates or subtle short opacity cross-fades under `prefers-reduced-motion: reduce`.',
      standards: ['WCAG 2.2 SC 2.3.3', 'CSS Media Queries Level 5'],
      tags: ['reduced-motion', 'vestibular', 'a11y', 'media-query'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion',
      lang: 'css',
      code: `@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}`,
      pitfalls: [
        'Using `transition-duration: 0ms` prevents `transitionend` JS listeners from firing—use `0.01ms` or check `matchMedia` in JS',
        'Disabling essential progress indicators completely instead of swapping sweeping movement for calm opacity or static text'
      ],
      checklist: [
        'Parallax, auto-playing marquees, and large spatial slides disable under `prefers-reduced-motion: reduce`',
        'JavaScript motion hooks subscribe to `matchMedia("(prefers-reduced-motion: reduce)")`'
      ]
    },
    {
      id: 'staggered-list-choreography',
      title: 'Capped Staggered List Entrance Choreography',
      subdomain: 'Motion Choreography',
      difficulty: 'Intermediate',
      summary: 'Stagger sibling card entrances by 25–45ms while capping total stagger delay at ~250ms so item #20 never leaves the user waiting.',
      standards: ['Material Design 3 Motion'],
      tags: ['stagger', 'list-animation', 'choreography', 'delay'],
      reference: 'https://m3.material.io/styles/motion/overview',
      lang: 'tsx',
      code: `{items.map((item, idx) => (
  <li
    key={item.id}
    style={{ animationDelay: \`\${Math.min(idx, 6) * 35}ms\` }}
    className="animate-fade-up"
  >
    {item.title}
  </li>
))}`,
      pitfalls: [
        'Multiplying `idx * 80ms` on a 50-item list forces the bottom items to stay invisible for 4 full seconds',
        'Re-triggering entrance staggers on every single search keystroke makes live filtering feel sluggish'
      ],
      checklist: [
        'Stagger index is capped (`Math.min(idx, 6)`) so total wave completes inside 250ms',
        'Live filtering updates rows immediately without re-running entrance staggers'
      ]
    },
    {
      id: 'shared-element-layout-morph',
      title: 'Shared-Element Active Indicator Morph (Sliding Tab Pill)',
      subdomain: 'Layout Motion',
      difficulty: 'Intermediate',
      summary: 'Slide a single underline or pill indicator smoothly between active tabs using `offsetLeft`/`offsetWidth` transforms or Framer Motion `layoutId`.',
      standards: ['Motion Choreography'],
      tags: ['shared-element', 'sliding-tabs', 'layout-id', 'indicator'],
      reference: 'https://motion.dev/docs/react-layout-animations',
      lang: 'css',
      code: `.tab-indicator {
  position: absolute;
  bottom: 0;
  height: 2px;
  background: var(--accent);
  transform: translateX(var(--indicator-x, 0px)) scaleX(var(--indicator-scale, 1));
  transform-origin: left center;
  transition: transform 200ms cubic-bezier(0.2, 0, 0, 1);
}`,
      pitfalls: [
        'Measuring tab offsets only once on mount breaks indicator alignment when viewport resizes or web fonts finish loading',
        'Reusing the same `layoutId` across two separate tab bars on screen causes the pill to fly across the page'
      ],
      checklist: [
        'Recomputes indicator geometry via `ResizeObserver` and font load completion',
        'Uses compositor-only `translateX` + `scaleX` rather than `left` + `width`'
      ]
    },
    {
      id: 'will-change-layer-budget',
      title: '`will-change` GPU Memory & Layer Budget Discipline',
      subdomain: 'Motion Performance',
      difficulty: 'Advanced',
      summary: 'Apply `will-change: transform` sparingly right before intense gestures and remove it after completion so GPU VRAM never balloons from over-promoted layers.',
      standards: ['CSS Will Change Module Level 1'],
      tags: ['will-change', 'gpu-memory', 'layers', 'performance'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/will-change',
      lang: 'css',
      code: `.draggable-card:hover, .draggable-card:focus-visible { will-change: transform; }
.draggable-card:not(:hover):not(:focus-visible):not([data-dragging="true"]) { will-change: auto; }`,
      pitfalls: [
        'Adding `* { will-change: transform; }` or placing `will-change` on 400 grid cards crashes mobile Safari GPU memory',
        'Promoting text layers permanently with `will-change: transform` can trigger blurry subpixel text rasterization on scaling'
      ],
      checklist: [
        'Active `will-change` is limited to the handful of elements actively animating or dragging',
        'DevTools Layers panel verifies no unintended giant composite layers exist'
      ]
    },
    {
      id: 'raf-delta-time-loop',
      title: 'Frame-Rate Independent `requestAnimationFrame` Delta Loop',
      subdomain: 'Canvas & JS Motion',
      difficulty: 'Intermediate',
      summary: 'Scale physics and procedural animations by clamped elapsed `dt` milliseconds so motion runs identically across 60Hz, 120Hz ProMotion, and 144Hz monitors.',
      standards: ['HTML Timing API'],
      tags: ['raf', 'delta-time', '120fps', 'animation-loop'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame',
      lang: 'ts',
      code: `let last = performance.now();
let rafId = 0;
function tick(now: number) {
  const dt = Math.min((now - last) / 1000, 0.05); // Clamp dt <= 50ms after background tab resume
  last = now;
  stepSimulation(dt);
  rafId = requestAnimationFrame(tick);
}
rafId = requestAnimationFrame(tick);`,
      pitfalls: [
        'Incrementing `x += 4` per frame runs twice as fast on 120Hz displays compared to 60Hz displays',
        'Not clamping `dt` causes physics objects to teleport wildly when users return from a backgrounded browser tab'
      ],
      checklist: [
        'Delta time is clamped (`<= 50ms`) and `cancelAnimationFrame(rafId)` runs cleanly on unmount',
        'Loop pauses automatically when tab visibility changes (`document.hidden`) or element leaves viewport'
      ]
    },
    {
      id: 'css-at-property-gradient-motion',
      title: 'Animating Custom Properties with CSS `@property`',
      subdomain: 'Browser Native Motion',
      difficulty: 'Intermediate',
      summary: 'Register typed CSS custom properties (`<angle>`, `<color>`, `<percentage>`) via `@property` to smoothly transition gradient stops, conic borders, and ring gauges.',
      standards: ['CSS Properties and Values API Level 1'],
      tags: ['at-property', 'houdini', 'gradients', 'css-variables'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@property',
      lang: 'css',
      code: `@property --ring-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}
.conic-progress {
  background: conic-gradient(#38bdf8 var(--ring-angle), #1e293b 0deg);
  transition: --ring-angle 400ms cubic-bezier(0.2, 0, 0, 1);
}`,
      pitfalls: [
        'Omitting `initial-value` or mismatching the `syntax` type invalidates the entire `@property` rule silently',
        'Setting `inherits: true` unnecessarily on root-level animated variables forces style recalculation across the entire DOM tree'
      ],
      checklist: [
        'Always set `inherits: false` on animated `@property` tokens to keep style invalidation localized',
        'Provides sensible static fallback styling for browsers without `@property`'
      ]
    },
    {
      id: 'svg-stroke-dashoffset-drawing',
      title: 'SVG Path Drawing (`stroke-dasharray` / `stroke-dashoffset`)',
      subdomain: 'SVG & Vector Motion',
      difficulty: 'Intermediate',
      summary: 'Animate vector checkmarks, signatures, and diagrams drawing smoothly using `pathLength="1"` normalized stroke offsets.',
      standards: ['SVG 2 Specification'],
      tags: ['svg', 'stroke-dashoffset', 'path-length', 'checkmark'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/pathLength',
      lang: 'css',
      code: `/* Pair with <path pathLength="1" class="draw-check" d="M5 13l4 4L19 7" /> */
.draw-check {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: draw-in 320ms cubic-bezier(0.2, 0, 0, 1) forwards;
}
@keyframes draw-in { to { stroke-dashoffset: 0; } }`,
      pitfalls: [
        'Hardcoding guessed pixel lengths instead of `pathLength="1"` or `getTotalLength()` leaves broken partial strokes',
        'Forgetting `stroke-linecap="round"` creates harsh squared-off ends on drawn checkmarks'
      ],
      checklist: [
        'Uses `pathLength="1"` for crisp resolution-independent dash math',
        'Renders final drawn state immediately under `prefers-reduced-motion: reduce`'
      ]
    },
    {
      id: 'svg-morph-icon-states',
      title: 'Icon State Morphing (Menu↔Close, Play↔Pause)',
      subdomain: 'SVG & Vector Motion',
      difficulty: 'Intermediate',
      summary: 'Morph paired icon states smoothly using rotated SVG lines or point-matched path geometries so toggle state changes feel tactile and immediate.',
      standards: ['SVG 2', 'CSS Transforms'],
      tags: ['icon-morph', 'hamburger', 'micro-animation', 'svg'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/transform-box',
      lang: 'css',
      code: `.menu-line {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 200ms cubic-bezier(0.2, 0, 0, 1), opacity 150ms ease;
}
[aria-expanded="true"] .line-top { transform: translateY(6px) rotate(45deg); }
[aria-expanded="true"] .line-mid { opacity: 0; }
[aria-expanded="true"] .line-bot { transform: translateY(-6px) rotate(-45deg); }`,
      pitfalls: [
        'Forgetting `transform-box: fill-box` makes SVG children rotate around `(0, 0)` of the SVG viewport instead of their own center',
        'Morphing paths with mismatched vertex counts causes jagged snapping glitches'
      ],
      checklist: [
        'Sets `transform-box: fill-box; transform-origin: center;` on transformed SVG primitives',
        'Button updates `aria-expanded` or `aria-pressed` synchronously with icon state'
      ]
    },
    {
      id: 'tactile-button-press-feedback',
      title: 'Tactile Button Press Micro-Compression',
      subdomain: 'Micro-Animations',
      difficulty: 'Foundational',
      summary: 'Deliver immediate physical press feedback using a crisp `scale(0.97–0.98)` active transform that releases smoothly without delaying click execution.',
      standards: ['Apple HIG', 'CSS Transforms'],
      tags: ['tactile', 'button-press', 'scale', 'micro-interaction'],
      reference: 'https://developer.apple.com/design/human-interface-guidelines/buttons',
      lang: 'css',
      code: `.btn-tactile {
  transition: transform 110ms cubic-bezier(0.2, 0, 0, 1), background-color 140ms ease;
}
.btn-tactile:active:not(:disabled) { transform: scale(0.975); }`,
      pitfalls: [
        'Scaling large full-width cards down to `0.90` on click feels spongy and shifts cursor hits off inner buttons',
        'Applying `:active` transform to disabled buttons gives misleading press feedback'
      ],
      checklist: [
        'Compression is subtle (`0.97–0.985`) and scoped to `:not(:disabled)`',
        'Never delays click handler invocation waiting for animation completion'
      ]
    },
    {
      id: 'modal-backdrop-scale-choreography',
      title: 'Modal Backdrop Fade + Surface Scale Choreography',
      subdomain: 'Motion Choreography',
      difficulty: 'Foundational',
      summary: 'Pair a quick 150ms backdrop opacity fade with a subtle 0.96→1.0 scale + 8px vertical rise on the dialog panel so overlays feel anchored rather than jarring.',
      standards: ['Material Design 3 Dialog Motion'],
      tags: ['modal-animation', 'overlay', 'scale', 'fade'],
      reference: 'https://m3.material.io/components/dialogs/guidelines',
      lang: 'css',
      code: `@keyframes modal-panel-in {
  from { opacity: 0; transform: translateY(8px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.modal-panel { animation: modal-panel-in 180ms cubic-bezier(0.16, 1, 0.3, 1); }`,
      pitfalls: [
        'Zooming modals in from `scale(0.5)` or spinning them in feels slow and triggers vestibular discomfort',
        'Delaying focus transfer until after a 400ms entrance animation breaks fast keyboard workflows'
      ],
      checklist: [
        'Entrance completes in <= 200ms with small scale delta (0.96–0.98 to 1.0)',
        'Exit animation is slightly faster (~140ms) than entrance'
      ]
    },
    {
      id: 'exit-animations-unmount-lifecycle',
      title: 'Clean Exit Animations Before DOM Unmount',
      subdomain: 'Motion Choreography',
      difficulty: 'Intermediate',
      summary: 'Keep departing toasts, modals, and list rows mounted until their brief exit transition finishes (via `onAnimationEnd`, `@starting-style`, or `AnimatePresence`) without blocking re-entry.',
      standards: ['React / CSS Transitions'],
      tags: ['exit-animation', 'unmount', 'animate-presence', 'lifecycle'],
      reference: 'https://motion.dev/docs/react-animate-presence',
      lang: 'tsx',
      code: `// Keep exiting item in DOM until animationend, with a safety timeout fallback
function useDelayedUnmount(open: boolean, delayMs = 160) {
  const [rendered, setRendered] = useState(open);
  useEffect(() => {
    if (open) { setRendered(true); return; }
    const id = setTimeout(() => setRendered(false), delayMs);
    return () => clearTimeout(id);
  }, [open, delayMs]);
  return rendered;
}`,
      pitfalls: [
        'Relying purely on `onTransitionEnd` without a timeout fallback leaves elements stuck forever when `prefers-reduced-motion` disables transitions',
        'Leaving pointer events enabled on a fading-out modal blocks clicks on underlying UI during exit'
      ],
      checklist: [
        'Exiting overlays immediately apply `pointer-events: none` and `inert`',
        'Safety timeout matches or skips cleanly when reduced motion is enabled'
      ]
    },
    {
      id: 'marquee-seamless-infinite-loop',
      title: 'Seamless GPU Marquee with Hover/Focus Pause',
      subdomain: 'Motion Choreography',
      difficulty: 'Intermediate',
      summary: 'Duplicate a track once and translate from `0%` to `-50%` cleanly on the compositor while pausing automatically on `:hover`, `:focus-within`, and `prefers-reduced-motion`.',
      standards: ['WCAG 2.2 SC 2.2.2 Pause, Stop, Hide'],
      tags: ['marquee', 'infinite-scroll', 'wcag-2-2-2', 'gpu'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html',
      lang: 'css',
      code: `.marquee-track {
  display: flex; width: max-content; gap: 2rem;
  animation: marquee 28s linear infinite;
}
.marquee:hover .marquee-track, .marquee:focus-within .marquee-track { animation-play-state: paused; }
@keyframes marquee { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .marquee-track { animation: none; flex-wrap: wrap; width: auto; } }`,
      pitfalls: [
        'Omitting a pause mechanism on auto-scrolling content moving longer than 5 seconds fails WCAG 2.2 SC 2.2.2',
        'Exposing duplicated marquee items to screen readers repeats every logo twice—mark the cloned set `aria-hidden="true"`'
      ],
      checklist: [
        'Duplicated track carries `aria-hidden="true"` and removes interactive links from tab order (`inert`)',
        'Pauses on hover, focus-within, or explicit Pause button and stops under reduced motion'
      ]
    },
    {
      id: 'gsap-scrolltrigger-timeline',
      title: 'GSAP ScrollTrigger Cleanup with `gsap.context()` & `matchMedia()`',
      subdomain: 'Motion Libraries',
      difficulty: 'Advanced',
      summary: 'Scope GSAP timelines cleanly inside `gsap.context()` / `gsap.matchMedia()` so React StrictMode double-mounts and reduced-motion preferences revert cleanly with zero leaks.',
      standards: ['GSAP 3 Best Practices'],
      tags: ['gsap', 'scrolltrigger', 'react-cleanup', 'timelines'],
      reference: 'https://gsap.com/resources/React/',
      lang: 'ts',
      code: `// Always scope GSAP effects to a container and respect prefers-reduced-motion
const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.metric-card', { y: 20, opacity: 0, stagger: 0.06, duration: 0.45 });
});
// Cleanup on unmount: return () => mm.revert();`,
      pitfalls: [
        'Calling `gsap.from(..., { opacity: 0 })` without reverting in React 18 StrictMode leaves elements permanently stuck at `opacity: 0`',
        'Forgetting `ScrollTrigger.refresh()` after dynamic accordion or image height changes misaligns trigger markers'
      ],
      checklist: [
        'All GSAP animations live inside `gsap.matchMedia()` or `useGSAP()` with automatic cleanup',
        'ScrollTrigger timelines gracefully skip under `prefers-reduced-motion: reduce`'
      ]
    },
    {
      id: 'lottie-vector-optimization',
      title: 'Lottie Vector Animation Performance & Viewport Pausing',
      subdomain: 'SVG & Vector Motion',
      difficulty: 'Intermediate',
      summary: 'Lazy-load compact `.lottie` / JSON payloads, pause playback automatically via `IntersectionObserver` when off-screen, and display a static keyframe under reduced motion.',
      standards: ['Lottie / dotLottie'],
      tags: ['lottie', 'vector-animation', 'intersection-observer', 'performance'],
      reference: 'https://web.dev/articles/animations-guide',
      lang: 'ts',
      code: `const observer = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting && !reducedMotion) lottieInstance.play();
  else lottieInstance.pause();
}, { threshold: 0.1 });`,
      pitfalls: [
        'Shipping 800KB unoptimized After Effects JSON files with embedded raster PNGs destroys LCP',
        'Leaving 6 off-screen Lottie loops running continuously drains mobile battery and heats the CPU'
      ],
      checklist: [
        'Animation pauses automatically whenever scrolled off-screen',
        'Renders a clean static frame or poster when `prefers-reduced-motion: reduce` is active'
      ]
    },
    {
      id: 'rive-interactive-state-machines',
      title: 'Rive Interactive State Machine Integration',
      subdomain: 'SVG & Vector Motion',
      difficulty: 'Advanced',
      summary: 'Drive lightweight binary `.riv` state machines directly from UI state inputs (hover, loading, success, error) instead of chaining disjointed video or GIF clips.',
      standards: ['Rive Runtime'],
      tags: ['rive', 'state-machine', 'interactive-vector', 'canvas'],
      reference: 'https://rive.app/docs/runtimes/web/web-js',
      lang: 'ts',
      code: `// Drive state machine inputs directly from application state without rebuilding timelines
export function syncRiveStatus(inputs: Record<string, { value: boolean }>, state: 'idle' | 'loading' | 'success') {
  if (inputs.isLoading) inputs.isLoading.value = state === 'loading';
  if (inputs.isSuccess) inputs.isSuccess.value = state === 'success';
}`,
      pitfalls: [
        'Rendering a Rive canvas without calling `resizeDrawingSurfaceToCanvas()` produces blurry vector edges on Retina displays',
        'Not cleaning up `.cleanup()` on React unmount leaks WebGL/Canvas contexts'
      ],
      checklist: [
        'Resizes canvas buffer for `devicePixelRatio` and calls cleanup on unmount',
        'Provides a clear `aria-label` or hides purely decorative canvases with `aria-hidden="true"`'
      ]
    },
    {
      id: 'skeleton-shimmer-gpu-transform',
      title: 'Zero-Paint Skeleton Shimmer via Pseudo-Element Transform',
      subdomain: 'Motion Performance',
      difficulty: 'Intermediate',
      summary: 'Animate skeleton shimmer sweeps using a `translateX(-100% → 100%)` pseudo-element instead of repainting `background-position` across every frame.',
      standards: ['CSS Transforms', 'Core Web Vitals'],
      tags: ['shimmer', 'skeleton', 'gpu', 'loading'],
      reference: 'https://web.dev/articles/animations-guide',
      lang: 'css',
      code: `.skeleton { position: relative; overflow: hidden; background: #1e293b; }
.skeleton::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, rgb(255 255 255 / 7%), transparent);
  transform: translateX(-100%);
  animation: shimmer 1.4s ease-in-out infinite;
}
@keyframes shimmer { to { transform: translateX(100%); } }`,
      pitfalls: [
        'Using `background-position` keyframes triggers main-thread paint work on every single frame',
        'Keeping fast bright flashing shimmers running under `prefers-reduced-motion: reduce`'
      ],
      checklist: [
        'Shimmer sweeps exclusively via `transform: translateX()`',
        'Falls back to calm static surface tone when reduced motion is enabled'
      ]
    },
    {
      id: 'parallax-compositor-safe',
      title: 'Jank-Free Subtle Parallax Depth (Without Scroll-Jacking)',
      subdomain: 'Scroll Motion',
      difficulty: 'Intermediate',
      summary: 'Create subtle foreground/background parallax strictly with compositor `translateY` tied to CSS `view()` timeline, keeping offsets subtle (<= 40px) and disabling on mobile/reduced-motion.',
      standards: ['Scroll-Driven Animations', 'WCAG 2.2 SC 2.3.3'],
      tags: ['parallax', 'scroll-motion', 'depth', 'compositor'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/view',
      lang: 'css',
      code: `@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) and (min-width: 1024px) {
    .parallax-layer {
      animation: drift-y linear both;
      animation-timeline: view();
    }
  }
}
@keyframes drift-y { from { transform: translateY(-20px); } to { transform: translateY(20px); } }`,
      pitfalls: [
        'Overriding native wheel/trackpad scrolling with custom smooth-scroll JS breaks inertia, touchpads, and accessibility tools',
        'Applying aggressive 300px parallax offsets causes severe motion sickness and clips content boundaries'
      ],
      checklist: [
        'Never hijacks native browser scroll physics',
        'Automatically disabled under `prefers-reduced-motion: reduce`'
      ]
    },
    {
      id: 'swipe-to-dismiss-velocity',
      title: 'Velocity-Aware Swipe-to-Dismiss Gesture Physics',
      subdomain: 'Physics Motion',
      difficulty: 'Advanced',
      summary: 'Dismiss toasts, drawers, or mobile sheets when drag distance exceeds 35% width OR flick velocity exceeds a fast threshold, otherwise spring crisply back to origin.',
      standards: ['Pointer Events Level 3'],
      tags: ['swipe-to-dismiss', 'velocity', 'gestures', 'pointer-events'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events',
      lang: 'ts',
      code: `export function shouldDismissSwipe(deltaX: number, velocityPxPerMs: number, width: number): boolean {
  return Math.abs(deltaX) > width * 0.35 || Math.abs(velocityPxPerMs) > 0.45;
}`,
      pitfalls: [
        'Evaluating only total pixel distance forces users to drag slowly all the way across the screen instead of honoring a quick flick',
        'Not calling `setPointerCapture(e.pointerId)` drops the drag if the pointer leaves the element bounds'
      ],
      checklist: [
        'Always pairs swipe-to-dismiss with a visible Close button for single-pointer/keyboard accessibility',
        'Fades opacity proportionally with drag progress for clear commit affordance'
      ]
    },
    {
      id: 'pull-to-refresh-rubberband',
      title: 'Damped Rubber-Band Overscroll & Pull-to-Refresh',
      subdomain: 'Physics Motion',
      difficulty: 'Advanced',
      summary: 'Apply logarithmic resistance to pull distance beyond `scrollTop === 0`, trigger refresh past threshold with haptic/visual lock, and settle smoothly on completion.',
      standards: ['Touch Ergonomics', 'CSS Overscroll Behavior'],
      tags: ['pull-to-refresh', 'rubberband', 'mobile-motion', 'overscroll'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior',
      lang: 'ts',
      code: `export function rubberBandOffset(pullPx: number, maxPull = 96): number {
  if (pullPx <= 0) return 0;
  return maxPull * (1 - Math.exp(-pullPx / (maxPull * 1.6)));
}`,
      pitfalls: [
        'Forgetting `overscroll-behavior-y: contain` causes custom pull-to-refresh to collide with Chrome/Safari native browser reload',
        'Triggering pull-to-refresh when the user is mid-scroll (`scrollTop > 0`) ruins upward scrolling'
      ],
      checklist: [
        'Activates strictly when scroll container is at `scrollTop === 0`',
        'Provides a standard Refresh button alternative for desktop and assistive tech'
      ]
    },
    {
      id: 'magnetic-hover-restraint',
      title: 'Restrained Magnetic Pointer Micro-Attraction',
      subdomain: 'Micro-Animations',
      difficulty: 'Intermediate',
      summary: 'Subtly shift a hero CTA or floating icon by <= 4–6px toward the pointer on fine-pointer desktop devices (`(hover: hover) and (pointer: fine)`), springing smoothly back on leave.',
      standards: ['Interaction Media Features'],
      tags: ['magnetic-button', 'hover', 'micro-interaction', 'pointer-fine'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer',
      lang: 'ts',
      code: `export function computeMagneticShift(clientX: number, clientY: number, rect: DOMRect, maxPx = 5) {
  const rx = ((clientX - rect.left) / rect.width - 0.5) * 2;
  const ry = ((clientY - rect.top) / rect.height - 0.5) * 2;
  return { x: rx * maxPx, y: ry * maxPx };
}`,
      pitfalls: [
        'Shifting buttons by 25px+ causes the target to dodge away from the cursor or overlap neighboring elements',
        'Running magnetic mousemove math on touch screens where hover events fire synthetically on tap'
      ],
      checklist: [
        'Gated strictly behind `(pointer: fine)` and `prefers-reduced-motion: no-preference`',
        'Resets cleanly to `translate(0, 0)` on `pointerleave`'
      ]
    },
    {
      id: 'rolling-number-counter-motion',
      title: 'Rolling Tabular Number Counter Transition',
      subdomain: 'Micro-Animations',
      difficulty: 'Intermediate',
      summary: 'Interpolate numeric metric changes smoothly with ease-out timing and `tabular-nums` so live dashboard counters update cleanly without horizontal width jitter.',
      standards: ['OpenType Tabular Numerals', 'WAI-ARIA'],
      tags: ['counter', 'numbers', 'kpi-motion', 'tabular-nums'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric',
      lang: 'ts',
      code: `export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
}`,
      pitfalls: [
        'Updating an `aria-live` region on every single animation frame spams screen readers with 60 numbers per second',
        'Animating counters for 3 full seconds delays users from reading the actual final metric'
      ],
      checklist: [
        'Duration stays crisp (350–600ms) and jumps straight to final value under `prefers-reduced-motion`',
        'Screen reader live region announces only the settled final value'
      ]
    },
    {
      id: 'kinetic-typography-reveal',
      title: 'Clipped Line-Reveal Kinetic Headline',
      subdomain: 'Micro-Animations',
      difficulty: 'Intermediate',
      summary: 'Reveal display headlines cleanly upward out of `overflow: clip` line masks while keeping the semantic heading intact for screen readers.',
      standards: ['CSS Overflow Clip', 'WCAG Accessibility'],
      tags: ['kinetic-type', 'text-reveal', 'hero-motion', 'clip'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/overflow',
      lang: 'css',
      code: `.line-mask { display: block; overflow: clip; padding-bottom: 0.08em; }
.line-inner {
  display: block;
  animation: slide-up 420ms cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes slide-up { from { transform: translateY(105%); } to { transform: translateY(0); } }`,
      pitfalls: [
        'Splitting a headline into 40 individual `<span>` character nodes without `aria-label` on the parent causes VoiceOver to spell words letter-by-letter',
        'Omitting subtle bottom padding inside `overflow: clip` chops off descenders (`g`, `p`, `y`)'
      ],
      checklist: [
        'Adds descender clearance (`padding-bottom: 0.08em`) inside masked lines',
        'Preserves a single clean readable text string for assistive technology'
      ]
    },
    {
      id: 'tooltip-hover-delay-choreography',
      title: 'Warm-Up & Instant-Follow Tooltip Timing',
      subdomain: 'Micro-Animations',
      difficulty: 'Intermediate',
      summary: 'Delay the first tooltip by ~300ms to prevent accidental flicker during cursor travel, then reveal sibling toolbar tooltips instantaneously within a 400ms warm-up window.',
      standards: ['WCAG 2.2 SC 1.4.13', 'Radix Tooltip Pattern'],
      tags: ['tooltip-delay', 'warmup', 'toolbar', 'choreography'],
      reference: 'https://www.radix-ui.com/primitives/docs/components/tooltip',
      lang: 'ts',
      code: `let lastClosedAt = 0;
export function getTooltipOpenDelay(now = Date.now()): number {
  return now - lastClosedAt < 400 ? 0 : 300;
}
export function markTooltipClosed(now = Date.now()) { lastClosedAt = now; }`,
      pitfalls: [
        'Using 0ms delay on every tooltip causes flickering popups every time a user moves their mouse across a toolbar',
        'Using 600ms delay on every adjacent icon makes scanning a 6-icon toolbar painfully slow'
      ],
      checklist: [
        'Initial hover waits ~250–350ms; consecutive sibling hovers open immediately',
        'Keyboard `:focus-visible` opens the tooltip immediately without artificial hover delay'
      ]
    },
    {
      id: 'loading-spinner-delayed-appearance',
      title: 'Delayed Spinner Appearance (Avoiding Sub-300ms Flash)',
      subdomain: 'Motion Choreography',
      difficulty: 'Foundational',
      summary: 'Delay rendering loading spinners by 250–300ms so fast responses feel instantaneous without a disorienting single-frame spinner flash.',
      standards: ['Doherty Threshold', 'Perceived Performance'],
      tags: ['spinner', 'loading-delay', 'perceived-speed', 'flash'],
      reference: 'https://www.nngroup.com/articles/progress-indicators/',
      lang: 'css',
      code: `.delayed-spinner {
  opacity: 0;
  animation: show-spinner 150ms ease 280ms forwards, spin 750ms linear infinite;
}
@keyframes show-spinner { to { opacity: 1; } }
@keyframes spin { to { transform: rotate(360deg); } }`,
      pitfalls: [
        'Showing a spinner for 80ms makes users consciously register a wait that felt instant otherwise',
        'Removing a spinner immediately after 50ms of visibility causes an awkward flicker—if shown, keep visible for >= 250ms or smoothly cross-fade'
      ],
      checklist: [
        'Spinner waits ~250–300ms before fading in',
        'Includes `role="status"` and visually hidden loading text'
      ]
    },
    {
      id: 'css-scroll-snap-momentum',
      title: 'Natural Carousel Momentum with CSS Scroll Snap',
      subdomain: 'Scroll Motion',
      difficulty: 'Foundational',
      summary: 'Build buttery 60fps touch/trackpad carousels with native `scroll-snap-type: x mandatory` and `scroll-padding-inline` instead of fighting OS gestures in JS.',
      standards: ['CSS Scroll Snap Module Level 1'],
      tags: ['scroll-snap', 'carousel', 'momentum', 'touch'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap',
      lang: 'css',
      code: `.carousel-track {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scroll-padding-inline: 1rem;
  -webkit-overflow-scrolling: touch;
}
.carousel-card { flex: 0 0 min(82%, 340px); scroll-snap-align: start; }`,
      pitfalls: [
        'Using `mandatory` snap on tall vertical full-page sections traps users unable to read mid-section content on small screens—prefer `proximity` or horizontal card tracks',
        'Omitting Previous/Next buttons makes horizontal scroll-snap tracks hard to operate with a desktop mouse wheel'
      ],
      checklist: [
        'Pairs native horizontal scroll-snap with accessible Previous/Next buttons',
        'Uses `scroll-padding-inline` matching container gutter so snapped cards align cleanly'
      ]
    },
    {
      id: 'card-hover-elevation-restraint',
      title: 'Restrained Hover Lift & Border Illumination',
      subdomain: 'Micro-Animations',
      difficulty: 'Foundational',
      summary: 'Signal interactive cards with a subtle `-2px` vertical lift, crisp border contrast shift, and hover-gated transitions scoped to `@media (hover: hover)`.',
      standards: ['CSS Media Queries Level 4'],
      tags: ['hover-lift', 'cards', 'pointer', 'micro-interaction'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover',
      lang: 'css',
      code: `@media (hover: hover) and (pointer: fine) {
  .interactive-card { transition: transform 160ms ease, border-color 160ms ease; }
  .interactive-card:hover { transform: translateY(-2px); border-color: var(--accent-border); }
}`,
      pitfalls: [
        'Applying hover lifts globally causes "sticky hover" states on iOS/Android after tapping a card',
        'Lifting cards by `-10px` causes the card bottom edge to leave the pointer and flicker endlessly'
      ],
      checklist: [
        'Hover lifts stay subtle (1–3px) and are gated behind `@media (hover: hover)`',
        'Keyboard `:focus-visible` receives equally prominent border/ring elevation'
      ]
    },
    {
      id: 'accordion-chevron-rotation',
      title: 'Synchronized Disclosure Chevron Rotation',
      subdomain: 'Micro-Animations',
      difficulty: 'Foundational',
      summary: 'Rotate disclosure chevrons cleanly 180deg (or 90deg for tree nodes) tied directly to `[aria-expanded="true"]` or `details[open]` for clear spatial orientation.',
      standards: ['CSS Transforms', 'WAI-ARIA'],
      tags: ['chevron', 'accordion', 'disclosure', 'rotation'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details',
      lang: 'css',
      code: `.chevron { transition: transform 180ms cubic-bezier(0.2, 0, 0, 1); }
button[aria-expanded="true"] .chevron, details[open] > summary .chevron { transform: rotate(180deg); }`,
      pitfalls: [
        'Pointing a chevron upward when closed and downward when open inverts standard spatial expectation',
        'Animating chevron rotation out of sync with panel open state'
      ],
      checklist: [
        'Rotation binds declaratively to `aria-expanded="true"` or `details[open]`',
        'Icon is marked `aria-hidden="true"`'
      ]
    },
    {
      id: 'switch-thumb-translation',
      title: 'Crisp Toggle Switch Thumb & Track Transition',
      subdomain: 'Micro-Animations',
      difficulty: 'Foundational',
      summary: 'Animate toggle switch thumbs via `translateX` on `aria-checked="true"` with fast 150ms easing so binary settings feel unmistakably physical.',
      standards: ['WAI-ARIA Switch APG'],
      tags: ['switch', 'toggle', 'translatex', 'controls'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/switch/',
      lang: 'css',
      code: `.switch-thumb {
  transform: translateX(2px);
  transition: transform 150ms cubic-bezier(0.2, 0, 0, 1);
}
[role="switch"][aria-checked="true"] .switch-thumb { transform: translateX(20px); }`,
      pitfalls: [
        'Using `left: 2px → 20px` instead of `transform: translateX()` causes unnecessary layout work',
        'Using toggle switches inside forms that require clicking a separate "Save" button—switches imply immediate effect; use checkboxes for deferred submit'
      ],
      checklist: [
        'Uses `role="switch"` with `aria-checked="true|false"`',
        'Track contrast clearly differentiates On vs Off even without color'
      ]
    },
    {
      id: 'toast-stack-entrance-choreography',
      title: 'Stacked Notification Entrance & Collapse Motion',
      subdomain: 'Motion Choreography',
      difficulty: 'Intermediate',
      summary: 'Slide new notifications into a viewport corner with gentle scale+translateY while collapsing dismissed slots smoothly so remaining toasts glide into place.',
      standards: ['WAI-ARIA Live Regions'],
      tags: ['toast-motion', 'stacking', 'notifications', 'choreography'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/alert/',
      lang: 'css',
      code: `@keyframes toast-in {
  from { opacity: 0; transform: translateY(12px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.toast-item { animation: toast-in 200ms cubic-bezier(0.16, 1, 0.3, 1); }`,
      pitfalls: [
        'Stacking 8 simultaneous toasts covers the entire right half of the screen—cap visible stack at 3 and collapse older entries',
        'Animating toasts from outside the viewport width (`translateX(100vw)`) triggers horizontal scrollbars unless the container clips overflow'
      ],
      checklist: [
        'Visible toast queue caps cleanly at 3 items with safe viewport margin',
        'Toast container never creates horizontal page overflow'
      ]
    },
    {
      id: 'drawer-backdrop-coordination',
      title: 'Off-Canvas Drawer Slide & Background Isolation',
      subdomain: 'Motion Choreography',
      difficulty: 'Intermediate',
      summary: 'Slide side drawers off-screen with `translateX(±100%)`, synchronize scrim fade, lock background scroll cleanly without layout shift, and mark background `inert`.',
      standards: ['HTML Inert Attribute', 'CSS Transforms'],
      tags: ['drawer-motion', 'off-canvas', 'inert', 'scroll-lock'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert',
      lang: 'css',
      code: `html { scrollbar-gutter: stable; } /* Prevents page jump when locking body scroll */
.side-drawer {
  transform: translateX(100%);
  transition: transform 240ms cubic-bezier(0.16, 1, 0.3, 1);
}
.side-drawer[data-open="true"] { transform: translateX(0); }`,
      pitfalls: [
        'Setting `overflow: hidden` on `<body>` without `scrollbar-gutter: stable` makes the whole page shift sideways by 15px on Windows every time a drawer opens',
        'Leaving closed off-canvas drawers focusable via Tab key'
      ],
      checklist: [
        'Closed drawer sets `inert` or `visibility: hidden` so Tab never enters off-screen links',
        'Page does not jump horizontally when scroll lock engages'
      ]
    },
    {
      id: 'progress-indeterminate-sweep',
      title: 'Compositor Indeterminate Linear Progress Bar',
      subdomain: 'Micro-Animations',
      difficulty: 'Foundational',
      summary: 'Communicate unknown-duration background syncs cleanly along container top edges using a dual-transform `translateX` + `scaleX` sweep.',
      standards: ['Material Design 3 Progress Indicators'],
      tags: ['progress-bar', 'indeterminate', 'loading', 'gpu'],
      reference: 'https://m3.material.io/components/progress-indicators/overview',
      lang: 'css',
      code: `.indeterminate-fill {
  width: 45%; height: 100%; background: var(--accent);
  animation: sweep 1.3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
@keyframes sweep {
  0% { transform: translateX(-100%) scaleX(0.6); }
  50% { transform: translateX(90%) scaleX(1.1); }
  100% { transform: translateX(240%) scaleX(0.6); }
}`,
      pitfalls: [
        'Omitting `role="progressbar"` and `aria-label` leaves screen readers oblivious to background loading',
        'Using an indeterminate spinner when exact percentage progress is actually known (e.g., file upload bytes)'
      ],
      checklist: [
        'Uses indeterminate bar strictly when duration/total is unknown; switches to determinate as soon as total is known',
        'Pauses or simplifies to a subtle steady pulse under `prefers-reduced-motion`'
      ]
    },
    {
      id: 'css-focus-ring-transition',
      title: 'Crisp Focus-Visible Outline Appearance',
      subdomain: 'Micro-Animations',
      difficulty: 'Foundational',
      summary: 'Keep keyboard focus rings instantaneous and unmistakable with crisp `outline-offset` spacing rather than slow fading rings that lag behind rapid Tab pressing.',
      standards: ['WCAG 2.2 SC 2.4.11', 'CSS Selectors Level 4'],
      tags: ['focus-visible', 'outline', 'keyboard', 'responsiveness'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible',
      lang: 'css',
      code: `:where(button, a, input, select, textarea, [tabindex]):focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: 2px;
  transition: outline-offset 90ms ease;
}`,
      pitfalls: [
        'Adding a 300ms `transition: all` on buttons makes keyboard focus rings blur and trail sluggishly behind fast Tabbing',
        'Using `transition: all` accidentally animates unexpected properties like layout width or font size'
      ],
      checklist: [
        'Never use `transition: all`—always enumerate exact properties (`color, background-color, border-color, transform`)',
        'Focus rings appear immediately and pass >= 3:1 contrast against adjacent backgrounds'
      ]
    },
    {
      id: 'motion-duration-scale-tokens',
      title: 'Semantic Motion Duration Token Scale',
      subdomain: 'Motion Foundations',
      difficulty: 'Foundational',
      summary: 'Standardize UI animation timing into a crisp 4-step duration scale (instant 100ms, fast 160ms, normal 240ms, slow 360ms) scaled proportionally to travel distance.',
      standards: ['Material Design 3 Motion Tokens'],
      tags: ['duration-tokens', 'timing', 'design-tokens', 'motion-system'],
      reference: 'https://m3.material.io/styles/motion/easing-and-duration/tokens-specs',
      lang: 'css',
      code: `:root {
  --dur-micro: 110ms;  /* Button press, checkbox tick, hover tint */
  --dur-fast: 170ms;   /* Popover, tooltip, tab indicator, modal exit */
  --dur-base: 240ms;   /* Modal enter, drawer slide, accordion expand */
  --dur-slow: 360ms;   /* Full-screen route transition, complex morph */
}`,
      pitfalls: [
        'Giving small hover buttons 500ms transitions makes the entire product feel muddy and unresponsive',
        'Using identical 300ms duration for both a 16px checkbox and a full-viewport side sheet breaks physical proportionality'
      ],
      checklist: [
        'Micro-interactions stay <= 150ms; large panel transitions stay <= 320ms',
        'All animations reference semantic duration tokens instead of ad-hoc magic numbers'
      ]
    },
    {
      id: 'route-transition-scroll-restoration',
      title: 'Coordinated View Transition & Scroll-to-Top Restoration',
      subdomain: 'Motion Choreography',
      difficulty: 'Intermediate',
      summary: 'Synchronize SPA view switches with clean scroll restoration so new top-level views open at `y = 0` without mid-transition jump artifacts.',
      standards: ['History API', 'View Transitions API'],
      tags: ['route-transition', 'scroll-restoration', 'spa', 'navigation'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/History/scrollRestoration',
      lang: 'ts',
      code: `export function navigateToTab(nextTab: string, setTab: (t: string) => void) {
  setTab(nextTab);
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}`,
      pitfalls: [
        'Switching from the bottom of a long catalog to Docs without resetting scroll leaves the user staring at the footer of the new view',
        'Using `behavior: "smooth"` on page navigation causes a dizzying high-speed vertical flyback across 4,000px'
      ],
      checklist: [
        'Top-level view switches reset scroll position immediately (`behavior: "instant"`)',
        'In-page anchor jumps respect `prefers-reduced-motion` before enabling smooth scroll'
      ]
    },
    {
      id: 'css-clip-path-reveal-wipe',
      title: 'Compositor `clip-path: inset()` Wipe Reveal',
      subdomain: 'Motion Performance',
      difficulty: 'Intermediate',
      summary: 'Reveal images, comparison sliders, and banners smoothly using GPU-accelerated `clip-path: inset(...)` without reflowing inner child geometry.',
      standards: ['CSS Masking Module Level 1'],
      tags: ['clip-path', 'reveal', 'wipe', 'compositor'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path',
      lang: 'css',
      code: `.wipe-reveal {
  clip-path: inset(0 0 100% 0 round 12px);
  animation: uncover 380ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes uncover { to { clip-path: inset(0 0 0% 0 round 12px); } }`,
      pitfalls: [
        'Animating `height` on an image wrapper crops or squishes the image while triggering layout every frame',
        'Mixing incompatible `clip-path` shapes (e.g. `circle()` to `polygon()`) fails to interpolate smoothly'
      ],
      checklist: [
        'Start and end `clip-path` frames share the exact same function type and vertex count',
        'Degrades to unclipped `inset(0)` under reduced motion'
      ]
    },
    {
      id: 'canvas-particle-frame-budgeting',
      title: 'Frame-Budgeted Ambient Canvas Motion (<4ms/frame)',
      subdomain: 'Canvas & JS Motion',
      difficulty: 'Advanced',
      summary: 'Keep decorative ambient canvases silky smooth by capping particle counts, pausing when off-screen or hidden, and respecting `navigator.hardwareConcurrency` and reduced-motion.',
      standards: ['HTML Canvas 2D', 'Page Visibility API'],
      tags: ['canvas', 'frame-budget', 'visibility-api', 'performance'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API',
      lang: 'ts',
      code: `document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseCanvasLoop();
  else if (!reducedMotion) resumeCanvasLoop();
});`,
      pitfalls: [
        'Spawning 2,000 blurred radial gradient particles on a hero background pegs laptop fans and drops scrolling to 18fps',
        'Forgetting to scale canvas backing store by `Math.min(window.devicePixelRatio, 2)` creates blurry output or wastes 9x pixels on 3x phones'
      ],
      checklist: [
        'Capped at `dpr = Math.min(window.devicePixelRatio || 1, 2)`',
        'Automatically pauses on `document.hidden`, off-screen intersection, and reduced-motion'
      ]
    },
    {
      id: 'micro-shake-error-feedback',
      title: 'Subtle Horizontal Error Shake Micro-Feedback',
      subdomain: 'Micro-Animations',
      difficulty: 'Foundational',
      summary: 'Reinforce an invalid submit or wrong passcode with a brief, subtle 240ms horizontal oscillation paired with an explicit inline error message and `aria-invalid="true"`.',
      standards: ['CSS Animations', 'WCAG 2.2 SC 3.3.1'],
      tags: ['error-shake', 'validation', 'micro-interaction', 'feedback'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes',
      lang: 'css',
      code: `@keyframes gentle-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}
.input-shake { animation: gentle-shake 220ms ease-in-out; }`,
      pitfalls: [
        'Using only a shake animation with no textual explanation leaves users baffled as to why submission failed',
        'Shaking an entire full-screen modal violently causes severe discomfort for vestibular-sensitive users'
      ],
      checklist: [
        'Shake amplitude stays small (<= 6px) and is scoped strictly to the specific input or compact control',
        'Always paired with an explicit inline error message linked via `aria-describedby`'
      ]
    },
    {
      id: 'css-popover-backdrop-fade',
      title: 'Smooth Native `::backdrop` Transition for `<dialog>`',
      subdomain: 'Browser Native Motion',
      difficulty: 'Intermediate',
      summary: 'Animate the native top-layer `dialog::backdrop` opacity cleanly alongside the modal panel using `@starting-style` and `allow-discrete`.',
      standards: ['HTML Dialog Element', 'CSS Transitions Level 2'],
      tags: ['backdrop', 'dialog', 'starting-style', 'top-layer'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/::backdrop',
      lang: 'css',
      code: `dialog::backdrop {
  background: rgb(9 13 22 / 0%);
  transition: background-color 180ms ease, display 180ms allow-discrete, overlay 180ms allow-discrete;
}
dialog[open]::backdrop { background: rgb(9 13 22 / 75%); }
@starting-style { dialog[open]::backdrop { background: rgb(9 13 22 / 0%); } }`,
      pitfalls: [
        'Forgetting that `::backdrop` does NOT inherit CSS custom properties from `:root` in older browsers—declare tokens directly or use explicit color values',
        'Animating `backdrop-filter: blur(0px → 12px)` per frame is GPU-heavy; prefer static blur + fading opacity/alpha'
      ],
      checklist: [
        'Backdrop opacity animates cleanly in and out with zero jarring pop',
        'Respects `prefers-reduced-motion: reduce`'
      ]
    },
    {
      id: 'animation-choreography-hierarchy',
      title: 'Directional Continuity & Spatial Origin Mapping',
      subdomain: 'Motion Choreography',
      difficulty: 'Foundational',
      summary: 'Anchor every popover, menu, and drawer to the spatial edge or trigger that spawned it (`transform-origin`) so users maintain mental continuity.',
      standards: ['Material Design 3 Spatial Motion', 'Apple HIG'],
      tags: ['transform-origin', 'spatial-continuity', 'menus', 'choreography'],
      reference: 'https://m3.material.io/styles/motion/overview',
      lang: 'css',
      code: `.dropdown-top-right { transform-origin: top right; }
.dropdown-bottom-left { transform-origin: bottom left; }
@keyframes menu-pop { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
.dropdown-menu { animation: menu-pop 140ms cubic-bezier(0.16, 1, 0.3, 1); }`,
      pitfalls: [
        'Opening a top-right account menu from `transform-origin: center` makes it feel detached from the avatar button that triggered it',
        'Sliding a "Previous Step" wizard panel in from the right instead of the left confuses directional progress'
      ],
      checklist: [
        'Dropdowns set `transform-origin` matching their anchor corner',
        'Wizard/carousel transitions slide directionally matching forward vs backward navigation'
      ]
    },
    {
      id: 'css-details-content-transition',
      title: 'Modern `::details-content` Native Disclosure Animation',
      subdomain: 'Browser Native Motion',
      difficulty: 'Advanced',
      summary: 'Animate native HTML `<details>` open/close height smoothly using `interpolate-size: allow-keywords` and the `::details-content` pseudo-element with zero JS.',
      standards: ['CSS Pseudo-Elements Level 4', 'CSS Values Level 5'],
      tags: ['details-content', 'interpolate-size', 'zero-js', 'disclosure'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/::details-content',
      lang: 'css',
      code: `:root { interpolate-size: allow-keywords; }
details::details-content {
  block-size: 0;
  overflow: clip;
  transition: block-size 220ms ease, content-visibility 220ms allow-discrete;
}
details[open]::details-content { block-size: auto; }`,
      pitfalls: [
        'Omitting `content-visibility 220ms allow-discrete` causes closing `<details>` panels to snap shut instantly instead of animating',
        'Applying styles that break `<details>` readability in browsers not yet supporting `::details-content`'
      ],
      checklist: [
        'Progressively enhances native `<details>`—older browsers still toggle open/closed cleanly',
        'Wrapped gracefully with reduced-motion respect'
      ]
    },
    {
      id: 'css-scroll-driven-sticky-stuck',
      title: 'Sticky Header Elevation Shift on Scroll',
      subdomain: 'Scroll Motion',
      difficulty: 'Foundational',
      summary: 'Transition a sticky header or table subheader from flat flush surface to subtle elevated border/shadow only once the page scrolls past 0px.',
      standards: ['IntersectionObserver', 'Scroll-Driven Animations'],
      tags: ['sticky-header', 'scroll-shadow', 'elevation', 'navigation'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API',
      lang: 'ts',
      code: `// Observe a 1px sentinel element at the top of the document instead of running scroll handlers
const sentinel = document.querySelector('#scroll-sentinel');
if (sentinel) {
  new IntersectionObserver(([e]) => {
    header.dataset.scrolled = String(!e.isIntersecting);
  }).observe(sentinel);
}`,
      pitfalls: [
        'Attaching a non-passive `window.addEventListener("scroll", ...)` that calls `setState` on every pixel scrolled causes redundant React re-renders',
        'Rendering a heavy drop shadow on a header at `scrollY === 0` makes the top of the page look awkwardly severed'
      ],
      checklist: [
        'Uses a zero-height sentinel `IntersectionObserver` or CSS `animation-timeline: scroll()`',
        'State toggles cleanly only once when crossing the top threshold'
      ]
    },
    {
      id: 'animated-copy-icon-crossfade',
      title: 'Copy-to-Check Icon Crossfade Confirmation',
      subdomain: 'Micro-Animations',
      difficulty: 'Foundational',
      summary: 'Swap Copy icon to Checkmark with a crisp 140ms scale+opacity crossfade while preserving fixed button width so neighboring toolbar controls never shift.',
      standards: ['Micro-Interaction Craft'],
      tags: ['copy-button', 'icon-swap', 'crossfade', 'stability'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText',
      lang: 'tsx',
      code: `<button type="button" onClick={handleCopy} className="inline-flex items-center gap-1.5 min-w-[92px] justify-center">
  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
  <span>{copied ? 'Copied!' : 'Copy'}</span>
</button>`,
      pitfalls: [
        'Changing button text from "Copy" to "Copied to clipboard!" without `min-width` pushes adjacent toolbar buttons sideways',
        'Failing to clear previous timeout handles on rapid repeated clicks causes premature icon flicker'
      ],
      checklist: [
        'Button keeps stable horizontal footprint across idle and copied states',
        'Clears active timer cleanly on repeated clicks and unmount'
      ]
    },
    {
      id: 'smooth-anchor-scroll-offset',
      title: 'Accessible Smooth Anchor Scrolling (`scroll-margin-top`)',
      subdomain: 'Scroll Motion',
      difficulty: 'Foundational',
      summary: 'Enable smooth in-page anchor navigation gated behind `prefers-reduced-motion: no-preference` paired with `scroll-margin-top` so sticky headers never cover target headings.',
      standards: ['CSS Scroll Snap', 'WCAG 2.2 SC 2.4.11'],
      tags: ['smooth-scroll', 'scroll-margin-top', 'anchors', 'sticky-header'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-margin-top',
      lang: 'css',
      code: `@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}
h2[id], h3[id], section[id] { scroll-margin-top: 5.5rem; }`,
      pitfalls: [
        'Setting `scroll-behavior: smooth` unconditionally overrides `prefers-reduced-motion` and makes browser `Ctrl+F` searches lag',
        'Omitting `scroll-margin-top` hides anchor-linked headings and focused elements behind fixed 64px navbars (violates WCAG 2.2 SC 2.4.11 Focus Not Obscured)'
      ],
      checklist: [
        'Smooth scroll is strictly wrapped in `@media (prefers-reduced-motion: no-preference)`',
        'All anchored sections and headings include `scroll-margin-top` >= sticky header height + 16px'
      ]
    },
    {
      id: 'framer-motion-reduced-config',
      title: 'Global `<MotionConfig reducedMotion="user">` Guard',
      subdomain: 'Motion Libraries',
      difficulty: 'Foundational',
      summary: 'Wrap React motion applications in `<MotionConfig reducedMotion="user">` so every transform/layout motion automatically honors OS accessibility settings.',
      standards: ['WCAG 2.2 SC 2.3.3', 'Motion for React'],
      tags: ['framer-motion', 'motion-config', 'reduced-motion', 'react'],
      reference: 'https://motion.dev/docs/react-motion-config',
      lang: 'tsx',
      code: `import { MotionConfig } from 'motion/react';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}`,
      pitfalls: [
        'Leaving `reducedMotion` unconfigured forces manual `useReducedMotion()` boilerplate inside every single animated component',
        'Relying on `reducedMotion="user"` alone without verifying infinite looping canvas/SVG keyframes'
      ],
      checklist: [
        'Root app shell enforces global OS reduced-motion policy',
        'Opacity/color feedback remains intact while positional motion disables'
      ]
    },
    {
      id: 'css-animations-pause-offscreen',
      title: 'Pausing Off-Screen Infinite CSS Animations',
      subdomain: 'Motion Performance',
      difficulty: 'Intermediate',
      summary: 'Toggle `animation-play-state: paused` on decorative looping loaders, gradients, or charts whenever they leave the viewport to save battery and GPU cycles.',
      standards: ['IntersectionObserver', 'CSS Animations'],
      tags: ['animation-play-state', 'battery', 'performance', 'offscreen'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state',
      lang: 'ts',
      code: `const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    (e.target as HTMLElement).style.animationPlayState = e.isIntersecting ? 'running' : 'paused';
  }
});`,
      pitfalls: [
        'Running 15 infinite CSS pulse/orbit animations down a long landing page wastes continuous GPU compositing even while scrolled away',
        'Forgetting to disconnect the `IntersectionObserver` on component unmount'
      ],
      checklist: [
        'Every off-screen looping decoration pauses automatically',
        'Observer cleans up cleanly on unmount'
      ]
    },
    {
      id: 'inline-validation-reveal-motion',
      title: 'Calm Inline Validation Message Reveal',
      subdomain: 'Micro-Animations',
      difficulty: 'Foundational',
      summary: 'Fade and slide inline field validation messages softly into reserved or gently expanding space so error announcements feel informative rather than jarringly jumpy.',
      standards: ['Form UX', 'WAI-ARIA'],
      tags: ['validation-motion', 'forms', 'inline-errors', 'calm-ui'],
      reference: 'https://www.w3.org/WAI/tutorials/forms/notifications/',
      lang: 'css',
      code: `@keyframes error-appear {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}
.field-error { animation: error-appear 160ms ease-out; }`,
      pitfalls: [
        'Causing a 40px vertical jump in a dense checkout form right as the user clicks the Submit button causes mis-clicks',
        'Fading out error messages automatically before the user finishes correcting the field'
      ],
      checklist: [
        'Error message stays visible until the field becomes valid',
        'Subtle 160ms entrance pairs with `aria-invalid="true"` and `aria-describedby`'
      ]
    },
    {
      id: 'css-discrete-visibility-transition',
      title: 'Clean `visibility` + `opacity` Fade Without Ghost Clicks',
      subdomain: 'Motion Foundations',
      difficulty: 'Foundational',
      summary: 'Pair `opacity` with delayed `visibility` transitions (or `allow-discrete`) so faded-out tooltips and menus never intercept accidental mouse clicks or trap focus.',
      standards: ['CSS Transitions'],
      tags: ['visibility', 'opacity', 'pointer-events', 'fade'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/visibility',
      lang: 'css',
      code: `.tooltip {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 140ms ease, visibility 0s linear 140ms;
}
.tooltip[data-open="true"] {
  opacity: 1;
  visibility: visible;
  transition: opacity 140ms ease, visibility 0s linear 0s;
}`,
      pitfalls: [
        'Fading a panel to `opacity: 0` without `visibility: hidden` or `pointer-events: none` leaves an invisible wall blocking clicks underneath',
        'Putting `visibility: hidden` immediately on close cuts off the fade-out animation abruptly'
      ],
      checklist: [
        'Delay `visibility: hidden` until fade-out finishes; set `visibility: visible` immediately on open',
        'Hidden elements never accept Tab focus or pointer clicks'
      ]
    },
    {
      id: 'scroll-linked-parallax-fade-header',
      title: 'Hero Content Gentle Fade-Out on Scroll',
      subdomain: 'Scroll Motion',
      difficulty: 'Intermediate',
      summary: 'Gently attenuate hero ambient backdrops as users scroll into core content using `animation-timeline: scroll()` so reading focus shifts cleanly to dense sections.',
      standards: ['Scroll-Driven Animations'],
      tags: ['hero-fade', 'scroll-timeline', 'focus', 'editorial'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/animation-range',
      lang: 'css',
      code: `@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .hero-glow {
      animation: dim-glow linear both;
      animation-timeline: scroll(root block);
      animation-range: 0px 360px;
    }
  }
}
@keyframes dim-glow { from { opacity: 1; } to { opacity: 0.2; } }`,
      pitfalls: [
        'Fading primary interactive navigation or hero text completely to 0 before the user finishes reading it',
        'Animating blur radius `filter: blur(0 → 20px)` on scroll causes severe GPU stalls on integrated graphics'
      ],
      checklist: [
        'Only decorative backgrounds/glows fade on scroll; readable text stays sharp',
        'Uses compositor-only `opacity` changes'
      ]
    },
    {
      id: 'optimistic-checkmark-celebration',
      title: 'Restrained Task Completion Motion (Strike + Tick)',
      subdomain: 'Micro-Animations',
      difficulty: 'Foundational',
      summary: 'Reward checklist or todo completion with an instant SVG tick draw and subtle muted text transition so repeated completions feel gratifying without slowing rapid batch checking.',
      standards: ['Micro-Interaction Craft'],
      tags: ['checklist', 'completion', 'micro-interaction', 'delight'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/transition',
      lang: 'css',
      code: `.check-box { transition: background-color 140ms ease, border-color 140ms ease, transform 120ms ease; }
.check-box[data-checked="true"] { background: #10b981; border-color: #34d399; transform: scale(1.04); }`,
      pitfalls: [
        'Launching a 3-second full-screen confetti explosion on every single routine checklist tick annoys power users',
        'Removing completed items instantaneously before the user sees their checkmark confirm the click'
      ],
      checklist: [
        'Visual check confirmation fires immediately (<150ms) and stays calm for high-frequency tasks',
        'Uses `aria-pressed` or native `<input type="checkbox">` semantics'
      ]
    },
    {
      id: 'prefers-reduced-transparency',
      title: 'Honoring `prefers-reduced-transparency` in Layered Overlays',
      subdomain: 'Motion Accessibility',
      difficulty: 'Intermediate',
      summary: 'Switch frosted glass overlays (`backdrop-filter`) to solid high-contrast surfaces when users enable OS Reduce Transparency for visual clarity.',
      standards: ['CSS Media Queries Level 5', 'Apple HIG Accessibility'],
      tags: ['reduced-transparency', 'backdrop-filter', 'a11y', 'contrast'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-transparency',
      lang: 'css',
      code: `.frosted-surface { background: rgb(15 23 42 / 84%); backdrop-filter: blur(12px); }
@media (prefers-reduced-transparency: reduce) {
  .frosted-surface { background: #0f172a; backdrop-filter: none; }
}`,
      pitfalls: [
        'Ignoring OS transparency preferences leaves visually sensitive users struggling with blurred patterns behind text',
        'Using translucent borders that disappear when solid surface overrides kick in'
      ],
      checklist: [
        'All `backdrop-filter` surfaces provide crisp opaque overrides under `prefers-reduced-transparency: reduce`',
        'Text and border contrast remain strong in both translucent and opaque modes'
      ]
    },
    {
      id: 'css-motion-path-offset',
      title: 'CSS Motion Path (`offset-path` & `offset-distance`)',
      subdomain: 'SVG & Vector Motion',
      difficulty: 'Advanced',
      summary: 'Guide indicators, data packets, or diagram nodes smoothly along curved SVG trajectories natively in CSS using `offset-path: path(...)` and `offset-distance`.',
      standards: ['CSS Motion Path Module Level 1'],
      tags: ['offset-path', 'motion-path', 'diagrams', 'css'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/offset-path',
      lang: 'css',
      code: `.packet-dot {
  offset-path: path('M 10 40 Q 110 0 210 40');
  offset-rotate: auto;
  animation: travel 2.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
@keyframes travel { from { offset-distance: 0%; } to { offset-distance: 100%; } }`,
      pitfalls: [
        'Hardcoding pixel `path()` coordinates inside a fluidly scaled container causes the dot to drift off the visual line',
        'Running decorative path animations continuously without pausing under `prefers-reduced-motion`'
      ],
      checklist: [
        'Matches coordinate space cleanly with its diagram container or SVG viewBox',
        'Pauses when off-screen or when reduced motion is preferred'
      ]
    },
    {
      id: 'staggered-skeleton-to-content-fade',
      title: 'Smooth Skeleton-to-Content Crossfade',
      subdomain: 'Motion Choreography',
      difficulty: 'Foundational',
      summary: 'Fade resolved real content cleanly in over 160ms once data loads so transitioning from skeleton placeholders to live cards feels seamless rather than flickering.',
      standards: ['Perceived Performance'],
      tags: ['skeleton', 'crossfade', 'loading-transition', 'polish'],
      reference: 'https://web.dev/articles/cls',
      lang: 'css',
      code: `@keyframes content-settle {
  from { opacity: 0; }
  to { opacity: 1; }
}
.loaded-grid { animation: content-settle 160ms ease-out; }`,
      pitfalls: [
        'Adding vertical `translateY(24px)` movement when swapping skeletons for live data makes the layout look like it shifted',
        'Running fade-in on already-cached instant renders causes unnecessary flash'
      ],
      checklist: [
        'Uses subtle pure opacity settle (`0 → 1`) with zero positional shift',
        'Skips fade when data is already hydrated synchronously'
      ]
    },
    {
      id: 'devtools-animation-audit-workflow',
      title: 'DevTools 6x CPU Throttle & Layers Motion Audit',
      subdomain: 'Motion Performance',
      difficulty: 'Intermediate',
      summary: 'Verify every animation under Chrome DevTools 4x–6x CPU throttling with Paint Flashing and Layout Shift Regions enabled to guarantee smooth real-world mobile frame pacing.',
      standards: ['Chrome DevTools Performance'],
      tags: ['devtools', 'paint-flashing', 'frame-pacing', 'profiling'],
      reference: 'https://developer.chrome.com/docs/devtools/rendering/performance',
      lang: 'ts',
      code: `// Quick programmatic frame-drop monitor during local QA
let prev = performance.now();
export function checkFrameBudget(now: number) {
  const frameMs = now - prev;
  prev = now;
  if (frameMs > 24) console.warn(\`Dropped frame detected: \${frameMs.toFixed(1)}ms\`);
}`,
      pitfalls: [
        'Testing animations exclusively on an M3/M4 desktop hides 20fps jank suffered by mid-tier Android phones',
        'Ignoring "Recalculate Style" spikes caused by animating CSS variables on `document.documentElement`'
      ],
      checklist: [
        'Zero green paint flashes appear during idle/hover/drawer animations on GPU-composited elements',
        'Frame times remain under 16.6ms even under 4x CPU slowdown'
      ]
    },
    {
      id: 'css-counter-increment-motion-guard',
      title: 'Zero-Jank Sticky Progress & Scroll-Padding Coordination',
      subdomain: 'Scroll Motion',
      difficulty: 'Intermediate',
      summary: 'Coordinate `scroll-padding-top`, sticky headers, and scroll-driven indicators so smooth scrolling and keyboard focus sweeps never hide active elements.',
      standards: ['CSS Scroll Snap', 'WCAG 2.2 SC 2.4.11'],
      tags: ['scroll-padding', 'sticky', 'focus-not-obscured', 'scroll'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-padding-top',
      lang: 'css',
      code: `:root {
  --header-height: 4rem;
  scroll-padding-top: calc(var(--header-height) + 1rem);
}`,
      pitfalls: [
        'Setting `scroll-margin-top` on headings only while forgetting `scroll-padding-top` on `:root` still allows Tab-focused inputs to scroll underneath sticky navbars',
        'Forgetting to update `--header-height` on mobile when a secondary mobile tab bar adds 40px to header height'
      ],
      checklist: [
        'Sets `:root { scroll-padding-top: ... }` dynamically matching responsive header height',
        'Verified by Tabbing backward through an entire long page with zero obscured focus rings'
      ]
    },
    {
      id: 'micro-ripple-ring-feedback',
      title: 'Restrained Radial Focus/Click Halo Pulse',
      subdomain: 'Micro-Animations',
      difficulty: 'Foundational',
      summary: 'Use a single quick expanding ring (`scale(0.8→1.4)` + `opacity: 0.4→0`) strictly for live confirmation beacons or primary canvas actions without distracting continuous loops.',
      standards: ['CSS Animations', 'Compositor Performance'],
      tags: ['pulse', 'halo', 'feedback', 'micro-animation'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/animation-iteration-count',
      lang: 'css',
      code: `@keyframes one-shot-ring {
  from { transform: scale(0.9); opacity: 0.45; }
  to { transform: scale(1.35); opacity: 0; }
}
.confirm-ring { animation: one-shot-ring 380ms cubic-bezier(0.16, 1, 0.3, 1) 1 forwards; }`,
      pitfalls: [
        'Running infinite pulsing halos on 10 static CTA buttons creates overwhelming visual anxiety',
        'Leaving `pointer-events: auto` on pseudo-element rings intercepts neighboring clicks'
      ],
      checklist: [
        'One-shot confirmations run once (`animation-iteration-count: 1`) with `pointer-events: none`',
        'Disabled cleanly under `prefers-reduced-motion: reduce`'
      ]
    },
    {
      id: 'spring-drag-reorder-feedback',
      title: 'Tactile Drag-and-Drop Lift, Shadow & Drop-Slot Preview',
      subdomain: 'Physics Motion',
      difficulty: 'Intermediate',
      summary: 'Elevate dragged items with subtle `scale(1.02)`, elevated shadow, and a crisp placeholder slot showing exact insertion geometry before drop.',
      standards: ['Pointer Events', 'WCAG 2.2 SC 2.5.7'],
      tags: ['drag-and-drop', 'reorder', 'lift', 'drop-slot'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html',
      lang: 'css',
      code: `.sortable-item[data-dragging="true"] {
  transform: scale(1.02);
  box-shadow: 0 20px 44px rgb(0 0 0 / 45%);
  z-index: 30;
  cursor: grabbing;
}
.drop-slot { border: 2px dashed var(--accent); background: rgb(56 189 248 / 8%); border-radius: 0.75rem; }`,
      pitfalls: [
        'Rotating dragged cards wildly (`rotate(8deg)`) makes text unreadable and obscures drop targets',
        'Providing drag-only reordering with no Up/Down keyboard reorder buttons violates WCAG 2.2 SC 2.5.7'
      ],
      checklist: [
        'Clear drop target slot highlights before release and snaps cleanly on drop',
        'Full keyboard reordering works with live screen-reader announcements ("Moved item 2 to position 4")'
      ]
    },
    {
      id: 'css-opacity-stagger-grid-filter',
      title: 'Calm Zero-Jank Filter Transition for Large Catalogs',
      subdomain: 'Motion Performance',
      difficulty: 'Foundational',
      summary: 'Keep large catalog filtering (100–500+ items) instantaneous without running 400 simultaneous layout morphs that lock the main thread.',
      standards: ['Core Web Vitals INP'],
      tags: ['filtering', 'inp', 'catalog', 'restraint'],
      reference: 'https://web.dev/articles/inp',
      lang: 'tsx',
      code: `// Use React useDeferredValue so search input stays 100% responsive while large grids re-filter
const deferredQuery = useDeferredValue(searchQuery);
const filtered = useMemo(() => filterItems(items, deferredQuery), [items, deferredQuery]);`,
      pitfalls: [
        'Wrapping 450 catalog cards in animated layout-morph wrappers causes multi-second typing lag on every keystroke',
        'Debouncing local in-memory search by 500ms makes instant client-side catalogs feel broken'
      ],
      checklist: [
        'Typing in catalog search keeps INP < 50ms even with 450+ records',
        'Paginates/slices visible DOM nodes cleanly (e.g., 24–36 cards per page)'
      ]
    }
  ]
};
