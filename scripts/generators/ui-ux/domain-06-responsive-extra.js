// Supplemental Domain 06: Responsive & Adaptive Design Engineering (16 additional authentic skills)
module.exports = [
  {
    id: 'css-min-max-fluid-containers',
    title: 'Single-Line Fluid Containers with CSS `min()` and `max()`',
    subdomain: 'Fluid Scales',
    difficulty: 'Foundational',
    summary: 'Replace verbose `width` + `max-width` + horizontal padding wrappers with a single `width: min(100% - 2rem, 72rem); margin-inline: auto;` declaration that guarantees safe gutters on narrow screens.',
    standards: ['CSS Values and Units Module Level 4'],
    tags: ['min-function', 'container', 'fluid-layout', 'gutters'],
    reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/min',
    lang: 'css',
    code: `.page-shell {
  width: min(100% - 2rem, 75rem);
  margin-inline: auto;
}`,
    pitfalls: [
      'Forgetting spaces around the `-` operator inside `min(100% - 2rem, 75rem)` causes the entire declaration to be silently rejected by CSS parsers',
      'Nesting multiple containers that each subtract `2rem` shrinks mobile content width excessively'
    ],
    checklist: [
      'Spaces flank arithmetic operators inside `min()` and `max()`',
      'Maintains symmetric inline gutters at 320px without horizontal overflow'
    ]
  },
  {
    id: 'css-orientation-media-adaptation',
    title: 'Landscape & Portrait Media Query Adaptation (`orientation`)',
    subdomain: 'Responsive Architecture',
    difficulty: 'Intermediate',
    summary: 'Adapt short-height landscape mobile viewports (e.g., phones rotated sideways or split-screen tablets) using `@media (orientation: landscape) and (max-height: 500px)` so modals and headers never consume the entire screen.',
    standards: ['CSS Media Queries Level 4'],
    tags: ['orientation', 'landscape', 'short-viewport', 'mobile'],
    reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/orientation',
    lang: 'css',
    code: `@media (orientation: landscape) and (max-height: 500px) {
  .site-header { position: static; padding-block: 0.5rem; }
  .hero-section { min-height: auto; padding-block: 1.5rem; }
}`,
    pitfalls: [
      'Using `(orientation: landscape)` alone matches desktop monitors as well as rotated phones; always combine with a `max-height` or `pointer: coarse` constraint',
      'Keeping tall fixed sticky headers in phone landscape leaves less than 200px for actual scrollable content'
    ],
    checklist: [
      'Combines `orientation: landscape` with `max-height` when targeting rotated handsets',
      'Verifies fixed headers and dialogs remain usable at 844x390 landscape dimensions'
    ]
  },
  {
    id: 'css-multi-column-editorial-flow',
    title: 'Intrinsic Multi-Column Editorial Text Flow (`columns`)',
    subdomain: 'Fluid Layouts',
    difficulty: 'Intermediate',
    summary: 'Use CSS Multi-column Layout (`columns: 28ch 3; column-gap: 2.5rem`) with `break-inside: avoid` for glossary lists, link directories, and print-inspired layouts that naturally collapse to 1 column on narrow screens.',
    standards: ['CSS Multi-column Layout Module Level 1'],
    tags: ['multi-column', 'columns', 'break-inside', 'editorial'],
    reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_multicol_layout',
    lang: 'css',
    code: `.directory-index {
  columns: 18rem 3;
  column-gap: 2rem;
}
.directory-group {
  break-inside: avoid;
  margin-bottom: 1.5rem;
}`,
    pitfalls: [
      'Applying multi-column layout to very tall scrolling articles forces users to scroll down and back up repeatedly to read the next column',
      'Omitting `break-inside: avoid` splits cards or headings awkwardly across column boundaries'
    ],
    checklist: [
      'Restricts multi-column flow to compact scannable directories or sections fitting within one viewport height',
      'Applies `break-inside: avoid` on grouped items and `break-after: avoid` on headings'
    ]
  },
  {
    id: 'css-dynamic-range-hdr-safety',
    title: 'High Dynamic Range & Wide-Gamut Display Adaptation',
    subdomain: 'Display Adaptation',
    difficulty: 'Advanced',
    summary: 'Progressively enhance vivid Display-P3 colors and HDR media via `@media (color-gamut: p3)` and `@media (dynamic-range: high)` while keeping sRGB fallback palettes balanced and WCAG-compliant.',
    standards: ['CSS Media Queries Level 5', 'CSS Color Module Level 4'],
    tags: ['color-gamut', 'p3', 'hdr', 'wide-gamut'],
    reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/color-gamut',
    lang: 'css',
    code: `:root { --brand-accent: #0284c7; }
@media (color-gamut: p3) {
  :root { --brand-accent: color(display-p3 0.05 0.56 0.88); }
}`,
    pitfalls: [
      'Using ultra-saturated P3 colors directly on body text can cause chromatic aberration and eye strain on OLED displays',
      'Forgetting to check contrast ratio on both the sRGB fallback and the P3 upgraded color'
    ],
    checklist: [
      'Provides a verified sRGB default before `@media (color-gamut: p3)` overrides',
      'Limits P3 vibrancy to brand accents, illustrations, and highlights rather than dense prose'
    ]
  },
  {
    id: 'css-scrollbar-gutter-stability',
    title: 'Zero Layout Shift Across Scrollbar Appearance (`scrollbar-gutter`)',
    subdomain: 'Layout Stability',
    difficulty: 'Foundational',
    summary: 'Reserve consistent scrollbar space on classic desktop scrollbars with `scrollbar-gutter: stable` so switching between short and long routes or opening a body-locked modal never causes a horizontal layout jolt.',
    standards: ['CSS Overflow Module Level 3'],
    tags: ['scrollbar-gutter', 'cls', 'layout-shift', 'overflow'],
    reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-gutter',
    lang: 'css',
    code: `html {
  scrollbar-gutter: stable;
}
.scrollable-pane {
  overflow-y: auto;
  scrollbar-gutter: stable both-edges;
}`,
    pitfalls: [
      'Using `overflow-y: scroll` permanently shows an empty disabled scrollbar track on Windows even when content does not scroll',
      'Applying `scrollbar-gutter: stable both-edges` to full-bleed sections adds unexpected empty side gutters on desktop'
    ],
    checklist: [
      'Applies `scrollbar-gutter: stable` on root scrolling containers to eliminate modal/route jolt',
      'Tested on Windows/Linux classic scrollbars as well as macOS overlay scrollbars'
    ]
  },
  {
    id: 'responsive-sticky-footer-flex-grid',
    title: 'Viewport-Fill Sticky Footer Without Absolute Positioning',
    subdomain: 'Fluid Layouts',
    difficulty: 'Foundational',
    summary: 'Anchor the site footer cleanly to the bottom of short pages and push it naturally below long content using a 3-row `min-height: 100dvh; display: grid; grid-template-rows: auto 1fr auto;` shell.',
    standards: ['CSS Grid Layout Module Level 1'],
    tags: ['sticky-footer', 'app-shell', 'grid-template-rows', 'dvh'],
    reference: 'https://web.dev/patterns/layout/pancake-stack',
    lang: 'css',
    code: `.app-shell {
  min-height: 100dvh;
  display: grid;
  grid-template-rows: auto 1fr auto;
}`,
    pitfalls: [
      'Using `position: fixed; bottom: 0` for a footer obscures page content on short screens and breaks keyboard scroll-into-view',
      'Using `height: 100vh` instead of `min-height: 100dvh` clips content or triggers nested scrollbars when content exceeds one screen'
    ],
    checklist: [
      'Footer sits flush at viewport bottom on sparse views (e.g., 404 or empty search)',
      'Footer flows naturally below content on long pages without overlapping text'
    ]
  },
  {
    id: 'responsive-mobile-bottom-sheet',
    title: 'Adaptive Mobile Bottom Sheet to Desktop Popover',
    subdomain: 'Adaptive Patterns',
    difficulty: 'Intermediate',
    summary: 'Render contextual filters and action menus as an anchored popover on pointer-fine desktop screens and automatically adapt them into a thumb-friendly bottom sheet on compact mobile viewports.',
    standards: ['Apple HIG Sheets', 'Material 3 Bottom Sheets'],
    tags: ['bottom-sheet', 'adaptive-ui', 'mobile-ux', 'popover'],
    reference: 'https://m3.material.io/components/bottom-sheets/overview',
    lang: 'css',
    code: `.adaptive-panel {
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  max-height: 82dvh;
  border-radius: 1rem 1rem 0 0;
  padding-bottom: calc(1rem + env(safe-area-inset-bottom));
}
@media (min-width: 48rem) {
  .adaptive-panel {
    position: absolute;
    inset: calc(100% + 0.5rem) auto auto 0;
    width: 20rem;
    max-height: 26rem;
    border-radius: 0.75rem;
    padding-bottom: 1rem;
  }
}`,
    pitfalls: [
      'Omitting `env(safe-area-inset-bottom)` places primary sheet action buttons directly under the iOS home indicator bar',
      'Allowing a bottom sheet to expand to 100dvh without a visible close button traps mobile users'
    ],
    checklist: [
      'Provides an explicit close button and Escape/backdrop dismissal in both mobile and desktop modes',
      'Caps mobile sheet height at `<= 85dvh` with internal `overflow-y: auto` scrolling'
    ]
  },
  {
    id: 'responsive-pricing-plan-comparison',
    title: 'Responsive Pricing & Feature Comparison Matrix',
    subdomain: 'Adaptive Patterns',
    difficulty: 'Intermediate',
    summary: 'Transform wide desktop multi-tier comparison tables into focused mobile tier tabs or stacked summary cards with sticky tier headers so users can compare plans without disorienting horizontal dragging.',
    standards: ['Baymard Responsive Tables Research'],
    tags: ['pricing-table', 'comparison-matrix', 'mobile-tabs', 'responsive'],
    reference: 'https://baymard.com/blog/mobile-comparison-tables',
    lang: 'tsx',
    code: `export function PricingTierTabs({ tiers, active, onSelect }: { tiers: string[]; active: string; onSelect: (t: string) => void }) {
  return (
    <div role="tablist" aria-label="Compare plans" className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-900 md:hidden">
      {tiers.map((tier) => (
        <button key={tier} role="tab" aria-selected={active === tier} onClick={() => onSelect(tier)}
          className="py-2 text-xs font-semibold rounded-md aria-selected:bg-sky-600 aria-selected:text-white">
          {tier}
        </button>
      ))}
    </div>
  );
}`,
    pitfalls: [
      'Rendering a 5-column comparison table verbatim on a 375px phone forces horizontal scrolling where the feature label scrolls out of view',
      'Hiding key plan limits on mobile causes users to abandon checkout due to missing information'
    ],
    checklist: [
      'Mobile users can inspect every plan tier and feature row without losing row labels',
      'Desktop matrix keeps tier header and CTA sticky while scrolling long feature lists'
    ]
  },
  {
    id: 'css-object-fit-object-position-crops',
    title: 'Focal-Point Safe Media Cropping (`object-fit` & `object-position`)',
    subdomain: 'Responsive Media',
    difficulty: 'Foundational',
    summary: 'Preserve natural image proportions across responsive aspect-ratio slots using `object-fit: cover` paired with explicit `object-position` focal coordinates so faces and subjects are never cropped off.',
    standards: ['CSS Images Module Level 3'],
    tags: ['object-fit', 'object-position', 'focal-point', 'responsive-images'],
    reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit',
    lang: 'css',
    code: `.portrait-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: 50% 20%; /* keeps heads/eyes framed on responsive crops */
}`,
    pitfalls: [
      'Setting explicit width and height on an `<img>` without `object-fit: cover` stretches and distorts photos',
      'Defaulting to `object-position: center` frequently slices off the tops of heads in human portraits'
    ],
    checklist: [
      'Zero stretched or squashed raster images across mobile and desktop viewports',
      'Portrait and editorial thumbnails define deliberate `object-position` focal points'
    ]
  },
  {
    id: 'css-image-set-resolution-switching',
    title: 'High-DPI CSS Background Switching with `image-set()`',
    subdomain: 'Responsive Media',
    difficulty: 'Intermediate',
    summary: 'Serve crisp retina backgrounds and modern AVIF/WebP formats inside CSS properties via standard `image-set()` so 1x displays never waste bandwidth downloading 2x assets.',
    standards: ['CSS Images Module Level 4'],
    tags: ['image-set', 'retina', 'avif', 'webp', 'responsive-media'],
    reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/image/image-set',
    lang: 'css',
    code: `.hero-backdrop {
  background-image: url('/images/hero-1x.jpg');
  background-image: image-set(
    url('/images/hero-1x.avif') type('image/avif') 1x,
    url('/images/hero-2x.avif') type('image/avif') 2x,
    url('/images/hero-1x.webp') type('image/webp') 1x,
    url('/images/hero-2x.webp') type('image/webp') 2x
  );
}`,
    pitfalls: [
      'Putting content-critical images (like product photos) in CSS `background-image` strips alt text, native `loading="lazy"`, and `fetchpriority="high"`',
      'Forgetting a plain `url()` fallback before `image-set()` breaks legacy environments'
    ],
    checklist: [
      'Reserves `image-set()` for decorative textures/backdrops; uses `<img srcset>` for meaningful visuals',
      'Includes both resolution descriptors (`1x`/`2x`) and format MIME types'
    ]
  },
  {
    id: 'adaptive-density-modes',
    title: 'Adaptive UI Density Modes (Compact, Comfortable, Touch)',
    subdomain: 'Adaptive Patterns',
    difficulty: 'Intermediate',
    summary: 'Control row heights, control padding, and vertical rhythm through a single semantic `--density-scale` token that widens automatically on coarse touch devices while offering compact power-user tables on desktop.',
    standards: ['WCAG 2.2 SC 2.5.8', 'Material 3 Density Guidelines'],
    tags: ['density', 'compact-mode', 'touch-ergonomics', 'tokens'],
    reference: 'https://m3.material.io/foundations/layout/applying-layout/window-size-classes',
    lang: 'css',
    code: `:root { --row-pad-y: 0.625rem; --control-min-h: 2.25rem; }
@media (pointer: coarse) {
  :root { --row-pad-y: 0.875rem; --control-min-h: 2.75rem; }
}
[data-density='compact'] { --row-pad-y: 0.375rem; --control-min-h: 1.875rem; }`,
    pitfalls: [
      'Forcing compact 28px table rows onto touchscreens violates 44px touch ergonomics and increases mis-taps',
      'Scaling font size down below 12px to achieve compact density hurts readability'
    ],
    checklist: [
      'Coarse-pointer devices enforce `>= 44px` interactive row heights automatically',
      'Density changes adjust spacing tokens rather than shrinking body typography below 13px'
    ]
  },
  {
    id: 'responsive-sidebar-drawer-focus',
    title: 'Responsive Navigation Drawer with Inert Background & Focus Return',
    subdomain: 'Adaptive Patterns',
    difficulty: 'Intermediate',
    summary: 'Collapse desktop sidebars into an accessible slide-over navigation drawer below `1024px` that marks background content `inert`, closes on route navigation and `Escape`, and returns focus to the hamburger button.',
    standards: ['WAI-ARIA APG Dialog', 'HTML inert attribute'],
    tags: ['sidebar-drawer', 'mobile-nav', 'inert', 'focus-return'],
    reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert',
    lang: 'tsx',
    code: `export function ResponsiveDrawer({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <div className="fixed inset-0 bg-black/60" onClick={onClose} aria-hidden="true" />
      <nav className="relative z-10 w-72 max-w-[85vw] h-full bg-slate-950 p-4 overflow-y-auto">{children}</nav>
    </div>
  );
}`,
    pitfalls: [
      'Leaving the mobile drawer open after the user taps a navigation link forces an extra manual dismiss tap',
      'Allowing Tab focus to wander behind the open drawer into obscured page links'
    ],
    checklist: [
      'Closes automatically on route change, backdrop click, and `Escape` key',
      'Caps drawer width with `max-w-[85vw]` so a clear tap-to-dismiss scrim stays visible'
    ]
  },
  {
    id: 'css-writing-mode-international-layouts',
    title: 'Vertical & Multi-Script Layout Adaptation (`writing-mode`)',
    subdomain: 'Internationalization',
    difficulty: 'Advanced',
    summary: 'Build layouts that respect `writing-mode` and logical flow (`inline-size`, `block-size`, `margin-block`) for CJK vertical typesetting, decorative rotated axis labels, and RTL scripts without layout breakage.',
    standards: ['CSS Writing Modes Level 4'],
    tags: ['writing-mode', 'i18n', 'cjk', 'logical-properties'],
    reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/writing-mode',
    lang: 'css',
    code: `.chart-y-axis-label {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  inline-size: max-content;
  margin-inline: auto;
}`,
    pitfalls: [
      'Using CSS `transform: rotate(-90deg)` instead of `writing-mode` does not update the element’s layout box, causing text to overlap neighboring columns',
      'Mixing physical `width`/`height` properties with vertical writing modes breaks sizing'
    ],
    checklist: [
      'Uses `writing-mode` for vertical labels so layout flow reserves accurate space',
      'Pairs with logical sizing (`inline-size`, `block-size`) for script-independent alignment'
    ]
  },
  {
    id: 'responsive-masonry-graceful-grid',
    title: 'Responsive Variable-Height Card Grid with Graceful Masonry Fallback',
    subdomain: 'Fluid Layouts',
    difficulty: 'Intermediate',
    summary: 'Align cards of varying content heights using balanced CSS Grid `align-items: start` or multi-column distribution with keyboard-friendly horizontal DOM order rather than brittle absolute-positioned JS masonry.',
    standards: ['CSS Grid Layout Module Level 3 Draft'],
    tags: ['masonry', 'variable-height', 'grid', 'reading-order'],
    reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Masonry_layout',
    lang: 'css',
    code: `.card-board {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr));
  gap: 1.25rem;
  align-items: start;
}`,
    pitfalls: [
      'Using CSS `columns` for interactive card grids sorts items top-to-bottom per column, breaking chronological and keyboard Tab reading order',
      'Running `ResizeObserver` JavaScript masonry reflows on every image load causes severe layout thrashing and CLS'
    ],
    checklist: [
      'Preserves left-to-right, top-to-bottom DOM and keyboard Tab order',
      'Uses `minmax(min(100%, 19rem), 1fr)` so cards never overflow viewports narrower than `19rem`'
    ]
  },
  {
    id: 'responsive-print-stylesheet-engineering',
    title: 'Clean Print & Save-to-PDF Stylesheet (`@media print`)',
    subdomain: 'Display Adaptation',
    difficulty: 'Intermediate',
    summary: 'Provide a crisp `@media print` stylesheet for invoices, documentation, and reports that strips navigation chrome, switches to high-contrast ink-friendly monochrome, and prevents awkward page breaks inside tables or callouts.',
    standards: ['CSS Paged Media Module Level 3'],
    tags: ['print-css', 'media-print', 'paged-media', 'pdf'],
    reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Printing',
    lang: 'css',
    code: `@media print {
  header, nav, footer, .no-print { display: none !important; }
  body { background: #fff !important; color: #000 !important; font-size: 11pt; }
  pre, blockquote, tr { break-inside: avoid; }
  h2, h3 { break-after: avoid; }
}`,
    pitfalls: [
      'Leaving dark-mode backgrounds active in print wastes ink or renders light-gray text invisible on white paper when browsers strip background colors',
      'Allowing `<h2>` headings to orphan at the bottom of a printed page'
    ],
    checklist: [
      'Hides interactive toolbars, navbars, and modals during print preview',
      'Forces high-contrast dark-on-white typography and `break-after: avoid` on headings'
    ]
  },
  {
    id: 'responsive-fluid-icon-alignment',
    title: 'Optical Inline Icon Scaling with `1em` / `cap` Units',
    subdomain: 'Fluid Scales',
    difficulty: 'Foundational',
    summary: 'Size inline UI icons relative to their accompanying text (`1.125em` or `1.2cap`) inside a `inline-flex items-center gap-[0.4em]` wrapper so icons scale proportionally across fluid headings, badges, and 200% browser zoom.',
    standards: ['CSS Values and Units Module Level 4'],
    tags: ['icons', 'em-units', 'optical-alignment', 'fluid-scaling'],
    reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/length#cap',
    lang: 'css',
    code: `.icon-label {
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
}
.icon-label svg {
  width: 1.15em;
  height: 1.15em;
  flex-shrink: 0;
}`,
    pitfalls: [
      'Hardcoding `w-4 h-4` (`16px`) icons next to fluid `clamp()` headings makes icons look microscopic on desktop',
      'Omitting `flex-shrink: 0` lets flexbox crush SVG icons horizontally when button text wraps'
    ],
    checklist: [
      'Every inline flex SVG includes `flex-shrink: 0` to prevent squishing',
      'Icons scale seamlessly when text scales across breakpoints or user zoom'
    ]
  }
];
