// Domain 06: Responsive & Adaptive Design Engineering
module.exports = {
  id: '06-responsive-adaptive',
  label: 'Responsive & Adaptive',
  description: 'Mobile-first architecture, Container Queries, fluid clamp() scales, Subgrid, dynamic viewport units (dvh), safe-area insets, responsive images, RTL logical properties, and touch ergonomics.',
  skills: [
    {
      id: 'mobile-first-min-width-breakpoints',
      title: 'Mobile-First Progressive `min-width` Breakpoints',
      subdomain: 'Responsive Architecture',
      difficulty: 'Foundational',
      summary: 'Author single-column mobile styles as the clean default and layer multi-column enhancements via ascending `min-width` media queries aligned to content needs.',
      standards: ['CSS Media Queries Level 4'],
      tags: ['mobile-first', 'breakpoints', 'min-width', 'responsive'],
      reference: 'https://web.dev/learn/design/media-queries',
      lang: 'css',
      code: `.catalog-grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }
@media (min-width: 40rem) { .catalog-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 64rem) { .catalog-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }`,
      pitfalls: [
        'Writing desktop-first `max-width` overrides forces mobile devices to download and undo complex multi-column rules',
        'Hardcoding breakpoints to specific phone brand pixel widths instead of where the content genuinely needs more room'
      ],
      checklist: [
        'Layout renders cleanly with zero horizontal overflow at 320px, 390px, 768px, 1024px, and 1440px',
        'Uses `em`/`rem` or consistent Tailwind breakpoint tokens uniformly'
      ]
    },
    {
      id: 'css-container-queries-components',
      title: 'Component-Driven CSS Container Queries (`@container`)',
      subdomain: 'Container Queries',
      difficulty: 'Intermediate',
      summary: 'Make reusable cards, KPI tiles, and sidebars adapt to their parent container’s actual inline width rather than global viewport width using `container-type: inline-size`.',
      standards: ['CSS Containment Module Level 3'],
      tags: ['container-queries', 'at-container', 'modular-css', 'components'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries',
      lang: 'css',
      code: `.card-host { container-type: inline-size; container-name: skill-card; }
.card-inner { display: grid; gap: 0.75rem; }
@container skill-card (min-width: 420px) {
  .card-inner { grid-template-columns: 1fr auto; align-items: center; }
}`,
      pitfalls: [
        'Setting `container-type: size` (instead of `inline-size`) collapses container height to 0 unless an explicit block height is given',
        'Querying the same element that declares `container-type` fails—a container query always styles descendants of the container'
      ],
      checklist: [
        'Always prefers `container-type: inline-size` for fluid-height UI cards',
        'Names containers (`container-name`) so nested container queries never collide'
      ]
    },
    {
      id: 'container-query-length-units',
      title: 'Container Query Units (`cqi`, `cqb`, `cqw`) for Fluid Components',
      subdomain: 'Container Queries',
      difficulty: 'Intermediate',
      summary: 'Scale internal card headings, padding, and badges proportionally to their own container width via `clamp(..., 4cqi, ...)` so one component works inside both narrow sidebars and wide hero slots.',
      standards: ['CSS Containment Module Level 3'],
      tags: ['cqi', 'container-units', 'fluid-components', 'clamp'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries#container_query_length_units',
      lang: 'css',
      code: `.metric-box { container-type: inline-size; }
.metric-number { font-size: clamp(1.25rem, 8cqi, 2.5rem); font-weight: 800; line-height: 1.1; }`,
      pitfalls: [
        'Using raw `8cqi` without `clamp()` lets text shrink unreadably tiny in narrow rails or balloon absurdly wide on ultrawide monitors',
        'Using `cqi` without an ancestor declaring `container-type: inline-size` falls back to the small viewport width unexpectedly'
      ],
      checklist: [
        'Always wraps `cqi` expressions inside `clamp(minRem, preferredCqi, maxRem)`',
        'Verifies component legibility inside both 240px sidebars and 800px main panes'
      ]
    },
    {
      id: 'css-container-style-queries',
      title: 'CSS Container Style Queries (`@container style(...)`)',
      subdomain: 'Container Queries',
      difficulty: 'Advanced',
      summary: 'Theme or vary nested component surfaces cleanly based on an ancestor’s custom property value (`@container style(--variant: compact)`) without sprawling modifier class permutations.',
      standards: ['CSS Containment Module Level 3'],
      tags: ['style-queries', 'custom-properties', 'theming', 'container-queries'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_size_and_style_queries',
      lang: 'css',
      code: `.dense-zone { --density: compact; }
@container style(--density: compact) {
  .list-row { padding-block: 0.375rem; font-size: 0.8125rem; }
}`,
      pitfalls: [
        'Relying on style queries for essential core layout without progressive enhancement fallback in older browsers',
        'Trying to style the container element itself instead of its descendants'
      ],
      checklist: [
        'Uses style queries as clean progressive enhancement paired with sensible defaults',
        'Keeps custom property values discrete and well-documented'
      ]
    },
    {
      id: 'fluid-typography-clamp',
      title: 'Zoom-Safe Fluid Typography with CSS `clamp()`',
      subdomain: 'Fluid Scales',
      difficulty: 'Foundational',
      summary: 'Interpolate heading sizes smoothly across viewport widths using `clamp(min, rem + vw, max)`—always including a `rem` term in the middle slope so 200% browser zoom still scales text.',
      standards: ['CSS Values Level 4', 'WCAG 2.2 SC 1.4.4'],
      tags: ['clamp', 'fluid-type', 'typography', 'zoom-safe'],
      reference: 'https://web.dev/articles/min-max-clamp',
      lang: 'css',
      code: `/* Adding a rem base to the vw term preserves browser text zoom accessibility */
.hero-h1 { font-size: clamp(1.875rem, 1.25rem + 2.5vw, 3.5rem); }
.section-h2 { font-size: clamp(1.375rem, 1.1rem + 1vw, 2rem); }`,
      pitfalls: [
        'Writing `clamp(1.5rem, 5vw, 3rem)` with a pure `vw` middle term breaks WCAG 2.2 SC 1.4.4 text zoom because `vw` ignores user font scaling',
        'Making `max` more than 2.5x larger than `min` can prevent 200% zoom from doubling size at certain desktop widths'
      ],
      checklist: [
        'Preferred middle parameter always combines `rem + vw`',
        'Verified that 200% browser zoom increases rendered heading size clearly'
      ]
    },
    {
      id: 'fluid-spacing-gutter-scales',
      title: 'Fluid Section Spacing & Container Padding (`clamp()`)',
      subdomain: 'Fluid Scales',
      difficulty: 'Foundational',
      summary: 'Replace stepped padding media queries with smooth `clamp()` spacing tokens so mobile screens maximize content width while desktops enjoy generous editorial breathing room.',
      standards: ['CSS Values Level 4'],
      tags: ['fluid-spacing', 'gutters', 'clamp', 'responsive'],
      reference: 'https://utopia.fyi/space/calculator/',
      lang: 'css',
      code: `:root {
  --gutter: clamp(1rem, 3vw, 2rem);
  --section-gap: clamp(2.5rem, 6vw, 5.5rem);
}
.container { width: min(100% - 2 * var(--gutter), 80rem); margin-inline: auto; }`,
      pitfalls: [
        'Keeping 64px horizontal page padding on a 375px phone crushes content into an awkward 247px strip',
        'Over-scaling vertical padding with `15vh` creates huge empty canyons on tall 4K monitors'
      ],
      checklist: [
        'Container uses `min(100% - 2 * var(--gutter), maxW)` for crisp consistent edge clearance',
        'Mobile horizontal padding stays compact (16px) while desktop opens cleanly (24–32px)'
      ]
    },
    {
      id: 'css-grid-auto-fit-minmax',
      title: 'Breakpoint-Free Intrinsic Grid (`auto-fit` / `auto-fill` + `minmax`)',
      subdomain: 'Intrinsic Layouts',
      difficulty: 'Foundational',
      summary: 'Build self-adapting card grids without writing a single media query using `repeat(auto-fill, minmax(min(260px, 100%), 1fr))`.',
      standards: ['CSS Grid Layout Level 1'],
      tags: ['auto-fit', 'auto-fill', 'minmax', 'intrinsic-grid'],
      reference: 'https://web.dev/learn/css/grid',
      lang: 'css',
      code: `.intrinsic-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
  gap: 1rem;
}`,
      pitfalls: [
        'Using `auto-fit` on filtered search results stretches a single matching card awkwardly across 100% of a 1440px screen—use `auto-fill` for catalog grids so 1 result keeps normal card width!',
        'Writing `minmax(280px, 1fr)` without `min(280px, 100%)` causes horizontal overflow on narrow 260px containers'
      ],
      checklist: [
        'Catalog grids use `auto-fill` so single search results maintain natural card proportions',
        'Always wraps minimum width in `min(Xpx, 100%)`'
      ]
    },
    {
      id: 'css-subgrid-card-alignment',
      title: 'CSS Subgrid Cross-Card Row Alignment',
      subdomain: 'Intrinsic Layouts',
      difficulty: 'Intermediate',
      summary: 'Align headers, descriptions, metadata strips, and action footers horizontally across neighboring grid cards regardless of title wrap length using `grid-template-rows: subgrid`.',
      standards: ['CSS Grid Layout Level 2 (Subgrid)'],
      tags: ['subgrid', 'card-alignment', 'css-grid', 'polish'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid',
      lang: 'css',
      code: `.card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr)); gap: 1.25rem; }
.card-subgrid {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  row-gap: 0.75rem;
}`,
      pitfalls: [
        'Forgetting `grid-row: span N` matching the exact number of inner bands collapses all subgrid children into a single overlapping row',
        'Forgetting to reset `row-gap` on the subgrid card inherits the outer grid’s huge card-to-card gap between internal title and paragraph'
      ],
      checklist: [
        'Span count matches inner band count (e.g., Header, Body, Footer = `span 3`)',
        'Sets a tight internal `row-gap` distinct from the outer grid gap'
      ]
    },
    {
      id: 'dynamic-viewport-units-dvh-svh',
      title: 'Dynamic Viewport Units (`dvh`, `svh`, `lvh`) for Mobile Chrome',
      subdomain: 'Mobile Viewports',
      difficulty: 'Foundational',
      summary: 'Replace broken `100vh` full-height mobile layouts with `100dvh` (for dynamic full-screen drawers/apps) and `100svh` (for stable hero sections) so mobile browser address bars never clip footers.',
      standards: ['CSS Values and Units Level 4'],
      tags: ['dvh', 'svh', 'mobile-safari', 'viewport-units'],
      reference: 'https://web.dev/blog/viewport-units',
      lang: 'css',
      code: `.app-modal-full { min-height: 100vh; min-height: 100dvh; }
.hero-above-fold { min-height: 85svh; } /* Stable on iOS Safari scroll without jump */`,
      pitfalls: [
        'Using `100vh` on iOS Safari hides fixed bottom action bars underneath the floating URL toolbar',
        'Using `100dvh` on scrolling editorial hero sections causes slight layout resizing every time the mobile URL bar collapses—use `svh` for scrolling heroes and `dvh` for fixed app shells'
      ],
      checklist: [
        'Fixed app shells and full-screen sheets use `100dvh` with `100vh` fallback',
        'Scrolling hero sections use `svh` so page height stays rock steady during scroll'
      ]
    },
    {
      id: 'safe-area-insets-notches',
      title: 'Safe-Area Insets (`env(safe-area-inset-*)`) for Notches & Gesture Bars',
      subdomain: 'Mobile Viewports',
      difficulty: 'Foundational',
      summary: 'Protect sticky headers, bottom tab bars, and full-bleed sheets from overlapping iPhone Dynamic Island, camera cutouts, and home gesture bars via `viewport-fit=cover` and `env(safe-area-inset-*)`.',
      standards: ['CSS Environment Variables Module Level 1'],
      tags: ['safe-area', 'notch', 'ios', 'mobile-nav'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/env',
      lang: 'css',
      code: `.mobile-bottom-nav {
  padding-bottom: max(0.5rem, env(safe-area-inset-bottom));
  padding-left: max(0.75rem, env(safe-area-inset-left));
  padding-right: max(0.75rem, env(safe-area-inset-right));
}`,
      pitfalls: [
        'Using `env(safe-area-inset-bottom)` without wrapping in `max(12px, ...)` leaves 0px padding on non-notched desktop/Android screens',
        'Forgetting `safe-area-inset-left` and `right` clips content in landscape phone orientation'
      ],
      checklist: [
        'Fixed bottom navbars, sheets, and floating buttons apply `max(basePad, env(safe-area-inset-bottom))`',
        'Verified cleanly in both portrait and landscape mobile orientations'
      ]
    },
    {
      id: 'responsive-images-srcset-sizes',
      title: 'Responsive Resolution Switching (`srcset` & `sizes`)',
      subdomain: 'Responsive Media',
      difficulty: 'Intermediate',
      summary: 'Serve right-sized AVIF/WebP image widths via `srcset` width descriptors (`400w`, `800w`, `1600w`) and accurate `sizes` hints so phones never download 4MB desktop hero banners.',
      standards: ['HTML Living Standard Responsive Images', 'Core Web Vitals LCP'],
      tags: ['srcset', 'sizes', 'responsive-images', 'lcp'],
      reference: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images',
      lang: 'html',
      code: `<img
  src="/hero-800.webp"
  srcset="/hero-400.webp 400w, /hero-800.webp 800w, /hero-1600.webp 1600w"
  sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 640px"
  width="1600" height="900" alt="Architecture overview" decoding="async"
/>`,
      pitfalls: [
        'Omitting `sizes` when using `w` descriptors causes browsers to default to `100vw` and over-download huge images for small 300px cards',
        'Omitting intrinsic `width` and `height` attributes causes CLS layout jumps while images download'
      ],
      checklist: [
        'Every responsive `<img>` declares accurate `sizes`, `width`, and `height`',
        'Uses modern formats (`avif`, `webp`) via `<picture>` when photo-heavy'
      ]
    },
    {
      id: 'art-direction-picture-element',
      title: 'Art Direction Cropping with `<picture>` & `<source media>`',
      subdomain: 'Responsive Media',
      difficulty: 'Intermediate',
      summary: 'Swap landscape desktop hero compositions for tightly framed portrait/square mobile crops via `<picture>` so the key visual subject stays sharp and legible on narrow screens.',
      standards: ['HTML Picture Element'],
      tags: ['picture', 'art-direction', 'responsive-images', 'cropping'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture',
      lang: 'html',
      code: `<picture>
  <source media="(min-width: 768px)" srcset="/banner-wide.webp" width="1600" height="600" />
  <img src="/banner-mobile.webp" width="750" height="750" alt="Workspace preview" class="w-full h-auto" />
</picture>`,
      pitfalls: [
        'Shrinking a wide 21:9 desktop UI screenshot down to 375px makes every label inside the screenshot microscopically unreadable',
        'Forgetting `alt` on the fallback `<img>` inside `<picture>` (alt always lives on `<img>`, never `<source>`)'
      ],
      checklist: [
        'Each `<source>` matches its crop’s intrinsic `width`/`height`',
        'Fallback `<img>` includes meaningful `alt` text'
      ]
    },
    {
      id: 'css-logical-properties-rtl',
      title: 'CSS Logical Properties (`inline-start`, `margin-block`) for RTL/i18n',
      subdomain: 'Internationalization & RTL',
      difficulty: 'Intermediate',
      summary: 'Write layout spacing, borders, and alignment with logical properties (`padding-inline`, `margin-block-end`, `inset-inline-start`, `text-align: start`) so Arabic, Hebrew, and Persian RTL views mirror automatically.',
      standards: ['CSS Logical Properties Level 1'],
      tags: ['logical-properties', 'rtl', 'i18n', 'dir-rtl'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values',
      lang: 'css',
      code: `.callout {
  border-inline-start: 4px solid var(--accent);
  padding-inline: 1rem;
  padding-block: 0.75rem;
  text-align: start;
}`,
      pitfalls: [
        'Hardcoding `margin-left`, `border-left`, and `text-align: left` forces brittle `[dir="rtl"]` override duplication across hundreds of rules',
        'Mirroring non-directional icons like clocks, checkmarks, or media play buttons—only mirror directional arrows/chevrons (`:dir(rtl)`)!'
      ],
      checklist: [
        'Padding, borders, and absolute offsets use logical properties (`ps-*`, `pe-*`, `ms-*`, `start-*`)',
        'Directional arrows flip cleanly under `[dir="rtl"]` while checkmarks/clocks stay unflipped'
      ]
    },
    {
      id: 'thumb-zone-mobile-ergonomics',
      title: 'One-Handed Mobile Thumb-Zone Navigation Ergonomics',
      subdomain: 'Touch Ergonomics',
      difficulty: 'Foundational',
      summary: 'Position frequent mobile actions, primary tabs, and filter triggers in the easy-to-reach lower half of the viewport rather than burying primary triggers in the top-left corner.',
      standards: ['Steven Hoober Mobile Ergonomics', 'Apple HIG', 'Material Design 3'],
      tags: ['thumb-zone', 'bottom-nav', 'mobile-ux', 'ergonomics'],
      reference: 'https://m3.material.io/components/navigation-bar/overview',
      lang: 'css',
      code: `.mobile-tab-bar {
  position: sticky; bottom: 0;
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
  min-height: 56px;
  padding-bottom: env(safe-area-inset-bottom);
}`,
      pitfalls: [
        'Packing 7 tiny icons into a mobile bottom tab bar breaks 44px touch targets—cap bottom navigation at 3–5 clear destinations',
        'Placing destructive actions directly inside the natural thumb resting zone without confirmation'
      ],
      checklist: [
        'Mobile primary tab bar keeps 3–5 labeled destinations with >= 44px touch height',
        'Active destination is clearly distinguished by icon fill, color, and label weight'
      ]
    },
    {
      id: 'responsive-data-tables-patterns',
      title: 'Responsive Data Tables (Scroll Shadows, Priority Columns & Card Stack)',
      subdomain: 'Adaptive Patterns',
      difficulty: 'Intermediate',
      summary: 'Adapt wide multi-column tables gracefully on phones using edge scroll-fade indicators for comparison tables or stacked key-value cards for action-heavy entity lists.',
      standards: ['Responsive Web Design'],
      tags: ['responsive-tables', 'scroll-shadows', 'mobile-tables', 'cards'],
      reference: 'https://adrianroselli.com/2020/11/under-engineered-responsive-tables.html',
      lang: 'css',
      code: `.table-scroll-hint {
  overflow-x: auto;
  background:
    linear-gradient(to right, #090d16 25%, transparent) left / 32px 100% no-repeat local,
    linear-gradient(to left, #090d16 25%, transparent) right / 32px 100% no-repeat local,
    radial-gradient(farthest-side at 0 50%, rgb(0 0 0 / 55%), transparent) left / 14px 100% no-repeat scroll,
    radial-gradient(farthest-side at 100% 50%, rgb(0 0 0 / 55%), transparent) right / 14px 100% no-repeat scroll;
}`,
      pitfalls: [
        'Hiding 6 columns silently on mobile with `hidden md:table-cell` strips critical data with zero way for mobile users to inspect it',
        'Converting `<table>` display to `block` without preserving ARIA table roles strips table navigation in Safari/VoiceOver'
      ],
      checklist: [
        'Horizontal scroll tables expose clear visual scroll shadows and keyboard focusability',
        'Never silently drops essential data on mobile viewports'
      ]
    },
    {
      id: 'interaction-media-queries-hover-pointer',
      title: 'Adapting UI to Input Precision (`hover` & `pointer` Media Queries)',
      subdomain: 'Touch Ergonomics',
      difficulty: 'Foundational',
      summary: 'Detect true hover capability (`@media (hover: hover)`) and coarse touch pointers (`@media (pointer: coarse)`) instead of fragile user-agent sniffing or screen-width guesses.',
      standards: ['CSS Media Queries Level 4'],
      tags: ['hover-media', 'pointer-coarse', 'touch', 'hybrid-devices'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer',
      lang: 'css',
      code: `@media (pointer: coarse) {
  .control-btn { min-height: 44px; min-width: 44px; padding-inline: 1rem; }
  .hover-reveal-actions { opacity: 1; }
}
@media (hover: hover) and (pointer: fine) {
  .card:hover { border-color: var(--accent); }
}`,
      pitfalls: [
        'Assuming `< 768px` means touch and `>= 1024px` means mouse fails completely on 13-inch iPads and touch-screen Windows laptops',
        'Hiding action buttons until `:hover` without a `@media (hover: none)` override makes them invisible on phones and tablets'
      ],
      checklist: [
        'Touch target padding expands automatically under `@media (pointer: coarse)`',
        'Hover-only affordances always appear visibly under `@media (hover: none)`'
      ]
    },
    {
      id: 'overscroll-behavior-containment',
      title: 'Scroll Chaining Prevention (`overscroll-behavior: contain`)',
      subdomain: 'Mobile Viewports',
      difficulty: 'Foundational',
      summary: 'Apply `overscroll-behavior: contain` to scrollable modals, drawers, chat panes, and dropdowns so reaching the end of an inner list never scrolls the underlying page.',
      standards: ['CSS Overscroll Behavior Module Level 1'],
      tags: ['overscroll-behavior', 'scroll-chaining', 'modals', 'mobile'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior',
      lang: 'css',
      code: `.modal-body, .drawer-body, .dropdown-list {
  overflow-y: auto;
  overscroll-behavior: contain;
}`,
      pitfalls: [
        'Omitting `overscroll-behavior: contain` causes trackpad and mobile thumb scrolls inside a modal to unexpectedly scroll the hidden background document',
        'Applying `overscroll-behavior-y: none` globally on `<html>` breaks users’ expected native pull-to-refresh on standard content pages'
      ],
      checklist: [
        'Every independent scroll pane inside modals, sidebars, and popovers sets `overscroll-behavior: contain`',
        'Native pull-to-refresh stays intact on standard top-level documents'
      ]
    },
    {
      id: 'touch-action-gesture-control',
      title: 'Explicit `touch-action` for Tap Responsiveness & Custom Gestures',
      subdomain: 'Touch Ergonomics',
      difficulty: 'Foundational',
      summary: 'Use `touch-action: manipulation` on buttons to eliminate legacy double-tap-zoom lag and `touch-action: pan-y` on horizontal sliders/carousels so vertical page scroll stays native.',
      standards: ['Pointer Events Level 3'],
      tags: ['touch-action', 'manipulation', 'pan-y', 'mobile-performance'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action',
      lang: 'css',
      code: `button, a, [role="button"] { touch-action: manipulation; }
.horizontal-slider { touch-action: pan-y; }
.drawing-canvas { touch-action: none; }`,
      pitfalls: [
        'Setting `touch-action: none` on a full-width card carousel traps mobile users unable to scroll vertically past the carousel!',
        'Trying to prevent touch scroll inside JS listeners without `touch-action` triggers console warnings and main-thread scroll delay'
      ],
      checklist: [
        'Buttons use `touch-action: manipulation` for snappy taps',
        'Horizontal interactive widgets preserve vertical page scrolling via `touch-action: pan-y`'
      ]
    },
    {
      id: 'virtual-keyboard-mobile-layout',
      title: 'Mobile Virtual Keyboard & `visualViewport` Form Adaptation',
      subdomain: 'Mobile Viewports',
      difficulty: 'Advanced',
      summary: 'Keep active form inputs, chat composers, and sticky bottom submit bars visible above soft mobile keyboards via `window.visualViewport` and `interactive-widget=resizes-content`.',
      standards: ['Visual Viewport API', 'VirtualKeyboard API'],
      tags: ['virtual-keyboard', 'visual-viewport', 'mobile-forms', 'chat-ui'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Visual_Viewport_API',
      lang: 'ts',
      code: `export function observeKeyboardInset(onChange: (px: number) => void) {
  const vv = window.visualViewport;
  if (!vv) return () => {};
  const update = () => onChange(Math.max(0, window.innerHeight - vv.height - vv.offsetTop));
  vv.addEventListener('resize', update);
  return () => vv.removeEventListener('resize', update);
}`,
      pitfalls: [
        'Using `position: fixed; bottom: 0;` for a mobile modal footer lets the iOS software keyboard cover the Submit button completely',
        'Listening only to `window.resize` misses iOS Safari keyboard open/close events that only fire on `window.visualViewport`'
      ],
      checklist: [
        'Focused form fields remain scrolled comfortably above the software keyboard',
        'Cleans up `visualViewport` event listeners on unmount'
      ]
    },
    {
      id: 'responsive-navbar-zero-wrap',
      title: 'Single-Line Responsive Navigation Bar (Zero Wrap / Clean Mobile Bar)',
      subdomain: 'Adaptive Patterns',
      difficulty: 'Foundational',
      summary: 'Keep desktop navigation labels strictly single-line (`whitespace-nowrap shrink-0`) with tuned gap scaling and transition cleanly to a dedicated compact mobile bar or accessible drawer.',
      standards: ['Responsive Navigation UX'],
      tags: ['navbar', 'responsive-nav', 'single-line', 'mobile-menu'],
      reference: 'https://web.dev/learn/design/navigation',
      lang: 'css',
      code: `.nav-links { display: flex; align-items: center; gap: 0.25rem; }
.nav-link { white-space: nowrap; flex-shrink: 0; padding: 0.375rem 0.75rem; }`,
      pitfalls: [
        'Letting 2-word navbar items like `"Skills Catalog"` wrap onto 2 stacked lines at 1024px breaks header height alignment',
        'Allowing right-side search + GitHub buttons to collide with center navigation at `768px–1024px` tablet widths'
      ],
      checklist: [
        'Zero nav items wrap to two lines across 768px, 1024px, 1280px, and 1440px',
        'Mobile nav bar remains cleanly scrollable or opens an accessible drawer with zero horizontal page overflow'
      ]
    },
    {
      id: 'intrinsic-sidebar-switcher-layout',
      title: 'Every-Layout Intrinsic Sidebar & Holy-Albatross Switcher',
      subdomain: 'Intrinsic Layouts',
      difficulty: 'Intermediate',
      summary: 'Compose self-wrapping flexbox sidebars (`flex-basis` + `min-inline-size`) that automatically switch from horizontal split to vertical stack when content drops below its readable threshold.',
      standards: ['Intrinsic Web Design', 'CSS Flexbox'],
      tags: ['with-sidebar', 'flexbox', 'intrinsic-design', 'breakpoint-free'],
      reference: 'https://every-layout.dev/layouts/sidebar/',
      lang: 'css',
      code: `.with-sidebar { display: flex; flex-wrap: wrap; gap: 1.5rem; }
.with-sidebar > .sidebar { flex-basis: 16rem; flex-grow: 1; }
.with-sidebar > .main-pane { flex-basis: 0; flex-grow: 999; min-inline-size: 62%; }`,
      pitfalls: [
        'Setting `min-inline-size` > 50% when the sidebar is wider than 45% causes premature stacking on medium viewports',
        'Omitting `min-width: 0` on nested flex items prevents long `<pre>` blocks from respecting flex wrapping'
      ],
      checklist: [
        'Stacks gracefully whenever the main pane would dip below 60% width',
        'Adapts automatically inside resizable panels without viewport media queries'
      ]
    },
    {
      id: 'responsive-svg-viewbox-scaling',
      title: 'Crisp Responsive SVG Diagrams (`viewBox` + `preserveAspectRatio`)',
      subdomain: 'Responsive Media',
      difficulty: 'Foundational',
      summary: 'Always define explicit `viewBox`, avoid fixed pixel widths on fluid diagrams, and use `vector-effect="non-scaling-stroke"` when preserving crisp 1px hairlines across scales.',
      standards: ['SVG 2 Specification'],
      tags: ['svg', 'viewbox', 'responsive-svg', 'diagrams'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/viewBox',
      lang: 'html',
      code: `<svg viewBox="0 0 600 240" class="w-full h-auto max-w-2xl" role="img" aria-label="Architecture flow diagram">
  <path d="M20 120 H580" stroke="#38bdf8" stroke-width="1.5" vector-effect="non-scaling-stroke" />
</svg>`,
      pitfalls: [
        'Setting `width="600" height="240"` without `viewBox` crops the right half of the SVG on mobile screens',
        'Scaling an architecture diagram containing 10px text down by 50% on mobile makes labels completely unreadable—simplify or stack diagram vertically on phones'
      ],
      checklist: [
        'Every fluid SVG defines `viewBox` and `max-width: 100%; height: auto;`',
        'Diagram text remains legible on 390px viewports'
      ]
    },
    {
      id: 'adaptive-modal-fullscreen-mobile',
      title: 'Adaptive Modal (Centered Dialog on Desktop → Full-Height Sheet on Mobile)',
      subdomain: 'Adaptive Patterns',
      difficulty: 'Intermediate',
      summary: 'Maximize precious mobile screen space by rendering inspector modals as bottom/full-height sheets on `<640px` screens while keeping centered framed dialogs on desktop.',
      standards: ['Material Design 3 Dialogs', 'Apple HIG'],
      tags: ['responsive-modal', 'mobile-sheet', 'adaptive', 'dialogs'],
      reference: 'https://m3.material.io/components/dialogs/guidelines',
      lang: 'css',
      code: `.adaptive-dialog {
  width: 100%; height: 100dvh; border-radius: 0;
}
@media (min-width: 40rem) {
  .adaptive-dialog { max-width: 52rem; height: auto; max-height: 90dvh; border-radius: 1rem; }
}`,
      pitfalls: [
        'Leaving thick `p-8` backdrop margins around a narrow modal on a 375px phone squeezes form inputs into cramped 260px boxes',
        'Forgetting sticky top Close bar on full-screen mobile modals leaves users scrolling to find the exit'
      ],
      checklist: [
        'Header with Close button stays pinned at top while body scrolls cleanly inside',
        'Uses `100dvh` so mobile URL bar does not hide footer actions'
      ]
    },
    {
      id: 'aspect-ratio-cls-prevention',
      title: 'Zero-CLS Embedded Video, Map & Card Containers (`aspect-ratio`)',
      subdomain: 'Responsive Media',
      difficulty: 'Foundational',
      summary: 'Reserve exact bounding boxes for iframes, thumbnails, and video embeds via CSS `aspect-ratio: 16 / 9` before media payloads resolve.',
      standards: ['CSS Box Sizing Level 4', 'Core Web Vitals CLS'],
      tags: ['aspect-ratio', 'cls', 'iframes', 'video-embed'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio',
      lang: 'css',
      code: `.video-frame {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 0.75rem;
  overflow: hidden;
  background: #0f172a;
}
.video-frame > iframe { width: 100%; height: 100%; border: 0; }`,
      pitfalls: [
        'Combining `aspect-ratio` with BOTH fixed `width` AND fixed `height` disables `aspect-ratio` automatically',
        'Allowing dynamic text overlays inside an `aspect-ratio` box to overflow on narrow mobile screens without `min-height` or responsive padding'
      ],
      checklist: [
        'Zero layout shift occurs while embedded media or images load',
        'Uses modern CSS `aspect-ratio` instead of legacy `padding-bottom: 56.25%` hacks'
      ]
    },
    {
      id: 'prefers-reduced-data-adaptive-assets',
      title: 'Data-Saver & Low-Bandwidth Adaptive Media (`saveData`)',
      subdomain: 'Adaptive Patterns',
      difficulty: 'Intermediate',
      summary: 'Respect metered mobile connections by checking `navigator.connection?.saveData` to disable autoplay background video, skip speculative prefetches, and load lighter thumbnails.',
      standards: ['Network Information API', 'Adaptive Loading'],
      tags: ['save-data', 'adaptive-loading', 'bandwidth', 'performance'],
      reference: 'https://web.dev/articles/adaptive-serving-based-on-network-quality',
      lang: 'ts',
      code: `export function shouldSaveData(): boolean {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return Boolean(conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g');
}`,
      pitfalls: [
        'Auto-downloading 12MB looping MP4 hero backgrounds on slow 3G/data-saver mobile connections',
        'Assuming `navigator.connection` exists in all browsers without optional chaining (undefined in Safari/Firefox)'
      ],
      checklist: [
        'Uses optional chaining cleanly so Safari/Firefox never throw',
        'Swaps heavy hero videos for crisp static WebP poster when `saveData` is enabled'
      ]
    },
    {
      id: 'pwa-standalone-display-adaptation',
      title: 'PWA Standalone Display Mode Adaptation (`display-mode: standalone`)',
      subdomain: 'Mobile Viewports',
      difficulty: 'Intermediate',
      summary: 'Detect installed PWA mode via `@media (display-mode: standalone)` to hide redundant browser install banners and render explicit in-app Back navigation where browser chrome is absent.',
      standards: ['Web App Manifest', 'CSS Media Queries Level 5'],
      tags: ['pwa', 'standalone', 'display-mode', 'app-shell'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/display-mode',
      lang: 'css',
      code: `@media (display-mode: standalone) {
  .install-app-banner { display: none; }
  .app-header { padding-top: max(0.5rem, env(safe-area-inset-top)); }
}`,
      pitfalls: [
        'Showing an "Install App" prompt inside the already-installed standalone PWA',
        'Relying exclusively on the browser’s Back button on deep sub-pages when running in standalone mode'
      ],
      checklist: [
        'Hides install prompts in standalone mode and honors top/bottom safe-area insets',
        'Provides explicit in-app navigation back from detail screens'
      ]
    },
    {
      id: 'foldable-dual-screen-viewport-segments',
      title: 'Foldable & Dual-Screen Hinge Awareness (`horizontal-viewport-segments`)',
      subdomain: 'Adaptive Patterns',
      difficulty: 'Advanced',
      summary: 'Keep modals and primary text off the physical fold hinge on dual-screen devices by spanning master-detail panes cleanly across `env(viewport-segment-width 0 0)`.',
      standards: ['CSS Viewport Segments Media Features'],
      tags: ['foldable', 'dual-screen', 'viewport-segments', 'adaptive'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/horizontal-viewport-segments',
      lang: 'css',
      code: `@media (horizontal-viewport-segments: 2) {
  .workspace-split {
    display: grid;
    grid-template-columns: env(viewport-segment-width 0 0) 1fr;
    column-gap: calc(env(viewport-segment-left 1 0) - env(viewport-segment-right 0 0));
  }
}`,
      pitfalls: [
        'Centering a narrow dialog directly across the hinge splits buttons and text down the middle on foldable devices',
        'Using viewport-segment variables without standard responsive fallback rules'
      ],
      checklist: [
        'Progressively enhances standard 2-column CSS Grid layouts for dual-screen foldables',
        'Never splits a single focal control across the center fold gap'
      ]
    },
    {
      id: 'ultrawide-monitor-containment',
      title: 'Ultrawide Monitor Restraint (`max-width` Rails & Centered Canvas)',
      subdomain: 'Responsive Architecture',
      difficulty: 'Foundational',
      summary: 'Prevent content from stretching awkwardly across 2560px–3840px ultrawide displays by capping content rails (`max-w-7xl` / `80rem`) and prose measure (`65ch`) while letting full-bleed backgrounds breathe.',
      standards: ['Responsive Layout Systems'],
      tags: ['ultrawide', 'max-width', 'container', 'desktop'],
      reference: 'https://web.dev/learn/design/macro-layouts',
      lang: 'css',
      code: `.page-shell { width: min(100% - 2rem, 80rem); margin-inline: auto; }
.full-bleed-band { width: 100%; border-block: 1px solid var(--border-subtle); }`,
      pitfalls: [
        'Putting navbar logo at `left: 16px` and search button at `right: 16px` on a 3440px ultrawide monitor forces a 3,000px eye scan across empty space',
        'Stretching a 2-column form across 2,400px turns text inputs into absurd 1,100px ribbons'
      ],
      checklist: [
        'Header, main sections, and footer share one centered `max-width` container rail',
        'Forms and prose stay comfortably constrained regardless of monitor width'
      ]
    },
    {
      id: 'fluid-breakpoint-text-truncation',
      title: 'Graceful Multi-Line Clamping & Flex `min-w-0` Overflow Guard',
      subdomain: 'Responsive Architecture',
      difficulty: 'Foundational',
      summary: 'Pair `min-width: 0` on flex/grid children with `line-clamp` and `overflow-wrap: anywhere` so long technical identifiers, URLs, and German/Finnish compound words never break mobile widths.',
      standards: ['CSS Overflow Module Level 4', 'Defensive CSS'],
      tags: ['min-w-0', 'line-clamp', 'overflow-wrap', 'truncation'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap',
      lang: 'css',
      code: `.flex-text-slot { min-width: 0; flex: 1; }
.url-token { overflow-wrap: anywhere; }
.clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }`,
      pitfalls: [
        'Forgetting `min-w-0` on a flex child prevents `text-overflow: ellipsis` from truncating and forces horizontal page scroll',
        'Truncating critical error messages or warning copy with `line-clamp-1` hides the actual fix'
      ],
      checklist: [
        'Every truncated flex/grid child includes `min-w-0`',
        'Error messages and headings wrap naturally instead of clipping critical meaning'
      ]
    },
    {
      id: 'responsive-grid-orphan-prevention',
      title: 'Balanced Grid Column Counts Across Breakpoints (1 → 2 → 3 → 4)',
      subdomain: 'Responsive Architecture',
      difficulty: 'Foundational',
      summary: 'Align grid column counts cleanly to item sets and viewport widths (`1 col` phone, `2 col` tablet, `3 col` laptop, `4 col` wide desktop) so cards maintain ideal 260–340px reading width.',
      standards: ['Responsive Grid Systems'],
      tags: ['grid-columns', 'cards', 'breakpoints', 'balance'],
      reference: 'https://web.dev/learn/design/grid',
      lang: 'css',
      code: `.skill-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}
@media (min-width: 640px) { .skill-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1024px) { .skill-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1280px) { .skill-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }`,
      pitfalls: [
        'Jumping straight from 1 column on mobile to 4 columns at 768px crushes every card into an unreadable 165px sliver',
        'Forgetting `minmax(0, 1fr)` allows a single wide `<code>` pill inside one card to widen its entire column unevenly'
      ],
      checklist: [
        'Card width stays comfortably between 240px and 380px across all standard breakpoints',
        'No awkward horizontal overflow at 390px, 768px, 1024px, or 1440px'
      ]
    },
    {
      id: 'responsive-code-playground-stacking',
      title: 'Adaptive Split Studio (Side-by-Side Desktop → Tabbed/Stacked Mobile)',
      subdomain: 'Adaptive Patterns',
      difficulty: 'Intermediate',
      summary: 'Render code editors and live previews side-by-side at `>= 1024px` (`lg:grid-cols-2`) and stack vertically with explicit comfortable heights below `1024px` so mobile coding stays usable.',
      standards: ['Developer Tool Responsive UX'],
      tags: ['split-view', 'playground', 'responsive-ide', 'stacking'],
      reference: 'https://web.dev/learn/design/macro-layouts',
      lang: 'css',
      code: `.studio-panes { display: grid; grid-template-columns: 1fr; gap: 1.25rem; }
@media (min-width: 1024px) {
  .studio-panes { grid-template-columns: repeat(2, minmax(0, 1fr)); height: 680px; }
}`,
      pitfalls: [
        'Keeping `grid-cols-2` at 768px tablet portrait squishes JSON editors into unusable 340px columns',
        'Applying `height: 680px; overflow: hidden;` on stacked mobile views clips the second pane completely'
      ],
      checklist: [
        'Stacks cleanly to 1 column below 1024px with generous independent heights',
        'Both editor and preview panes remain smoothly scrollable on touch screens'
      ]
    },
    {
      id: 'i18n-text-expansion-resilience',
      title: 'Localization Text Expansion Buffer (+35% Button/Nav Resilience)',
      subdomain: 'Internationalization & RTL',
      difficulty: 'Intermediate',
      summary: 'Design buttons, tabs, and KPI labels to absorb 30–40% longer translated strings (e.g., German, Finnish, French) without overflowing fixed widths or colliding with adjacent icons.',
      standards: ['W3C Internationalization (i18n)'],
      tags: ['i18n', 'localization', 'text-expansion', 'resilience'],
      reference: 'https://www.w3.org/International/articles/article-text-size',
      lang: 'css',
      code: `.i18n-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.5rem;
  padding: 0.5rem 1rem;
  width: fit-content; /* Never hardcode tight fixed pixel widths on text buttons */
  max-width: 100%;
}`,
      pitfalls: [
        'Hardcoding `width: 96px` on an English `"Save"` button breaks immediately when translated to German `"Speichern"` or French `"Enregistrer"`',
        'Concatenating localized sentences in JS (`"Showing " + n + " items"`) breaks word-order grammar in other languages—use `Intl` / ICU message templates'
      ],
      checklist: [
        'Buttons size intrinsically via padding + `fit-content` rather than fixed pixel widths',
        'Numbers, currencies, and dates format via `Intl.NumberFormat` and `Intl.DateTimeFormat`'
      ]
    },
    {
      id: 'responsive-horizontal-scroll-affordance',
      title: 'Mobile Horizontal Filter Rail Without Page Overflow',
      subdomain: 'Mobile Viewports',
      difficulty: 'Foundational',
      summary: 'Contain wide category filter strips inside a clean `overflow-x: auto` inner rail with `max-w-full` and edge peek so chips scroll smoothly by thumb while `document.documentElement.scrollWidth` stays strictly `<= innerWidth`.',
      standards: ['Mobile Responsive QA'],
      tags: ['horizontal-scroll', 'filter-rail', 'overflow-x', 'mobile'],
      reference: 'https://ishadeed.com/article/defensive-css/',
      lang: 'css',
      code: `.filter-rail {
  display: flex;
  gap: 0.5rem;
  max-width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.filter-rail::-webkit-scrollbar { display: none; }`,
      pitfalls: [
        'Placing a flex row of 10 chips inside a grid item without `min-w-0` stretches the whole page wider than 390px',
        'Cutting off the last visible chip cleanly right on its border hides the fact that the bar is scrollable'
      ],
      checklist: [
        'Inner rail scrolls horizontally while page root maintains zero horizontal overflow (`scrollWidth <= innerWidth`)',
        'Buttons inside the rail set `shrink-0 whitespace-nowrap`'
      ]
    },
    {
      id: 'responsive-typography-orientation-guard',
      title: 'Preventing iOS Safari Text-Size Inflation (`-webkit-text-size-adjust`)',
      subdomain: 'Mobile Viewports',
      difficulty: 'Foundational',
      summary: 'Set `text-size-adjust: 100%` on `html` so rotating an iPhone into landscape orientation doesn’t randomly inflate body paragraphs relative to headings—while keeping manual pinch zoom intact.',
      standards: ['CSS Mobile Text Size Adjustment Module'],
      tags: ['text-size-adjust', 'ios-safari', 'landscape', 'typography'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/text-size-adjust',
      lang: 'css',
      code: `html {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}`,
      pitfalls: [
        'Using `text-size-adjust: none` instead of `100%` historically broke desktop Safari zoom',
        'Ignoring landscape mobile viewport testing hides inflated font collisions in headers and modals'
      ],
      checklist: [
        'Uses `100%` (never `none`) so accessibility zoom stays fully enabled',
        'Verified cleanly in both portrait (`390x844`) and landscape (`844x390`) phone viewports'
      ]
    },
    {
      id: 'adaptive-charts-mobile-simplification',
      title: 'Responsive Chart Simplification on Small Viewports',
      subdomain: 'Adaptive Patterns',
      difficulty: 'Intermediate',
      summary: 'Reduce X-axis tick density, move side legends above/below the plot, and format large numbers compactly (`12.4k` via `Intl.NumberFormat` compact notation) on narrow screens.',
      standards: ['Data Visualization Responsive UX'],
      tags: ['responsive-charts', 'compact-numbers', 'mobile-data', 'intl'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat',
      lang: 'ts',
      code: `export const formatCompact = (n: number) =>
  new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
// 14250 -> "14.3K" (keeps Y-axis labels crisp on 390px screens)`,
      pitfalls: [
        'Drawing 30 overlapping tilted date labels along a 320px chart X-axis turns the axis into an unreadable smudge',
        'Placing a 180px right-hand legend beside a 360px chart crushes the actual chart plot to 140px'
      ],
      checklist: [
        'Moves legends horizontally above or below charts on mobile widths',
        'Uses compact number formatting and reduced tick count on narrow viewports'
      ]
    },
    {
      id: 'css-viewport-breakpoint-consistency',
      title: 'Single Source-of-Truth Responsive Breakpoint Tokens',
      subdomain: 'Responsive Architecture',
      difficulty: 'Foundational',
      summary: 'Standardize media query widths across CSS and JS (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`) and use `window.matchMedia` instead of polling `window.innerWidth` on resize.',
      standards: ['CSSOM View matchMedia'],
      tags: ['matchmedia', 'breakpoints', 'tokens', 'react-hooks'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia',
      lang: 'ts',
      code: `export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}`,
      pitfalls: [
        'Running `window.addEventListener("resize", () => setWidth(window.innerWidth))` triggers hundreds of wasted React re-renders during window drag',
        'Using mismatched `767px` vs `768px` boundaries causes a 1px "dead zone" where neither desktop nor mobile nav renders'
      ],
      checklist: [
        'Uses `matchMedia` listeners so React re-renders ONLY when a breakpoint actually crosses',
        'Prefer pure CSS responsive layout over JS conditionals whenever possible to prevent SSR hydration mismatch'
      ]
    },
    {
      id: 'responsive-sticky-sidebar-offset',
      title: 'Responsive Sticky Sidebar & TOC Height Containment',
      subdomain: 'Adaptive Patterns',
      difficulty: 'Foundational',
      summary: 'Give sticky desktop documentation sidebars `max-height: calc(100dvh - 6rem); overflow-y: auto;` so tall nav trees stay scrollable without pushing past the footer, and switch to horizontal pills on mobile.',
      standards: ['CSS Position Sticky'],
      tags: ['sticky-sidebar', 'docs-layout', 'overflow', 'responsive'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/position',
      lang: 'css',
      code: `@media (min-width: 1024px) {
  .docs-sidebar {
    position: sticky;
    top: 5.5rem;
    max-height: calc(100dvh - 6.5rem);
    overflow-y: auto;
    overscroll-behavior: contain;
  }
}`,
      pitfalls: [
        'Making a 900px-tall sidebar `position: sticky` on a 720px-tall laptop hides the bottom 6 sidebar links permanently until the user scrolls all the way to the footer',
        'Keeping a fixed 240px left sidebar visible on 390px phones eats 62% of the screen'
      ],
      checklist: [
        'Sticky sidebar caps height to `calc(100dvh - headerOffset)` with independent scroll',
        'Transforms into a clean compact horizontal bar or drawer on `< 1024px` viewports'
      ]
    },
    {
      id: 'responsive-dialog-viewport-padding',
      title: 'Safe Scrollable Modal Sizing Across Short Laptop Viewports',
      subdomain: 'Mobile Viewports',
      difficulty: 'Foundational',
      summary: 'Constrain centered modals with `max-h-[90dvh] flex flex-col overflow-hidden` and an inner `flex-1 min-h-0 overflow-y-auto` body so short 720px laptops never clip headers or footers.',
      standards: ['CSS Flexbox', 'Responsive Overlays'],
      tags: ['modal-height', 'min-h-0', 'short-viewport', 'responsive'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/min-height',
      lang: 'html',
      code: `<div class="max-h-[90dvh] w-full max-w-4xl flex flex-col overflow-hidden rounded-2xl">
  <header class="shrink-0 p-5 border-b border-slate-800">...</header>
  <div class="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5">...</div>
  <footer class="shrink-0 p-4 border-t border-slate-800">...</footer>
</div>`,
      pitfalls: [
        'Setting a fixed `height: 750px` on a modal chops off the bottom Close button on 13-inch MacBook Air screens (`1280×720` viewport)',
        'Omitting `min-h-0` on flex scroll children can prevent inner vertical scrolling in Safari/Firefox'
      ],
      checklist: [
        'Modal header and footer stay pinned (`shrink-0`) while middle content scrolls smoothly',
        'Verified cleanly on short (`1280×680`) and phone (`390×844`) viewports'
      ]
    },
    {
      id: 'mobile-input-16px-zoom-prevention',
      title: '16px Minimum Mobile Input Font Size (Avoiding iOS Auto-Zoom)',
      subdomain: 'Touch Ergonomics',
      difficulty: 'Foundational',
      summary: 'Set form `<input>`, `<select>`, and `<textarea>` font sizes to at least `16px` (`1rem`) on mobile viewports so iOS Safari never jolts the viewport with unwanted automatic zoom on focus.',
      standards: ['iOS Safari Mobile Web Behavior'],
      tags: ['ios-zoom', 'input-font-size', 'mobile-forms', '16px'],
      reference: 'https://web.dev/articles/mobile-forms-best-practices',
      lang: 'css',
      code: `@media (max-width: 767px) {
  input, select, textarea { font-size: 1rem; } /* >= 16px prevents jarring iOS focus auto-zoom */
}`,
      pitfalls: [
        'Using `text-xs` (`12px`) or `text-sm` (`14px`) on mobile search boxes causes iOS Safari to zoom in aggressively every time the user taps search, requiring manual pinch-out afterward',
        'Attempting to fix iOS zoom via `user-scalable=no` violates WCAG accessibility—use `16px` font size instead!'
      ],
      checklist: [
        'All mobile form inputs render at `>= 16px` (`text-base md:text-sm`)',
        'Never disables user viewport scaling'
      ]
    },
    {
      id: 'responsive-hero-above-the-fold',
      title: 'Above-the-Fold Hero Discipline Across Mobile & Desktop',
      subdomain: 'Responsive Architecture',
      difficulty: 'Foundational',
      summary: 'Keep headline, value proposition, and primary CTA immediately visible above the fold on both `1440×900` desktop and `390×844` mobile without bloated vertical spacers.',
      standards: ['First Impression UX', 'Core Web Vitals LCP'],
      tags: ['above-the-fold', 'hero', 'lcp', 'responsive'],
      reference: 'https://web.dev/articles/lcp',
      lang: 'css',
      code: `.hero-section {
  padding-block: clamp(2rem, 5vw, 4rem) clamp(1.5rem, 3vw, 2.5rem);
}
.hero-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem; }`,
      pitfalls: [
        'Adding `pt-32` top padding plus a giant decorative illustration pushes the primary CTA completely below the fold on laptops and phones',
        'Forcing 3 full-width side-by-side buttons on 390px screens causes awkward squeezed multi-line button labels'
      ],
      checklist: [
        'Headline, concise lead copy, and primary CTA sit cleanly inside the initial viewport on 1440×900 and 390×844',
        'CTA row wraps gracefully on narrow phones with balanced touch height'
      ]
    }
  ]
};
