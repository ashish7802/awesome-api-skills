// Domain 07: Advanced Frontend & Modern Web Platform Engineering
module.exports = {
  id: '07-advanced-frontend',
  label: 'Advanced Frontend',
  description: 'Modern CSS platform APIs (@layer, :has(), Anchor Positioning, Popover, light-dark(), color-mix(), @scope, content-visibility), Core Web Vitals engineering (LCP/INP/CLS), React concurrent primitives, Observers, Web Components, Canvas/WebGL HiDPI, and progressive enhancement.',
  skills: [
    {
      id: 'css-cascade-layers-architecture',
      title: 'Predictable Specificity Management with CSS `@layer`',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Intermediate',
      summary: 'Declare an explicit cascade layer order (`@layer reset, tokens, base, components, utilities;`) so utility overrides always beat component defaults without resorting to `!important` wars.',
      standards: ['CSS Cascading and Inheritance Level 5'],
      tags: ['at-layer', 'cascade', 'specificity', 'css-architecture'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@layer',
      lang: 'css',
      code: `@layer reset, base, components, utilities;
@layer components {
  .btn { padding: 0.5rem 1rem; background: #0f172a; }
}
@layer utilities {
  .p-0 { padding: 0; }
}`,
      pitfalls: [
        'Unlayered styles always beat layered styles regardless of selector specificity, which surprises developers mixing legacy stylesheets with `@layer`',
        'Declaring layer order late in the file instead of at the top lets import order scramble cascade precedence'
      ],
      checklist: [
        'Layer order statement sits at the very top of the global CSS entry point',
        'Zero `!important` hacks needed for utility overrides'
      ]
    },
    {
      id: 'css-has-relational-selector',
      title: 'Zero-JS Parent & Sibling Styling with `:has()`',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Intermediate',
      summary: 'Style parent containers conditionally based on child state (checked inputs, invalid fields, present icons, or hovered items) using the `:has()` relational pseudo-class instead of extra React state.',
      standards: ['Selectors Level 4'],
      tags: ['has-selector', 'parent-selector', 'css-state', 'zero-js'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/:has',
      lang: 'css',
      code: `.field-group:has(input:user-invalid) label {
  color: #f87171;
}
.card:has(input[type='checkbox']:checked) {
  border-color: #38bdf8;
  background-color: rgb(56 189 248 / 0.08);
}`,
      pitfalls: [
        'Putting overly broad `:has(*)` selectors on `html` or `body` forces expensive subtree invalidation on every DOM mutation',
        'Nesting `:has(:has(...))` is disallowed by the CSS spec and ignored by browsers'
      ],
      checklist: [
        'Scopes `:has()` to localized component containers rather than `:root` where possible',
        'Uses `:user-invalid` inside `:has()` so empty untouched forms do not flash red'
      ]
    },
    {
      id: 'css-native-nesting-discipline',
      title: 'Maintainable Native CSS Nesting & Shallow Selectors',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Foundational',
      summary: 'Use native CSS nesting (`&` and nested `@media`/`@container` rules) to co-locate states and media queries cleanly while capping nesting depth at 3 levels to keep selector specificity flat.',
      standards: ['CSS Nesting Module Level 1'],
      tags: ['css-nesting', 'specificity', 'maintainability', 'css'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting',
      lang: 'css',
      code: `.action-btn {
  background: #0ea5e9;
  &:hover { background: #0284c7; }
  &:focus-visible { outline: 2px solid #38bdf8; outline-offset: 2px; }
  @media (pointer: coarse) { min-height: 2.75rem; }
}`,
      pitfalls: [
        'Nesting 5–6 selectors deep mirrors brittle DOM trees and inflates specificity via implicit `:is()`',
        'Assuming `&` concatenates BEM suffixes like `&-icon` in native CSS—native CSS nesting only wraps full compound selectors, not Sass string concatenation'
      ],
      checklist: [
        'Nesting depth stays at `<= 3` levels across stylesheets',
        'Never relies on Sass-only `&__element` token concatenation in native CSS'
      ]
    },
    {
      id: 'css-scope-donut-scoping',
      title: 'Style Encapsulation & Donut Scoping with `@scope`',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Advanced',
      summary: 'Restrict CSS rules to a component root while explicitly excluding nested sub-components using `@scope (.card) to (.nested-widget)` so container styles never bleed into embedded children.',
      standards: ['CSS Cascading and Inheritance Level 6'],
      tags: ['at-scope', 'donut-scope', 'encapsulation', 'css'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@scope',
      lang: 'css',
      code: `@scope (.markdown-prose) to (.code-sandbox) {
  p { line-height: 1.7; margin-block: 1em; }
  a { color: #38bdf8; text-decoration: underline; }
}`,
      pitfalls: [
        'Using `@scope` for critical layout without verifying fallback behavior in older browser targets',
        'Forgetting `:scope` pseudo-class when styling the scoping root element itself'
      ],
      checklist: [
        'Excludes embedded interactive widgets via the `to (...)` donut boundary',
        'Checks progressive enhancement behavior via `@supports` where required'
      ]
    },
    {
      id: 'css-is-where-specificity-control',
      title: 'Zero-Specificity Component Defaults with `:where()` and `:is()`',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Intermediate',
      summary: 'Wrap base design-system selectors in `:where(...)` to reduce their specificity to `(0,0,0)` so consumer utility classes can override them cleanly, while using `:is(...)` to deduplicate complex selector lists.',
      standards: ['Selectors Level 4'],
      tags: ['where-selector', 'is-selector', 'specificity', 'design-systems'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/:where',
      lang: 'css',
      code: `:where(.prose h2, .prose h3, .prose h4) {
  scroll-margin-top: 5rem;
  font-weight: 700;
}
:is(button, a):focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: 2px;
}`,
      pitfalls: [
        'Using `:is(#header, .nav)` raises the specificity of `.nav` to match `#header` (highest argument wins)',
        'Confusing `:where()` (always 0 specificity) with `:is()` (takes highest specificity in its list)'
      ],
      checklist: [
        'Design-system reset and base defaults use `:where()` for effortless overrides',
        'Avoids mixing ID selectors inside `:is()` lists'
      ]
    },
    {
      id: 'css-anchor-positioning-api',
      title: 'Declarative Floating UI with CSS Anchor Positioning',
      subdomain: 'Modern Web Platform',
      difficulty: 'Advanced',
      summary: 'Pin tooltips, popovers, and menus directly to trigger elements in pure CSS using `anchor-name`, `position-anchor`, `position-area`, and `@position-try` flip fallbacks without JS scroll listeners.',
      standards: ['CSS Anchor Positioning Module Level 1'],
      tags: ['anchor-positioning', 'popover', 'floating-ui', 'position-try'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning',
      lang: 'css',
      code: `.menu-trigger { anchor-name: --action-menu; }
.menu-popover {
  position: fixed;
  position-anchor: --action-menu;
  position-area: bottom span-right;
  position-try-fallbacks: flip-block, flip-inline;
  margin-top: 0.375rem;
}`,
      pitfalls: [
        'Using the same `anchor-name` on multiple rendered triggers without `anchor-scope` causes every popover to snap to the last DOM element',
        'Omitting `position-try-fallbacks` lets anchored menus clip off the bottom of the viewport'
      ],
      checklist: [
        'Includes `position-try-fallbacks` so menus flip automatically near viewport edges',
        'Provides graceful fallback or feature detection for browsers without Anchor Positioning'
      ]
    },
    {
      id: 'html-popover-api-top-layer',
      title: 'Zero-Z-Index Popovers with the Native HTML Popover API',
      subdomain: 'Modern Web Platform',
      difficulty: 'Intermediate',
      summary: 'Render dropdowns, hint cards, and menus in the browser Top Layer using `popover="auto"` and `popovertarget`, gaining built-in light-dismiss, Escape handling, and zero `z-index` stacking bugs.',
      standards: ['HTML Living Standard — Popover API'],
      tags: ['popover-api', 'top-layer', 'light-dismiss', 'z-index'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Popover_API',
      lang: 'html',
      code: `<button popovertarget="filter-popover" popovertargetaction="toggle">Filters</button>
<div id="filter-popover" popover="auto" class="rounded-xl bg-slate-900 border border-slate-700 p-4">
  <p class="text-sm text-slate-200">Choose active domains</p>
</div>`,
      pitfalls: [
        'Using `popover="auto"` for blocking confirmations instead of `<dialog>.showModal()`—popovers are non-modal and do not trap focus',
        'Forgetting that `:popover-open` animates nicely only when paired with `@starting-style` and `transition-behavior: allow-discrete`'
      ],
      checklist: [
        'Uses `popover="auto"` for light-dismiss menus and `<dialog>` for true modal workflows',
        'Renders cleanly above `overflow: hidden` ancestors without `z-index: 9999` hacks'
      ]
    },
    {
      id: 'html-native-dialog-modal',
      title: 'Accessible Top-Layer Modals with Native `<dialog>`',
      subdomain: 'Modern Web Platform',
      difficulty: 'Intermediate',
      summary: 'Use `<dialog>` with `showModal()`, `::backdrop`, and `closedby="any"` (or backdrop click handler) to get automatic top-layer rendering, inert background documents, Escape dismissal, and focus restoration.',
      standards: ['HTML Living Standard — dialog element'],
      tags: ['dialog', 'modal', 'top-layer', 'backdrop', 'inert'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog',
      lang: 'tsx',
      code: `useEffect(() => {
  const el = dialogRef.current;
  if (!el) return;
  if (open && !el.open) el.showModal();
  if (!open && el.open) el.close();
}, [open]);`,
      pitfalls: [
        'Calling `dialog.show()` or setting the `open` attribute directly opens a non-modal dialog without backdrop, Escape close, or background inertness',
        'Not syncing the native `onCancel`/`onClose` event back to React `open` state leaves the component out of sync after pressing Escape'
      ],
      checklist: [
        'Always invokes `showModal()` for modal dialogs and syncs `onClose` back to state',
        'Styles `dialog::backdrop` with translucent dark scrim and supports Escape dismissal'
      ]
    },
    {
      id: 'css-light-dark-function',
      title: 'Single-Declaration Dual-Theme Tokens with `light-dark()`',
      subdomain: 'Modern CSS Color',
      difficulty: 'Intermediate',
      summary: 'Define light and dark color pairs inline inside semantic CSS custom properties with `light-dark(#0f172a, #f8fafc)` driven by `color-scheme: light dark`, eliminating duplicated theme blocks.',
      standards: ['CSS Color Module Level 5'],
      tags: ['light-dark', 'color-scheme', 'theming', 'dark-mode'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark',
      lang: 'css',
      code: `:root {
  color-scheme: light dark;
  --surface-canvas: light-dark(#ffffff, #090d16);
  --text-primary: light-dark(#0f172a, #f8fafc);
}
[data-theme='dark'] { color-scheme: dark; }
[data-theme='light'] { color-scheme: light; }`,
      pitfalls: [
        'Using `light-dark()` without declaring `color-scheme: light dark` causes every `light-dark()` value to lock permanently to the light branch',
        'Passing non-color values like shadows or images to `light-dark()` is invalid CSS—only `<color>` values are accepted'
      ],
      checklist: [
        'Declares `color-scheme: light dark` on `:root` and overrides `color-scheme` on manual theme switches',
        'Uses `light-dark()` strictly for `<color>` tokens'
      ]
    },
    {
      id: 'css-color-mix-dynamic-ramps',
      title: 'Perceptual Color Tints, Shades & Alpha via `color-mix()`',
      subdomain: 'Modern CSS Color',
      difficulty: 'Intermediate',
      summary: 'Generate hover states, subtle borders, and translucent fills dynamically from a single brand token using `color-mix(in oklch, var(--accent) 85%, white)` without maintaining 12 hardcoded hex steps per theme.',
      standards: ['CSS Color Module Level 5'],
      tags: ['color-mix', 'oklch', 'color-tokens', 'hover-states'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix',
      lang: 'css',
      code: `:root {
  --accent: #0ea5e9;
  --accent-hover: color-mix(in oklch, var(--accent) 88%, white);
  --accent-tint: color-mix(in oklch, var(--accent) 14%, transparent);
}`,
      pitfalls: [
        'Interpolating in `srgb` instead of `oklch` produces muddy desaturated midtones when mixing complementary colors',
        'Mixing colors dynamically without verifying that resulting text/background pairings still pass WCAG 4.5:1 contrast'
      ],
      checklist: [
        'Interpolates in `in oklch` or `in oklab` for perceptually even lightness steps',
        'Verifies contrast ratio on generated hover/tint tokens against foreground text'
      ]
    },
    {
      id: 'css-relative-color-syntax',
      title: 'Programmatic Token Transforms with CSS Relative Color Syntax',
      subdomain: 'Modern CSS Color',
      difficulty: 'Advanced',
      summary: 'Deconstruct any CSS color token into OKLCH channels (`oklch(from var(--brand) calc(l + 0.08) c h / 0.9)`) to adjust lightness, chroma, or opacity cleanly at runtime.',
      standards: ['CSS Color Module Level 5'],
      tags: ['relative-color', 'oklch', 'theming', 'dynamic-color'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_colors/Relative_colors',
      lang: 'css',
      code: `.badge-accent {
  --base: #38bdf8;
  color: oklch(from var(--base) calc(l + 0.12) c h);
  background: oklch(from var(--base) l c h / 0.14);
  border: 1px solid oklch(from var(--base) l c h / 0.35);
}`,
      pitfalls: [
        'Pushing OKLCH lightness `l` above `1` or below `0` clamps silently and flattens visual contrast between hover and active states',
        'Using relative color syntax on critical brand elements without a solid fallback declaration for older runtimes'
      ],
      checklist: [
        'Provides a standard fallback color declaration when older browser support is needed',
        'Keeps lightness offsets conservative (`±0.05` to `±0.15`) to preserve contrast legibility'
      ]
    },
    {
      id: 'css-color-scheme-native-controls',
      title: 'Dark-Aware Native Controls & Scrollbars via `color-scheme`',
      subdomain: 'Modern CSS Color',
      difficulty: 'Foundational',
      summary: 'Set `color-scheme: dark` (or `light dark`) on `:root` so browser-painted scrollbars, `<select>` dropdowns, date pickers, checkboxes, and initial paint canvas match the app theme with zero white flash.',
      standards: ['CSS Color Adjustment Module Level 1'],
      tags: ['color-scheme', 'native-controls', 'scrollbars', 'dark-mode'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme',
      lang: 'css',
      code: `:root {
  color-scheme: dark;
  background-color: #090d16;
  color: #f8fafc;
}`,
      pitfalls: [
        'Styling a dark page without `color-scheme: dark` leaves bright white native scrollbars and glaring white `<option>` menus on Windows/Linux',
        'Adding `color-scheme` only inside a JS-injected class instead of the initial `<meta name="color-scheme">` causes a white FOUC flash'
      ],
      checklist: [
        'Includes `<meta name="color-scheme" content="dark">` or matching CSS `:root { color-scheme }`',
        'Native `<select>`, `<input type="date">`, and scrollbars blend seamlessly with the UI surface'
      ]
    },
    {
      id: 'css-accent-color-native-inputs',
      title: 'Branded Native Form Controls with `accent-color`',
      subdomain: 'Modern CSS Color',
      difficulty: 'Foundational',
      summary: 'Brand native `<input type="checkbox">`, radio buttons, range sliders, and `<progress>` bars in one CSS line (`accent-color: #0ea5e9;`) while preserving native accessibility, keyboard focus, and contrast.',
      standards: ['CSS Basic User Interface Module Level 4'],
      tags: ['accent-color', 'checkbox', 'radio', 'forms'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/accent-color',
      lang: 'css',
      code: `:root {
  accent-color: #38bdf8;
}
input[type='checkbox'],
input[type='radio'] {
  cursor: pointer;
}`,
      pitfalls: [
        'Replacing native checkboxes with custom `<div>` controls often breaks Spacebar toggling, indeterminate states, and Windows High Contrast mode',
        'Picking a very low-contrast accent color reduces checkbox checkmark visibility in browsers that compute foreground contrast automatically'
      ],
      checklist: [
        'Uses `accent-color` before building custom form control replacements',
        'Verifies checkmark legibility in both light and dark color schemes'
      ]
    },
    {
      id: 'css-content-visibility-auto',
      title: 'Off-Screen Render Skipping with `content-visibility: auto`',
      subdomain: 'Rendering Performance',
      difficulty: 'Advanced',
      summary: 'Skip layout and paint work for off-screen cards, long documentation sections, and feed rows using `content-visibility: auto` paired with `contain-intrinsic-size` to cut initial render times dramatically.',
      standards: ['CSS Containment Module Level 2'],
      tags: ['content-visibility', 'rendering-performance', 'contain-intrinsic-size', 'perf'],
      reference: 'https://web.dev/articles/content-visibility',
      lang: 'css',
      code: `.catalog-card {
  content-visibility: auto;
  contain-intrinsic-size: auto 220px;
}`,
      pitfalls: [
        'Omitting `contain-intrinsic-size` collapses off-screen items to `0px`, causing the browser scrollbar thumb to jump wildly as the user scrolls',
        'Applying `content-visibility: auto` to above-the-fold hero elements adds containment overhead without saving work'
      ],
      checklist: [
        'Always pairs `content-visibility: auto` with realistic `contain-intrinsic-size: auto <height>`',
        'Confirms Ctrl+F in-page find still locates text inside off-screen sections'
      ]
    },
    {
      id: 'css-containment-isolation-perf',
      title: 'Scoped Layout & Paint Recalculation with CSS `contain`',
      subdomain: 'Rendering Performance',
      difficulty: 'Advanced',
      summary: 'Isolate frequently mutating widgets (live tickers, streaming logs, charts) using `contain: layout paint` so DOM updates inside the widget never trigger full-document reflows.',
      standards: ['CSS Containment Module Level 2'],
      tags: ['css-contain', 'reflow', 'layout-thrashing', 'performance'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/contain',
      lang: 'css',
      code: `.live-log-stream {
  contain: layout paint style;
  overflow-y: auto;
  max-height: 24rem;
}`,
      pitfalls: [
        'Adding `contain: paint` clips positioned dropdown menus or tooltips that intentionally overflow the widget bounds',
        'Using `contain: size` on fluid text boxes collapses them to zero height'
      ],
      checklist: [
        'Applies `contain: layout style` (or `paint` when clipping is desired) to high-frequency live panes',
        'Verified that popovers/tooltips inside contained regions use Top Layer or portals'
      ]
    },
    {
      id: 'css-isolation-stacking-context',
      title: 'Bug-Free Stacking Contexts with `isolation: isolate`',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Intermediate',
      summary: 'Create a clean, predictable stacking context on component roots with `isolation: isolate` so internal `z-index` layers and `mix-blend-mode` effects stay trapped inside the component without needing arbitrary `z-index: 1`.',
      standards: ['Compositing and Blending Level 1'],
      tags: ['isolation', 'stacking-context', 'z-index', 'blend-mode'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/isolation',
      lang: 'css',
      code: `.card-root {
  position: relative;
  isolation: isolate;
}
.card-bg-glow {
  position: absolute;
  inset: 0;
  z-index: -1; /* safely behind card text, never behind page body */
}`,
      pitfalls: [
        'Setting `z-index: -1` without an isolated parent sends the element behind the root page background where it disappears completely',
        'Using `opacity: 0.99` or `transform: translateZ(0)` just to create a stacking context creates unnecessary GPU layers and breaks fixed descendants'
      ],
      checklist: [
        'Uses `isolation: isolate` on self-contained components with internal negative or local `z-index` layers',
        'Keeps global `z-index` tokens small and documented (e.g., dropdown 20, sticky 30, modal 50)'
      ]
    },
    {
      id: 'css-text-wrap-balance-pretty',
      title: 'Balanced Headings & Orphan-Free Paragraphs (`text-wrap`)',
      subdomain: 'Typography Engineering',
      difficulty: 'Foundational',
      summary: 'Eliminate awkward single-word orphans at the end of headings and body copy using `text-wrap: balance` on multi-line titles (<= 6 lines) and `text-wrap: pretty` on body paragraphs.',
      standards: ['CSS Text Module Level 4'],
      tags: ['text-wrap', 'balance', 'pretty', 'typography'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap',
      lang: 'css',
      code: `h1, h2, h3, .card-title {
  text-wrap: balance;
}
p, li {
  text-wrap: pretty;
}`,
      pitfalls: [
        'Applying `text-wrap: balance` to long multi-paragraph body text wastes layout CPU and hits browser line-count caps (~6 lines)',
        'Expecting `text-wrap: balance` to shrink the element’s box width—it balances line breaks inside the existing box without changing its computed inline width'
      ],
      checklist: [
        'Restricts `text-wrap: balance` to headings, captions, and short callouts',
        'Applies `text-wrap: pretty` to readable body copy blocks'
      ]
    },
    {
      id: 'css-overflow-clip-vs-hidden',
      title: 'Sticky-Safe Clipping with `overflow: clip`',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Intermediate',
      summary: 'Replace `overflow-x: hidden` on page wrappers with `overflow-x: clip` so decorative glows or off-canvas graphics are clipped cleanly without creating a scroll container that breaks `position: sticky` descendants.',
      standards: ['CSS Overflow Module Level 3'],
      tags: ['overflow-clip', 'position-sticky', 'overflow', 'layout'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/overflow#clip',
      lang: 'css',
      code: `.page-wrapper {
  overflow-x: clip; /* prevents horizontal bleed WITHOUT breaking sticky headers/sidebars */
}
.decorative-frame {
  overflow: clip;
  overflow-clip-margin: 8px;
}`,
      pitfalls: [
        'Setting `overflow-x: hidden` on `main` or `body` silently coerces `overflow-y` to `auto`, breaking every nested `position: sticky` element',
        'Assuming `overflow: clip` allows programmatic `element.scrollTo()`—clipped boxes cannot scroll programmatically'
      ],
      checklist: [
        'Never puts `overflow: hidden` on ancestors of `position: sticky` navbars or TOCs',
        'Uses `overflow-x: clip` for bleed containment on layout wrappers'
      ]
    },
    {
      id: 'css-lh-rlh-vertical-rhythm',
      title: 'Typographic Vertical Rhythm with `lh` and `rlh` Units',
      subdomain: 'Typography Engineering',
      difficulty: 'Intermediate',
      summary: 'Tie paragraph spacing, list indentation, and inline badge heights directly to computed line-height using `1lh` and `1rlh` units so spacing stays mathematically locked to the reading rhythm.',
      standards: ['CSS Values and Units Module Level 4'],
      tags: ['lh-unit', 'rlh-unit', 'vertical-rhythm', 'typography'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/length#lh',
      lang: 'css',
      code: `.article-prose p + p {
  margin-block-start: 1lh;
}
.bullet-marker {
  height: 1lh;
  display: inline-flex;
  align-items: center;
}`,
      pitfalls: [
        'Using `lh` inside the `line-height` property itself creates a cyclic dependency that falls back to the parent’s line-height',
        'Forgetting that `rlh` follows `:root` line-height while `lh` follows the current element’s computed line-height'
      ],
      checklist: [
        'Uses `1lh` to vertically center leading icons alongside multi-line wrapped list items',
        'Maintains consistent baseline spacing across heading and body text scales'
      ]
    },
    {
      id: 'css-hyphens-word-wrapping',
      title: 'Clean Narrow-Column Text Wrapping (`overflow-wrap` & `hyphens`)',
      subdomain: 'Typography Engineering',
      difficulty: 'Foundational',
      summary: 'Prevent long URLs, UUIDs, and compound identifiers from blowing out card widths using `overflow-wrap: anywhere` on technical strings and `lang`-aware `hyphens: auto` on narrow prose columns.',
      standards: ['CSS Text Module Level 3'],
      tags: ['overflow-wrap', 'hyphens', 'word-break', 'long-strings'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap',
      lang: 'css',
      code: `.code-token, .url-cell {
  overflow-wrap: anywhere;
}
.narrow-editorial[lang] {
  hyphens: auto;
  hyphenate-limit-chars: 7 3 3;
}`,
      pitfalls: [
        'Using `word-break: break-all` on English prose chops ordinary words mid-syllable (`trans-` becomes `tr` / `ans`)',
        'Setting `hyphens: auto` without a valid `lang="en"` attribute on `<html>` silently disables browser hyphenation dictionaries'
      ],
      checklist: [
        'Declares `<html lang="...">` so hyphenation and screen-reader pronunciation work accurately',
        'Uses `overflow-wrap: anywhere` on URLs/hashes/keys instead of `break-all` on prose'
      ]
    },
    {
      id: 'css-mask-image-scroll-fades',
      title: 'Background-Agnostic Scroll Fades with CSS `mask-image`',
      subdomain: 'Visual Effects Engineering',
      difficulty: 'Intermediate',
      summary: 'Fade overflowing horizontal pill bars, tickers, and code strips transparently into ANY background gradient or texture using `mask-image: linear-gradient(...)` instead of brittle solid-color overlay divs.',
      standards: ['CSS Masking Module Level 1'],
      tags: ['mask-image', 'scroll-fade', 'alpha-mask', 'overflow'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image',
      lang: 'css',
      code: `.horizontal-strip {
  overflow-x: auto;
  mask-image: linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent);
}`,
      pitfalls: [
        'Overlaying fake solid-color gradient `<div>`s over scroll edges leaves visible seams whenever the parent background changes theme or uses a subtle radial glow',
        'Using a static two-sided mask even when scrolled all the way to the start clips the first visible character slightly—pad inline edges by `20px`'
      ],
      checklist: [
        'Adds matching inline padding so first and last items clear the fade zone when scrolled to edges',
        'Works identically across light, dark, and gradient surfaces'
      ]
    },
    {
      id: 'css-backdrop-filter-performance',
      title: 'GPU-Efficient Frosted Glass Surfaces (`backdrop-filter`)',
      subdomain: 'Visual Effects Engineering',
      difficulty: 'Intermediate',
      summary: 'Implement translucent navigation headers and modal backdrops with `backdrop-filter: blur(12px) saturate(140%)`, an opaque fallback for `@supports not (backdrop-filter: blur(1px))`, and conservative blur radii to preserve 60fps scrolling.',
      standards: ['Filter Effects Module Level 2'],
      tags: ['backdrop-filter', 'glassmorphism', 'gpu-perf', 'contrast'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter',
      lang: 'css',
      code: `.sticky-glass-nav {
  background-color: rgb(12 18 30 / 0.94);
}
@supports (backdrop-filter: blur(12px)) {
  .sticky-glass-nav {
    background-color: rgb(12 18 30 / 0.80);
    backdrop-filter: blur(12px) saturate(140%);
  }
}`,
      pitfalls: [
        'Stacking `backdrop-filter: blur(40px)` on 30 scrolling cards collapses frame rate on mobile GPUs and laptops',
        'Using 0.25 background opacity behind frosted glass lets scrolling bright text ruin foreground link contrast'
      ],
      checklist: [
        'Limits `backdrop-filter` to 1–2 persistent chrome surfaces (sticky header, active modal) at `8px–16px` blur',
        'Maintains `>= 0.78` surface tint opacity so text contrast never drops below 4.5:1 over busy scroll content'
      ]
    },
    {
      id: 'css-mix-blend-mode-isolation',
      title: 'Controlled Compositing with `mix-blend-mode`',
      subdomain: 'Visual Effects Engineering',
      difficulty: 'Intermediate',
      summary: 'Use `mix-blend-mode: screen` or `multiply` for luminous dark-mode accents and print-style overlays inside an `isolation: isolate` wrapper so blending never bleeds into the root canvas unexpectedly.',
      standards: ['Compositing and Blending Level 1'],
      tags: ['mix-blend-mode', 'compositing', 'visual-effects', 'isolation'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/mix-blend-mode',
      lang: 'css',
      code: `.hero-art {
  isolation: isolate;
  background: #090d16;
}
.hero-art .light-beam {
  mix-blend-mode: screen;
  pointer-events: none;
}`,
      pitfalls: [
        'Using `mix-blend-mode: difference` on navigation text over colorful hero photography routinely produces unreadable mid-gray contrast zones',
        'Forgetting `pointer-events: none` on blended decorative overlays blocks clicks on underlying buttons'
      ],
      checklist: [
        'Isolates blended visual groups with `isolation: isolate`',
        'Marks decorative blended layers `pointer-events: none` and `aria-hidden="true"'
      ]
    },
    {
      id: 'css-counter-style-lists',
      title: 'Accessible Custom List Markers with `@counter-style` & `::marker`',
      subdomain: 'Typography Engineering',
      difficulty: 'Intermediate',
      summary: 'Customize ordered step lists and documentation callouts using native `@counter-style` and `::marker` with `speak-as` semantics rather than stripping `<ol>` roles or injecting fake unannounced spans.',
      standards: ['CSS Counter Styles Level 3'],
      tags: ['counter-style', 'marker', 'ordered-lists', 'typography'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@counter-style',
      lang: 'css',
      code: `@counter-style padded-step {
  system: extends decimal-leading-zero;
  suffix: " — ";
}
ol.step-list { list-style: padded-step; }
ol.step-list li::marker { color: #38bdf8; font-weight: 700; font-variant-numeric: tabular-nums; }`,
      pitfalls: [
        'Setting `list-style: none` in Safari removes the implicit `list` role from VoiceOver unless `role="list"` is explicitly restored',
        'Using decorative emojis inside `::marker` without `speak-as` forces screen readers to read verbose emoji descriptions before every bullet'
      ],
      checklist: [
        'Preserves native `<ol>`/`<ul>` semantics and tabular-nums alignment on markers',
        'Defines explicit `speak-as` or `alt` when using symbolic custom counters'
      ]
    },
    {
      id: 'css-supports-progressive-enhancement',
      title: 'Feature-Gated Progressive Enhancement with `@supports`',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Foundational',
      summary: 'Guard cutting-edge CSS features (`@supports (anchor-name: --a)`, `@supports selector(:has(*))`) cleanly so every browser receives a rock-solid baseline layout and modern engines unlock enhanced polish.',
      standards: ['CSS Conditional Rules Module Level 3/4'],
      tags: ['at-supports', 'progressive-enhancement', 'feature-query', 'resilience'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@supports',
      lang: 'css',
      code: `.sticky-header { background: #0c121e; }
@supports (backdrop-filter: blur(10px)) {
  .sticky-header { background: rgb(12 18 30 / 0.82); backdrop-filter: blur(10px); }
}
@supports selector(:has(> img)) {
  .media-card:has(> img) { padding-top: 0; }
}`,
      pitfalls: [
        'Using brittle `navigator.userAgent` sniffing in JavaScript instead of `@supports` or `CSS.supports()` breaks whenever browsers update UA strings',
        'Forgetting to test the fallback branch (when the `@supports` condition is false)'
      ],
      checklist: [
        'Provides a complete functional baseline outside the `@supports` block',
        'Uses `selector(...)` syntax inside `@supports` when testing pseudo-classes like `:has()`'
      ]
    },
    {
      id: 'css-math-round-mod-rem',
      title: 'Grid-Snapped Calculations with CSS `round()`, `mod()`, `rem()`',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Advanced',
      summary: 'Snap dynamic layout widths, font sizes, or repeating tile counts cleanly to exact design-grid increments using native CSS stepped math functions like `round(down, 100%, 240px)`.',
      standards: ['CSS Values and Units Module Level 4'],
      tags: ['css-math', 'round', 'mod', 'grid-snapping'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/round',
      lang: 'css',
      code: `.tile-shelf {
  --tile: 16rem;
  width: round(down, 100%, var(--tile));
  margin-inline: auto;
}`,
      pitfalls: [
        'Providing incompatible unit types to `round(value, step)` (e.g., `px` and unitless) makes the declaration invalid',
        'Forgetting a baseline `width: 100%` declaration immediately prior for older browser engines'
      ],
      checklist: [
        'Pairs stepped math values with a compatible baseline fallback declaration',
        'Matches unit dimensions between dividend and modulus/step interval'
      ]
    },
    {
      id: 'cwv-lcp-hero-optimization',
      title: 'Largest Contentful Paint (LCP <= 2.5s) Asset Prioritization',
      subdomain: 'Core Web Vitals',
      difficulty: 'Intermediate',
      summary: 'Ensure the hero image or headline paints immediately by removing `loading="lazy"` from above-the-fold images, setting `fetchpriority="high"`, preloading critical hero assets, and avoiding JS-blocked initial renders.',
      standards: ['Web Vitals — LCP Specification'],
      tags: ['lcp', 'core-web-vitals', 'fetchpriority', 'preload'],
      reference: 'https://web.dev/articles/optimize-lcp',
      lang: 'html',
      code: `<img
  src="/images/hero-dashboard.webp"
  width="1280"
  height="720"
  alt="API Skill Workspace Preview"
  fetchpriority="high"
  decoding="async"
/>`,
      pitfalls: [
        'Putting `loading="lazy"` on the hero banner image delays LCP by waiting for layout intersection after hydration',
        'Hiding the hero behind an initial `opacity: 0` JavaScript animation stalls the LCP timestamp until animation completion'
      ],
      checklist: [
        'LCP image uses `fetchpriority="high"` and never `loading="lazy"`',
        'Hero content renders immediately on first paint with explicit `width` and `height`'
      ]
    },
    {
      id: 'cwv-inp-main-thread-yielding',
      title: 'Interaction to Next Paint (INP <= 200ms) & Main-Thread Yielding',
      subdomain: 'Core Web Vitals',
      difficulty: 'Advanced',
      summary: 'Keep clicks, keystrokes, and filter toggles snappy (< 200ms INP) by breaking long synchronous loops (> 50ms) with `scheduler.yield()` (with `setTimeout(0)` fallback) and deferring non-urgent rendering.',
      standards: ['Web Vitals — INP Specification', 'Prioritized Task Scheduling API'],
      tags: ['inp', 'core-web-vitals', 'scheduler-yield', 'responsiveness'],
      reference: 'https://web.dev/articles/optimize-inp',
      lang: 'ts',
      code: `export async function yieldToMain(): Promise<void> {
  const sched = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  if (typeof sched?.yield === 'function') {
    return sched.yield();
  }
  return new Promise((resolve) => setTimeout(resolve, 0));
}`,
      pitfalls: [
        'Running heavy synchronous search indexing, JSON parsing, or analytics flushes directly inside an `onClick` handler before React can paint button feedback',
        'Using `requestAnimationFrame` for heavy work delays the frame paint instead of yielding after paint'
      ],
      checklist: [
        'Click and input handlers paint visual state feedback within one animation frame (< 16ms)',
        'Chunked batch operations yield back to the browser main thread every ~30–50ms'
      ]
    },
    {
      id: 'cwv-cls-zero-layout-shift',
      title: 'Cumulative Layout Shift (CLS < 0.1) Zero-Jolt Engineering',
      subdomain: 'Core Web Vitals',
      difficulty: 'Foundational',
      summary: 'Eliminate unexpected content jumps by reserving exact space for async banners, images, skeletons, ads, and dynamically loaded fonts via explicit `aspect-ratio`, `min-height`, and metric-matched font fallbacks.',
      standards: ['Web Vitals — CLS Specification'],
      tags: ['cls', 'layout-shift', 'aspect-ratio', 'skeleton-sizing'],
      reference: 'https://web.dev/articles/optimize-cls',
      lang: 'css',
      code: `.media-slot {
  aspect-ratio: 16 / 9;
  width: 100%;
  background: #0f172a;
}
.async-status-banner {
  min-height: 2.5rem;
}`,
      pitfalls: [
        'Injecting cookie notices or promo bars above existing page content after initial hydration shifts the entire page down while users are clicking',
        'Rendering skeletons that are half the height of the final loaded cards triggers a large layout shift on data arrival'
      ],
      checklist: [
        'All `<img>`, `<video>`, and chart containers reserve explicit dimensions or `aspect-ratio`',
        'Zero late-injected banners above existing interactive controls'
      ]
    },
    {
      id: 'font-loading-display-swap-metrics',
      title: 'Flash-Free Web Font Loading with `font-display` & `size-adjust`',
      subdomain: 'Typography Engineering',
      difficulty: 'Intermediate',
      summary: 'Prevent invisible text (FOIT) and font-swap layout jumps (FOUT CLS) by pairing `font-display: swap` (or `optional`), preloading subset WOFF2 files, and tuning a metric-matched `@font-face` fallback via `size-adjust` and `ascent-override`.',
      standards: ['CSS Fonts Module Level 4/5'],
      tags: ['web-fonts', 'font-display', 'size-adjust', 'woff2', 'cls'],
      reference: 'https://developer.chrome.com/blog/font-fallbacks',
      lang: 'css',
      code: `@font-face {
  font-family: 'Inter Fallback';
  src: local('Arial');
  size-adjust: 107%;
  ascent-override: 90%;
  descent-override: 22%;
  line-gap-override: 0%;
}
body { font-family: 'Inter', 'Inter Fallback', system-ui, sans-serif; }`,
      pitfalls: [
        'Preloading 6 weights and italic styles blocks critical CSS/JS bandwidth—only preload the 1–2 weights visible above the fold',
        'Omitting `crossorigin` on `<link rel="preload" as="font">` causes browsers to download the exact same font file twice'
      ],
      checklist: [
        'Uses WOFF2 subsets with `font-display: swap` and `crossorigin` on font preloads',
        'Fallback font metrics closely match the web font x-height and line-box height'
      ]
    },
    {
      id: 'variable-fonts-optical-sizing',
      title: 'Variable Fonts & Optical Sizing (`font-optical-sizing`, `wght`)',
      subdomain: 'Typography Engineering',
      difficulty: 'Intermediate',
      summary: 'Replace 5 separate static font files with a single variable WOFF2 font supporting continuous `font-weight: 100 900` and `font-optical-sizing: auto` so small captions gain sturdier strokes while large display titles stay crisp.',
      standards: ['CSS Fonts Module Level 4', 'OpenType Variable Fonts'],
      tags: ['variable-fonts', 'optical-sizing', 'woff2', 'typography'],
      reference: 'https://web.dev/articles/variable-fonts',
      lang: 'css',
      code: `@font-face {
  font-family: 'Inter Variable';
  src: url('/fonts/inter-var.woff2') format('woff2-variations');
  font-weight: 100 900;
  font-display: swap;
}
body { font-family: 'Inter Variable', sans-serif; font-optical-sizing: auto; }`,
      pitfalls: [
        'Animating `font-weight` continuously on hover shifts adjacent word widths and causes neighboring nav links to jitter—reserve width or animate `color`/`opacity` instead',
        'Using `font-variation-settings` when high-level properties (`font-weight`, `font-optical-sizing`) exist overrides inherited axes unexpectedly'
      ],
      checklist: [
        'Declares weight range (`font-weight: 100 900`) in `@font-face` rather than a single weight',
        'Prefers high-level CSS properties over raw `font-variation-settings` for standard axes'
      ]
    },
    {
      id: 'react-use-deferred-value-search',
      title: 'Non-Blocking Filter & Search UI with React `useDeferredValue`',
      subdomain: 'React Concurrent UI',
      difficulty: 'Intermediate',
      summary: 'Keep search inputs at 60fps when filtering hundreds or thousands of catalog items by passing `useDeferredValue(query)` to the heavy filter/list memo while dimming stale results subtly during re-computation.',
      standards: ['React 18/19 Concurrent Rendering'],
      tags: ['useDeferredValue', 'react', 'search-perf', 'inp'],
      reference: 'https://react.dev/reference/react/useDeferredValue',
      lang: 'tsx',
      code: `const [query, setQuery] = useState('');
const deferredQuery = useDeferredValue(query);
const isStale = query !== deferredQuery;
const filtered = useMemo(() => filterCatalog(items, deferredQuery), [items, deferredQuery]);`,
      pitfalls: [
        'Using `useDeferredValue` without memoizing the filtered list (`useMemo` or `React.memo`) still re-runs the heavy render synchronously on every keystroke',
        'Replacing `useDeferredValue` with a 400ms debounce timer makes fast local filtering feel sluggish'
      ],
      checklist: [
        'Typing in the search input never drops keystrokes even across 500+ rendered items',
        'Provides a subtle opacity hint (`isStale`) while deferred results catch up'
      ]
    },
    {
      id: 'react-use-transition-tab-switching',
      title: 'Interruptible View & Filter Transitions with `useTransition`',
      subdomain: 'React Concurrent UI',
      difficulty: 'Intermediate',
      summary: 'Wrap expensive tab switches, domain filter clicks, and large table sorts in `startTransition` so React remains immediately interruptible if the user clicks a different tab mid-render.',
      standards: ['React 18/19 Concurrent Rendering'],
      tags: ['useTransition', 'react', 'interruptible-ui', 'tabs'],
      reference: 'https://react.dev/reference/react/useTransition',
      lang: 'tsx',
      code: `const [isPending, startTransition] = useTransition();
const selectDomain = (domainId: string) => {
  startTransition(() => {
    setSelectedDomain(domainId);
    setVisibleCount(36);
  });
};`,
      pitfalls: [
        'Wrapping controlled `<input value={val}>` state updates inside `startTransition` breaks cursor position and input responsiveness',
        'Forgetting to surface `isPending` indicator on slow async/heavy transitions makes the UI appear frozen'
      ],
      checklist: [
        'Controlled text input state stays urgent; heavy list/tab switches run inside `startTransition`',
        'Rapidly clicking between tabs never locks the browser UI'
      ]
    },
    {
      id: 'react-use-id-accessible-aria',
      title: 'Collision-Free Accessible IDs with React `useId`',
      subdomain: 'React Concurrent UI',
      difficulty: 'Foundational',
      summary: 'Generate SSR-safe, globally unique IDs via `useId()` to wire `<label htmlFor>`, `aria-describedby`, `aria-controls`, and SVG `<linearGradient>` IDs cleanly when components render multiple times on the same page.',
      standards: ['React 18/19 Hooks', 'WAI-ARIA 1.2'],
      tags: ['useId', 'react', 'aria', 'ssr-safe'],
      reference: 'https://react.dev/reference/react/useId',
      lang: 'tsx',
      code: `export function SearchField({ label, hint }: { label: string; hint: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} aria-describedby={\`\${id}-hint\`} />
      <p id={\`\${id}-hint\`}>{hint}</p>
    </div>
  );
}`,
      pitfalls: [
        'Using `useId()` as a React list `key` prop—keys must come from stable domain data IDs',
        'Hardcoding static IDs like `id="search-input"` breaks label association when two instances mount simultaneously'
      ],
      checklist: [
        'Every reusable form input, dialog title, and error hint uses `useId()` prefixes',
        'Zero duplicate `id` attributes in the rendered DOM'
      ]
    },
    {
      id: 'react-use-optimistic-mutations',
      title: 'Instant Mutation Feedback with React `useOptimistic`',
      subdomain: 'React Concurrent UI',
      difficulty: 'Advanced',
      summary: 'Display immediate optimistic UI updates for bookmarks, checklist toggles, and comment submissions via `useOptimistic`, automatically reverting cleanly if the async server action fails.',
      standards: ['React 19 Actions & Optimistic UI'],
      tags: ['useOptimistic', 'optimistic-ui', 'react', 'mutations'],
      reference: 'https://react.dev/reference/react/useOptimistic',
      lang: 'tsx',
      code: `const [optimisticSaved, setOptimisticSaved] = useOptimistic(
  saved,
  (_current: boolean, next: boolean) => next
);
async function toggleSave() {
  setOptimisticSaved(!optimisticSaved);
  await savePreference(!saved);
}`,
      pitfalls: [
        'Showing an optimistic success toast without handling rollback errors silently drops user data on network failure',
        'Firing duplicate mutations when users double-click rapidly instead of disabling or coalescing in-flight requests'
      ],
      checklist: [
        'UI responds in `< 16ms` and automatically reconciles or displays an actionable retry on error',
        'Distinguishes pending optimistic items cleanly when needed'
      ]
    },
    {
      id: 'react-portals-accessible-overlays',
      title: 'Z-Index-Free Overlays with React `createPortal`',
      subdomain: 'React Concurrent UI',
      difficulty: 'Intermediate',
      summary: 'Mount modals, dropdown menus, and toast regions cleanly into `document.body` (or a dedicated `#overlay-root`) via `createPortal` so parent `overflow: hidden` or `transform` ancestors never clip overlays.',
      standards: ['React DOM APIs'],
      tags: ['createPortal', 'react', 'overlays', 'stacking-context'],
      reference: 'https://react.dev/reference/react-dom/createPortal',
      lang: 'tsx',
      code: `export function OverlayPortal({ children }: { children: React.ReactNode }) {
  if (typeof document === 'undefined') return null;
  return createPortal(children, document.body);
}`,
      pitfalls: [
        'Forgetting that React synthetic events still bubble up the React component tree (not just the DOM tree) through a portal, which can unexpectedly trigger parent card `onClick` handlers',
        'Rendering a portal without guarding `typeof document !== "undefined"` crashes SSR builds'
      ],
      checklist: [
        'Calls `e.stopPropagation()` where portal clicks should not trigger ancestor React card handlers',
        'Restores keyboard focus cleanly to the trigger element when the portal unmounts'
      ]
    },
    {
      id: 'react-error-boundaries-graceful-ui',
      title: 'Isolated Widget Recovery with React Error Boundaries',
      subdomain: 'React Concurrent UI',
      difficulty: 'Intermediate',
      summary: 'Wrap independent dashboard panels (charts, code playgrounds, interactive graphs) in scoped Error Boundaries with a local "Try again" reset button so a single data anomaly never white-screens the whole app.',
      standards: ['React Error Handling Patterns'],
      tags: ['error-boundary', 'resilience', 'react', 'fallback-ui'],
      reference: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary',
      lang: 'tsx',
      code: `export class PanelErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return <button type="button" onClick={() => this.setState({ hasError: false })}>Panel failed to render — Retry</button>;
    }
    return this.props.children;
  }
}`,
      pitfalls: [
        'Placing only one global Error Boundary at `<App>` still wipes out navigation and unsaved form state on minor widget crashes',
        'Expecting Error Boundaries to catch async `fetch()` rejections or event-handler throws (those require local `try/catch`)'
      ],
      checklist: [
        'High-complexity panels (graphs, editors, third-party embeds) have isolated boundaries',
        'Fallback UI offers an explicit recovery action without requiring a full browser reload'
      ]
    },
    {
      id: 'resize-observer-responsive-widgets',
      title: 'Zero-Reflow Element Measurement with `ResizeObserver`',
      subdomain: 'Browser Observer APIs',
      difficulty: 'Intermediate',
      summary: 'Observe real element box changes for Canvas charts, virtualized grids, and split panes with `ResizeObserver` (`borderBoxSize` / `contentBoxSize`) instead of polling `window.resize` or `getBoundingClientRect()`.',
      standards: ['W3C Resize Observer Specification'],
      tags: ['ResizeObserver', 'canvas', 'charts', 'observers'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver',
      lang: 'ts',
      code: `const observer = new ResizeObserver(([entry]) => {
  const { inlineSize, blockSize } = entry.contentBoxSize[0];
  resizeChart(Math.round(inlineSize), Math.round(blockSize));
});
observer.observe(containerEl);
// Always disconnect on unmount: observer.disconnect();`,
      pitfalls: [
        'Mutating the observed element’s own size synchronously inside the callback triggers `ResizeObserver loop completed with undelivered notifications`',
        'Forgetting `observer.disconnect()` inside `useEffect` cleanup leaks memory across route changes'
      ],
      checklist: [
        'Always disconnects the observer in cleanup',
        'Reads `entry.contentBoxSize` rather than triggering forced synchronous reflow via `offsetWidth`'
      ]
    },
    {
      id: 'intersection-observer-lazy-reveal',
      title: 'Viewport-Aware Loading & Sticky Sentinels with `IntersectionObserver`',
      subdomain: 'Browser Observer APIs',
      difficulty: 'Foundational',
      summary: 'Drive infinite-scroll pagination, scrollspy table-of-contents highlights, and deferred chart hydration using `IntersectionObserver` with generous `rootMargin` instead of scroll event listeners.',
      standards: ['W3C Intersection Observer Specification'],
      tags: ['IntersectionObserver', 'scrollspy', 'lazy-loading', 'observers'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver',
      lang: 'ts',
      code: `const io = new IntersectionObserver(
  (entries) => {
    if (entries[0]?.isIntersecting) loadNextPage();
  },
  { rootMargin: '300px 0px' }
);
io.observe(sentinelEl);`,
      pitfalls: [
        'Attaching `window.addEventListener("scroll", ...)` and calling `getBoundingClientRect()` on every pixel scrolled tanks mobile battery and INP',
        'Using `threshold: 1.0` on tall elements taller than the viewport means the callback NEVER fires'
      ],
      checklist: [
        'Uses `rootMargin: "200px 0px"` or larger so assets prefetch just before entering view',
        'Disconnects observers on unmount or after one-shot reveal triggers'
      ]
    },
    {
      id: 'mutation-observer-dom-sync',
      title: 'Scoped DOM Attribute & Subtree Observation (`MutationObserver`)',
      subdomain: 'Browser Observer APIs',
      difficulty: 'Advanced',
      summary: 'React cleanly to third-party DOM attribute changes (e.g., `data-theme` flips on `<html>` or injected embedded nodes) using a narrowly scoped `MutationObserver` with explicit `attributeFilter`.',
      standards: ['WHATWG DOM Standard — MutationObserver'],
      tags: ['MutationObserver', 'dom', 'theme-sync', 'observers'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver',
      lang: 'ts',
      code: `const mo = new MutationObserver(() => syncThemeToken());
mo.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme', 'class']
});`,
      pitfalls: [
        'Observing `document.body` with `{ subtree: true, childList: true, attributes: true }` fires thousands of microtask callbacks per second during React renders',
        'Mutating observed attributes inside the observer callback without a guard causes infinite feedback loops'
      ],
      checklist: [
        'Always narrows observation with `attributeFilter` and avoids full-document `subtree: true`',
        'Calls `mo.disconnect()` cleanly on component teardown'
      ]
    },
    {
      id: 'performance-observer-rum-vitals',
      title: 'Real-User Bottleneck Telemetry with `PerformanceObserver`',
      subdomain: 'Core Web Vitals',
      difficulty: 'Advanced',
      summary: 'Capture Long Animation Frames (`long-animation-frame`), LCP, and layout-shift entries in production using `PerformanceObserver({ buffered: true })` to diagnose real-world UI jank.',
      standards: ['W3C Performance Timeline Level 2', 'LoAF API'],
      tags: ['PerformanceObserver', 'loaf', 'rum', 'web-vitals'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/PerformanceObserver',
      lang: 'ts',
      code: `if ('PerformanceObserver' in window) {
  const po = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.duration > 100) reportSlowFrame(entry.name, entry.duration);
    }
  });
  po.observe({ type: 'long-animation-frame', buffered: true });
}`,
      pitfalls: [
        'Forgetting `try/catch` around newer entry types like `long-animation-frame` throws a TypeError in unsupported browsers',
        'Sending individual network beacons on every layout shift floods the backend—batch and send on `visibilitychange` via `navigator.sendBeacon`'
      ],
      checklist: [
        'Checks `PerformanceObserver.supportedEntryTypes` or wraps `.observe()` in `try/catch`',
        'Flushes metrics asynchronously with `navigator.sendBeacon` on `pagehide`/`visibilitychange`'
      ]
    },
    {
      id: 'canvas-2d-hidpi-dpr-scaling',
      title: 'Razor-Sharp HiDPI Canvas 2D Scaling (`devicePixelRatio`)',
      subdomain: 'Graphics & Spatial UI',
      difficulty: 'Intermediate',
      summary: 'Multiply the `<canvas>` backing buffer (`width`/`height`) by `window.devicePixelRatio` while keeping CSS layout size in logical pixels and applying `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)` so Retina displays render razor-sharp strokes and labels.',
      standards: ['HTML Living Standard — Canvas 2D Context'],
      tags: ['canvas', 'hidpi', 'devicePixelRatio', 'retina'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio',
      lang: 'ts',
      code: `export function resizeHiDpiCanvas(canvas: HTMLCanvasElement, cssW: number, cssH: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  canvas.style.width = \`\${cssW}px\`;
  canvas.style.height = \`\${cssH}px\`;
  const ctx = canvas.getContext('2d');
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}`,
      pitfalls: [
        'Drawing to a canvas without DPR scaling produces blurry, smeared text on every MacBook, iPhone, and modern Android screen',
        'Using `ctx.scale(dpr, dpr)` repeatedly on every resize instead of `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)` compounds the scale exponentially'
      ],
      checklist: [
        'Caps DPR at `2` on huge canvases to avoid excessive GPU fill-rate memory usage on 3x phones',
        'Uses `setTransform` (not cumulative `scale`) whenever resizing the canvas'
      ]
    },
    {
      id: 'offscreencanvas-worker-rendering',
      title: 'Main-Thread-Free Graphics with `OffscreenCanvas` in Web Workers',
      subdomain: 'Graphics & Spatial UI',
      difficulty: 'Advanced',
      summary: 'Transfer heavy data visualizations, waveform scrubbers, or procedural particle scenes to a Web Worker via `canvas.transferControlToOffscreen()` so 60fps graphics stay smooth even while React updates complex UI state.',
      standards: ['HTML Living Standard — OffscreenCanvas'],
      tags: ['OffscreenCanvas', 'web-worker', 'graphics', 'frame-rate'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas',
      lang: 'ts',
      code: `if ('transferControlToOffscreen' in canvas) {
  const offscreen = canvas.transferControlToOffscreen();
  worker.postMessage({ type: 'init', canvas: offscreen }, [offscreen]);
}`,
      pitfalls: [
        'Calling `canvas.getContext()` on the main thread BEFORE `transferControlToOffscreen()` throws `InvalidStateError`',
        'Forgetting that `transferControlToOffscreen()` can only be invoked once per `<canvas>` element—React StrictMode double-effects must guard against re-transfer'
      ],
      checklist: [
        'Never acquires a main-thread context on a canvas slated for worker transfer',
        'Guards initialization cleanly against React StrictMode double invocation'
      ]
    },
    {
      id: 'webgl-context-loss-resilience',
      title: 'WebGL Context-Loss Recovery & Graceful 2D/Static Fallback',
      subdomain: 'Graphics & Spatial UI',
      difficulty: 'Advanced',
      summary: 'Handle `webglcontextlost` and `webglcontextrestored` events on 3D/WebGL canvases, dispose geometries/textures on unmount, and render a crisp static fallback when GPU acceleration is unavailable.',
      standards: ['Khronos WebGL Specification'],
      tags: ['webgl', 'context-lost', 'threejs', 'gpu-memory'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/webglcontextlost_event',
      lang: 'ts',
      code: `canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  cancelAnimationFrame(rafId);
});
canvas.addEventListener('webglcontextrestored', () => {
  initSceneResources();
  startLoop();
});`,
      pitfalls: [
        'Omitting `e.preventDefault()` inside `webglcontextlost` tells the browser never to attempt context restoration',
        'Leaking WebGL contexts across SPA navigation hits the browser ~16-context limit and blanks older canvases'
      ],
      checklist: [
        'Disposes geometries, materials, textures, and renderers on component unmount',
        'Pauses animation loop when `document.hidden` is true to save battery'
      ]
    },
    {
      id: 'svg-sprite-symbol-architecture',
      title: 'Zero-Bloat Icon Systems with SVG `<symbol>` & `<use>`',
      subdomain: 'Graphics & Spatial UI',
      difficulty: 'Intermediate',
      summary: 'Eliminate duplicate inline SVG path bytes in repetitive tables and card grids by referencing shared `<symbol>` definitions via `<svg><use href="#icon-check" /></svg>` styled cleanly with `currentColor`.',
      standards: ['SVG 2 Specification'],
      tags: ['svg-sprite', 'icons', 'dom-size', 'currentColor'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Element/use',
      lang: 'html',
      code: `<svg class="w-4 h-4 shrink-0" aria-hidden="true" focusable="false">
  <use href="/icons/sprite.svg#check-circle" />
</svg>`,
      pitfalls: [
        'Rendering 500 complex inline SVGs directly in a catalog grid bloats DOM node count by 3,000+ nodes and slows style recalculation',
        'Hardcoding `fill="#38bdf8"` inside `<symbol>` paths prevents `currentColor` inheritance from parent buttons'
      ],
      checklist: [
        'Strips hardcoded fill/stroke colors in favor of `currentColor` for UI icons',
        'Marks decorative icons `aria-hidden="true"` and `focusable="false"`'
      ]
    },
    {
      id: 'web-components-shadow-dom-parts',
      title: 'Themeable Web Components with Shadow DOM `::part()` & CSS Custom Properties',
      subdomain: 'Web Components',
      difficulty: 'Advanced',
      summary: 'Expose explicit, contract-safe styling hooks on Shadow DOM custom elements using `part="trigger"` and CSS custom properties while keeping internal DOM structure encapsulated and upgrade-safe.',
      standards: ['CSS Shadow Parts Module Level 1', 'WHATWG Custom Elements'],
      tags: ['web-components', 'shadow-dom', 'part', 'design-systems'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/::part',
      lang: 'css',
      code: `/* Consumer styles explicit public parts without fragile internal selectors */
skill-badge::part(surface) {
  background: var(--badge-bg, #0f172a);
  border-radius: 0.5rem;
}
skill-badge::part(surface):hover {
  border-color: #38bdf8;
}`,
      pitfalls: [
        'Using `::part(a) .internal-child` is intentionally forbidden by the CSS spec—every styleable element must declare its own `part` attribute or `exportparts`',
        'Forgetting `:host { display: block; }` leaves custom elements defaulting to `display: inline`, breaking width/margin expectations'
      ],
      checklist: [
        'Declares `:host { display: ... }` explicitly inside Shadow DOM stylesheets',
        'Documents public `part` names and CSS custom properties as a versioned API'
      ]
    },
    {
      id: 'constructable-stylesheets-adoption',
      title: 'Zero-Duplication Component Styles via Constructable Stylesheets',
      subdomain: 'Web Components',
      difficulty: 'Advanced',
      summary: 'Share one parsed `CSSStyleSheet` instance across hundreds of Shadow DOM component instances via `shadowRoot.adoptedStyleSheets = [sharedSheet]` to eliminate duplicated `<style>` tag parsing overhead.',
      standards: ['CSSOM — Constructable StyleSheet Objects'],
      tags: ['adoptedStyleSheets', 'CSSStyleSheet', 'shadow-dom', 'memory'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Document/adoptedStyleSheets',
      lang: 'ts',
      code: `const sharedSheet = new CSSStyleSheet();
sharedSheet.replaceSync(':host { display: inline-flex; align-items: center; gap: 0.5rem; }');

class StatusChip extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.adoptedStyleSheets = [sharedSheet];
  }
}`,
      pitfalls: [
        'Injecting an inline `<style>` tag per custom element instance duplicates CSS parsing memory when 500 instances mount',
        'Using `@import` inside `replaceSync()` throws a NotAllowedError—use async `replace()` or bundle rules cleanly'
      ],
      checklist: [
        'Constructs `CSSStyleSheet` once at module scope and shares it across all instances',
        'Avoids `@import` rules inside `replaceSync()`'
      ]
    },
    {
      id: 'broadcast-channel-multi-tab-sync',
      title: 'Real-Time Multi-Tab UI State Sync with `BroadcastChannel`',
      subdomain: 'Modern Web Platform',
      difficulty: 'Intermediate',
      summary: 'Synchronize theme toggles, sign-out events, and saved favorites instantaneously across all open browser tabs of the same origin using the lightweight native `BroadcastChannel` API.',
      standards: ['HTML Living Standard — BroadcastChannel'],
      tags: ['BroadcastChannel', 'multi-tab', 'state-sync', 'web-api'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API',
      lang: 'ts',
      code: `const channel = new BroadcastChannel('app-ui-sync');
channel.onmessage = (event) => {
  if (event.data?.type === 'THEME_CHANGE') applyTheme(event.data.theme);
};
export function broadcastTheme(theme: 'dark' | 'light') {
  channel.postMessage({ type: 'THEME_CHANGE', theme });
}`,
      pitfalls: [
        'Re-broadcasting inside `onmessage` creates an infinite message ping-pong storm between open tabs',
        'Forgetting `channel.close()` on unmount leaks open message ports'
      ],
      checklist: [
        'Never re-emits messages received from `BroadcastChannel` back onto the channel',
        'Validates message payload shape before updating local React state'
      ]
    },
    {
      id: 'clipboard-api-graceful-fallback',
      title: 'Iframe-Safe Copy-to-Clipboard with Graceful Fallback & Live Confirmation',
      subdomain: 'Modern Web Platform',
      difficulty: 'Foundational',
      summary: 'Copy snippets and CLI commands via `navigator.clipboard.writeText()` wrapped in `try/catch` with an `execCommand("copy")` textarea fallback for sandboxed iframes, plus accessible "Copied" status feedback.',
      standards: ['W3C Clipboard API and Events'],
      tags: ['clipboard-api', 'iframe-safe', 'copy-button', 'feedback'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText',
      lang: 'ts',
      code: `export async function copySafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* fallback below for restricted iframes */ }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(ta);
  return ok;
}`,
      pitfalls: [
        'Calling `navigator.clipboard.writeText()` without `try/catch` throws unhandled `NotAllowedError` inside cross-origin preview iframes lacking `clipboard-write` permission',
        'Showing "Copied!" unconditionally even when the copy promise rejected misleads users'
      ],
      checklist: [
        'Only displays "Copied!" feedback when the copy helper resolves `true`',
        'Announces copy confirmation visibly and via `aria-live="polite"`'
      ]
    },
    {
      id: 'web-share-api-progressive-sharing',
      title: 'Native OS Share Sheet Integration (`navigator.share`)',
      subdomain: 'Modern Web Platform',
      difficulty: 'Foundational',
      summary: 'Invoke the operating system’s native share sheet on mobile and modern desktop browsers via `navigator.share()` inside a direct click gesture, falling back cleanly to a copy-link button when unsupported.',
      standards: ['W3C Web Share API'],
      tags: ['web-share', 'navigator-share', 'progressive-enhancement', 'mobile'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share',
      lang: 'ts',
      code: `export async function shareItem(title: string, url: string) {
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, url });
      return 'shared';
    } catch (err) {
      if ((err as Error).name === 'AbortError') return 'cancelled';
    }
  }
  await copySafely(url);
  return 'copied';
}`,
      pitfalls: [
        'Treating `AbortError` (user dismissed the OS share sheet) as an error toast annoys users',
        'Calling `navigator.share()` after an async fetch loses transient user activation and throws `NotAllowedError`'
      ],
      checklist: [
        'Ignores `AbortError` silently when users cancel the native share sheet',
        'Falls back smoothly to copy-link on desktop browsers without Web Share support'
      ]
    },
    {
      id: 'speculation-rules-instant-navigation',
      title: 'Near-Instant Page Navigations with Speculation Rules API',
      subdomain: 'Rendering Performance',
      difficulty: 'Advanced',
      summary: 'Prefetch or prerender high-probability next-page navigations conservatively on hover/pointerdown (`eagerness: "moderate"`) using `<script type="speculationrules">` while respecting Save-Data and avoiding state-mutating URLs.',
      standards: ['WICG Speculation Rules API'],
      tags: ['speculation-rules', 'prerender', 'prefetch', 'navigation-perf'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API',
      lang: 'html',
      code: `<script type="speculationrules">
{
  "prefetch": [{
    "where": {
      "and": [
        { "href_matches": "/*" },
        { "not": { "href_matches": "/logout*" } },
        { "not": { "selector_matches": "[data-no-prefetch]" } }
      ]
    },
    "eagerness": "moderate"
  }]
}
</script>`,
      pitfalls: [
        'Prerendering logout, checkout, or analytics-triggering URLs causes unintended side effects before the user clicks',
        'Using `eagerness: "immediate"` on every link in a 200-link directory wastes user bandwidth and server capacity'
      ],
      checklist: [
        'Excludes destructive/auth endpoints (`/logout`, `/delete`) via `"not"` match rules',
        'Uses `"moderate"` or `"conservative"` eagerness for directory links'
      ]
    },
    {
      id: 'url-search-params-shareable-state',
      title: 'Deep-Linkable Filter & View State via `URLSearchParams`',
      subdomain: 'Frontend Architecture',
      difficulty: 'Foundational',
      summary: 'Synchronize active search queries, category tabs, sort orders, and pagination with URL query parameters via `history.replaceState` so users can refresh, bookmark, or share exact filtered views.',
      standards: ['WHATWG URL Standard', 'History API'],
      tags: ['url-state', 'URLSearchParams', 'deep-linking', 'ux'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams',
      lang: 'ts',
      code: `export function syncFilterUrl(params: Record<string, string>) {
  const url = new URL(window.location.href);
  Object.entries(params).forEach(([k, v]) => (v ? url.searchParams.set(k, v) : url.searchParams.delete(k)));
  window.history.replaceState(null, '', url);
}`,
      pitfalls: [
        'Calling `history.pushState` on every keystroke inside a search box pollutes the browser Back button with 20 partial query entries—use `replaceState` for live typing',
        'Trusting URL parameters without validating against allowed enum values can break filters or select boxes'
      ],
      checklist: [
        'Uses `replaceState` for incremental typing and `pushState` for distinct view transitions',
        'Sanitizes and validates URL parameters against known filter options on mount'
      ]
    },
    {
      id: 'safe-dom-escaping-no-xss',
      title: 'XSS-Proof Dynamic Rendering & HTML Escaping Discipline',
      subdomain: 'Frontend Security',
      difficulty: 'Foundational',
      summary: 'Always prefer declarative React JSX text bindings and `textContent` over `innerHTML` or `dangerouslySetInnerHTML`, and escape `&`, `<`, `>`, `"`, and `\'` strictly whenever generating raw HTML strings.',
      standards: ['OWASP XSS Prevention Cheat Sheet'],
      tags: ['xss', 'security', 'escaping', 'textContent'],
      reference: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html',
      lang: 'ts',
      code: `export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}`,
      pitfalls: [
        'Interpolating unescaped catalog metadata or user search queries into template literals assigned to `element.innerHTML` creates immediate XSS vulnerabilities',
        'Allowing arbitrary user-supplied URLs into `<a href={url}>` without validating `https://` or `http://` permits `javascript:` script execution'
      ],
      checklist: [
        'Zero unescaped `innerHTML` or `dangerouslySetInnerHTML` bindings in application code',
        'Validates external link protocols (`https:` / `http:`) before rendering user-supplied URLs'
      ]
    },
    {
      id: 'abort-controller-race-free-fetching',
      title: 'Race-Condition-Free Typeahead & Async UI with `AbortController`',
      subdomain: 'Frontend Architecture',
      difficulty: 'Intermediate',
      summary: 'Cancel stale in-flight `fetch()` requests using `AbortController` inside `useEffect` cleanup so an older slow search response never overwrites newer search results.',
      standards: ['WHATWG Fetch Standard — AbortController'],
      tags: ['AbortController', 'race-condition', 'fetch', 'typeahead'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController',
      lang: 'ts',
      code: `useEffect(() => {
  const controller = new AbortController();
  fetch(\`/api/search?q=\${encodeURIComponent(query)}\`, { signal: controller.signal })
    .then((r) => r.json())
    .then(setResults)
    .catch((err) => { if (err.name !== 'AbortError') setError(err.message); });
  return () => controller.abort();
}, [query]);`,
      pitfalls: [
        'Treating intentional `AbortError` rejections as user-visible network error banners flashes red error alerts while typing',
        'Ignoring request cancellation allows a 900ms response for `"re"` to overwrite a 120ms response for `"react"`'
      ],
      checklist: [
        'Every parameter-dependent async effect cancels prior requests on change and unmount',
        'Silently ignores `AbortError` while surfacing genuine HTTP/network failures'
      ]
    },
    {
      id: 'virtualized-list-windowing',
      title: 'DOM-Budgeted List & Grid Virtualization for Large Datasets',
      subdomain: 'Rendering Performance',
      difficulty: 'Advanced',
      summary: 'Keep DOM node counts under ~1,500 elements for 1,000–100,000 row tables or logs by rendering only the visible viewport window plus overscan buffer, or using progressive pagination slices for searchable catalogs.',
      standards: ['Chrome DevTools — Avoid Excessive DOM Size'],
      tags: ['virtualization', 'windowing', 'dom-size', 'large-lists'],
      reference: 'https://developer.chrome.com/docs/lighthouse/performance/dom-size',
      lang: 'ts',
      code: `export function getVisibleSlice<T>(items: T[], scrollTop: number, rowH: number, viewH: number, overscan = 5) {
  const start = Math.max(0, Math.floor(scrollTop / rowH) - overscan);
  const end = Math.min(items.length, Math.ceil((scrollTop + viewH) / rowH) + overscan);
  return { start, end, visible: items.slice(start, end), offsetY: start * rowH };
}`,
      pitfalls: [
        'Mounting 2,000 rich cards simultaneously into the DOM freezes tab switching and bloats layout recalculations to 300ms+',
        'Virtualizing a short list of 20 items breaks browser `Ctrl+F` find-in-page unnecessarily'
      ],
      checklist: [
        'Sets `aria-rowcount` and `aria-rowindex` when virtualizing ARIA grids/tables',
        'Uses progressive pagination or virtualization whenever lists exceed ~100 rich cards'
      ]
    },
    {
      id: 'css-focus-within-composite-controls',
      title: 'Unified Composite Focus Rings with `:focus-within`',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Foundational',
      summary: 'Style multi-part controls (search bars with icon + input + clear button + shortcut hint) as one cohesive focused frame via `.search-bar:focus-within` while suppressing redundant inner input outlines cleanly.',
      standards: ['Selectors Level 4'],
      tags: ['focus-within', 'search-bar', 'composite-controls', 'focus-ring'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-within',
      lang: 'css',
      code: `.search-shell {
  border: 1px solid #334155;
  border-radius: 0.75rem;
}
.search-shell:focus-within {
  border-color: #38bdf8;
  box-shadow: 0 0 0 3px rgb(56 189 248 / 0.25);
}`,
      pitfalls: [
        'Removing `outline: none` on the inner input without a high-contrast `:focus-within` ring on the wrapper leaves keyboard users blind',
        'Applying `:focus-within` on a huge `<form>` lights up the whole page instead of the active field group'
      ],
      checklist: [
        'Composite focus ring satisfies WCAG 2.2 SC 2.4.11 (`>= 3:1` contrast against adjacent surface)',
        'Inner interactive buttons (like Clear) still retain distinct keyboard focus styling'
      ]
    },
    {
      id: 'css-user-valid-invalid-forms',
      title: 'Post-Interaction Native Validation Styling (`:user-invalid`)',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Foundational',
      summary: 'Style invalid inputs strictly after the user has interacted with them using `:user-invalid` and `:user-valid` instead of `:invalid`, eliminating premature red borders on freshly loaded empty forms.',
      standards: ['Selectors Level 4'],
      tags: ['user-invalid', 'form-validation', 'css-pseudo-class', 'ux'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/:user-invalid',
      lang: 'css',
      code: `input:user-invalid, select:user-invalid {
  border-color: #f87171;
  background-color: rgb(248 113 113 / 0.06);
}
input:user-valid {
  border-color: #34d399;
}`,
      pitfalls: [
        'Using `:invalid` flags every `required` field bright red the millisecond the page renders',
        'Relying on red border color alone without an adjacent text message fails color-blind users'
      ],
      checklist: [
        'Freshly loaded required inputs appear neutral until blurred or submitted',
        'Pairs `:user-invalid` visual styling with explicit `aria-describedby` error copy'
      ]
    },
    {
      id: 'css-field-sizing-content',
      title: 'Zero-JS Auto-Growing Inputs & Textareas (`field-sizing: content`)',
      subdomain: 'Modern Web Platform',
      difficulty: 'Intermediate',
      summary: 'Let `<textarea>` and `<input>` fields expand naturally to fit user text using `field-sizing: content` paired with sensible `min-height` and `max-height` bounds—replacing fragile scrollHeight JS hacks.',
      standards: ['CSS Basic User Interface Module Level 4'],
      tags: ['field-sizing', 'auto-grow', 'textarea', 'forms'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing',
      lang: 'css',
      code: `.auto-textarea {
  field-sizing: content;
  min-height: 4.5rem;
  max-height: 18rem;
  min-width: 12rem;
}`,
      pitfalls: [
        'Omitting `min-width` on an `<input>` with `field-sizing: content` collapses empty inputs to 1 character wide',
        'Omitting `max-height` allows pasted 500-line logs to push the submit button miles below the fold'
      ],
      checklist: [
        'Always declares both `min-height`/`min-width` and `max-height` guardrails',
        'Degrades gracefully to a normal scrollable textarea in browsers without `field-sizing`'
      ]
    },
    {
      id: 'contenteditable-plaintext-only',
      title: 'Safe Inline Editing with `contenteditable="plaintext-only"`',
      subdomain: 'Modern Web Platform',
      difficulty: 'Intermediate',
      summary: 'Prevent users from accidentally pasting bloated Microsoft Word HTML, random fonts, and nested spans into inline-editable titles by using `contenteditable="plaintext-only"` instead of `contenteditable="true"`.',
      standards: ['HTML Living Standard — contenteditable'],
      tags: ['contenteditable', 'plaintext-only', 'inline-editing', 'sanitization'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/contenteditable',
      lang: 'html',
      code: `<h2 contenteditable="plaintext-only" role="textbox" aria-label="Rename document" class="outline-none focus:ring-2 focus:ring-sky-400 rounded px-1">
  Quarterly API Review
</h2>`,
      pitfalls: [
        'Using `contenteditable="true"` allows rich-text HTML pastes that break CSS typography and introduce unexpected DOM trees',
        'Using `contenteditable` inside a React-controlled text node without suppressing hydration/reconciliation warnings causes cursor jumps'
      ],
      checklist: [
        'Trims newlines/whitespace on blur and validates max length cleanly',
        'Supports Enter to commit and Escape to cancel edits'
      ]
    },
    {
      id: 'css-overscroll-pull-to-refresh-control',
      title: 'Preventing Scroll Chaining in Modals & Drawers (`overscroll-behavior`)',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Foundational',
      summary: 'Stop scroll momentum inside modals, dropdown menus, and sidebars from leaking out to scroll the background document by applying `overscroll-behavior: contain` on every internal scrollable pane.',
      standards: ['CSS Overscroll Behavior Module Level 1'],
      tags: ['overscroll-behavior', 'scroll-chaining', 'modals', 'drawers'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior',
      lang: 'css',
      code: `.modal-scroll-body,
.sidebar-scroll-list {
  overflow-y: auto;
  overscroll-behavior: contain;
}`,
      pitfalls: [
        'Setting `overscroll-behavior-y: none` on `html` disables mobile browser pull-to-refresh everywhere, frustrating mobile users expecting refresh',
        'Using JS `touchmove` `preventDefault()` listeners to stop scroll chaining blocks compositor scrolling and hurts INP'
      ],
      checklist: [
        'Every scrollable modal body, drawer, and popover list sets `overscroll-behavior: contain`',
        'Never blocks native pull-to-refresh on standard scrolling pages unnecessarily'
      ]
    },
    {
      id: 'css-scroll-margin-sticky-anchors',
      title: 'Sticky-Header-Aware Hash & Focus Scrolling (`scroll-margin-top`)',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Foundational',
      summary: 'Ensure in-page `#anchor` jumps and keyboard `Tab` focus scrolls never tuck headings or inputs behind a fixed sticky navbar by setting `scroll-padding-top` on `html` and `scroll-margin-top` on targets.',
      standards: ['CSS Scroll Snap Module Level 1'],
      tags: ['scroll-margin-top', 'scroll-padding-top', 'sticky-header', 'focus'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-padding-top',
      lang: 'css',
      code: `html {
  scroll-padding-top: 5rem;
}
:target, section[id], h2[id], h3[id] {
  scroll-margin-top: 5rem;
}`,
      pitfalls: [
        'Clicking a Table of Contents anchor lands with the section heading hidden behind the 64px sticky navbar',
        'Failing WCAG 2.2 SC 2.4.11 (Focus Not Obscured) when tabbing upward into inputs tucked under a sticky header'
      ],
      checklist: [
        '`scroll-padding-top` exceeds the sticky navbar height by at least `16px`',
        'Verified both hash-link jumps and Shift+Tab reverse keyboard focus reveal elements cleanly'
      ]
    },
    {
      id: 'css-caret-color-selection-branding',
      title: 'High-Contrast Custom Caret & Text Selection Styling (`caret-color`, `::selection`)',
      subdomain: 'Modern CSS Color',
      difficulty: 'Foundational',
      summary: 'Ensure typing cursors and highlighted text ranges remain crisp and accessible against dark surfaces by styling `caret-color` and `::selection` with verified `>= 4.5:1` foreground contrast.',
      standards: ['CSS Pseudo-Elements Module Level 4', 'CSS Basic UI Level 4'],
      tags: ['caret-color', 'selection', 'dark-mode', 'contrast'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/::selection',
      lang: 'css',
      code: `input, textarea {
  caret-color: #38bdf8;
}
::selection {
  background-color: #0284c7;
  color: #ffffff;
}`,
      pitfalls: [
        'Setting a bright yellow or neon cyan `::selection` background while keeping white text makes highlighted code completely illegible',
        'Forgetting `caret-color` on dark inputs in some browsers leaves a near-black blinking cursor invisible against `#0f172a`'
      ],
      checklist: [
        '`::selection` foreground and background pass `>= 4.5:1` contrast',
        'Input carets are immediately visible in both dark and light themes'
      ]
    },
    {
      id: 'css-tabular-nums-data-alignment',
      title: 'Jitter-Free Live Counters & Price Columns (`font-variant-numeric: tabular-nums`)',
      subdomain: 'Typography Engineering',
      difficulty: 'Foundational',
      summary: 'Lock numeric glyphs to uniform character widths using `font-variant-numeric: tabular-nums` on timers, KPI counters, table numbers, and pagination badges so digits never wobble horizontally when updating.',
      standards: ['CSS Fonts Module Level 4'],
      tags: ['tabular-nums', 'typography', 'kpi', 'tables'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric',
      lang: 'css',
      code: `.kpi-value, .numeric-cell, .timer-readout {
  font-variant-numeric: tabular-nums lining-nums;
}`,
      pitfalls: [
        'Using proportional digits inside ticking benchmarks or right-aligned financial tables makes columns zigzag unevenly',
        'Switching entire tables to monospace font instead of `tabular-nums` degrades prose readability in adjacent text columns'
      ],
      checklist: [
        'Every right-aligned numeric table column, countdown, and metric uses `tabular-nums`',
        'Decimal points align vertically down financial and latency tables'
      ]
    },
    {
      id: 'css-object-view-box-art-framing',
      title: 'Non-Destructive Image Pan & Zoom Framing (`object-view-box`)',
      subdomain: 'Visual Effects Engineering',
      difficulty: 'Advanced',
      summary: 'Crop or zoom into specific regions of a single high-res diagram or screenshot purely in CSS via `object-view-box: inset(10% 20% 15% 5%)` without generating duplicate server-side image crops.',
      standards: ['CSS Images Module Level 5'],
      tags: ['object-view-box', 'image-cropping', 'css-images', 'art-direction'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/object-view-box',
      lang: 'css',
      code: `.diagram-zoom {
  object-fit: cover;
  object-view-box: inset(8% 12% 10% 12%);
}`,
      pitfalls: [
        'Relying on `object-view-box` alone without `object-fit: cover` and `object-position` fallback produces mismatched crops in unsupported browsers',
        'Sending a massive 4MB uncompressed image just to crop a tiny 200px corner wastes bandwidth'
      ],
      checklist: [
        'Pairs with `object-fit` and `object-position` fallback for broad browser compatibility',
        'Uses appropriately sized source images rather than shipping multi-megabyte assets'
      ]
    },
    {
      id: 'web-animations-api-interruptible',
      title: 'Controllable Programmatic Motion with the Web Animations API (WAAPI)',
      subdomain: 'Modern Web Platform',
      difficulty: 'Advanced',
      summary: 'Orchestrate cancelable, reversible, and speed-adjustable compositor animations in JavaScript using `element.animate()` (`playbackRate`, `.reverse()`, `.cancel()`, `.finished`) without third-party runtime bloat.',
      standards: ['W3C Web Animations Level 1'],
      tags: ['waapi', 'element-animate', 'animations', 'compositor'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API',
      lang: 'ts',
      code: `const anim = panel.animate(
  [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
  { duration: 200, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
);
await anim.finished;`,
      pitfalls: [
        'Leaving `fill: "forwards"` indefinitely without calling `anim.commitStyles()` + `anim.cancel()` keeps animations in memory and overrides later CSS class hover styles',
        'Forgetting to check `matchMedia("(prefers-reduced-motion: reduce)").matches` before calling `element.animate()`'
      ],
      checklist: [
        'Respects `prefers-reduced-motion` by setting `duration: 0` or skipping transforms',
        'Cancels in-flight animations cleanly when reversing direction mid-flight'
      ]
    },
    {
      id: 'css-scrollbar-styling-standard',
      title: 'Standards-Based Scrollbar Styling (`scrollbar-width` & `scrollbar-color`)',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Foundational',
      summary: 'Style scrollable code panes, sidebars, and modal bodies consistently across Chrome, Firefox, and Safari using standard `scrollbar-width: thin` and `scrollbar-color` instead of fragile non-standard `::-webkit-scrollbar` pseudo-elements.',
      standards: ['CSS Scrollbars Styling Module Level 1'],
      tags: ['scrollbar-color', 'scrollbar-width', 'scrollbars', 'cross-browser'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scrollbars_styling',
      lang: 'css',
      code: `.code-pane {
  scrollbar-width: thin;
  scrollbar-color: #334155 transparent;
}`,
      pitfalls: [
        'Setting `scrollbar-width: none` on primary overflow panels hides scrolling affordance from mouse-wheel and Windows trackpad users',
        'Combining `scrollbar-color` with `::-webkit-scrollbar` on the same element overrides the standard property inconsistently across Chromium versions'
      ],
      checklist: [
        'Preserves sufficient thumb contrast (`>= 3:1`) against the scroll track',
        'Never hides scrollbars on desktop panels that require drag-scrolling'
      ]
    },
    {
      id: 'css-text-underline-offset-ink',
      title: 'Crisp Link Underlines (`text-underline-offset` & `text-decoration-skip-ink`)',
      subdomain: 'Typography Engineering',
      difficulty: 'Foundational',
      summary: 'Improve inline link readability by offsetting underlines cleanly below descenders (`text-underline-offset: 0.2em; text-decoration-thickness: 1.5px; text-decoration-skip-ink: auto`) instead of using brittle `border-bottom` hacks.',
      standards: ['CSS Text Decoration Module Level 4'],
      tags: ['text-underline-offset', 'links', 'typography', 'readability'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/text-underline-offset',
      lang: 'css',
      code: `.prose a {
  text-decoration-line: underline;
  text-decoration-thickness: 1.5px;
  text-underline-offset: 0.22em;
  text-decoration-skip-ink: auto;
}`,
      pitfalls: [
        'Using `border-bottom` for inline link underlines breaks across multi-line wrapped links and slices straight through descenders (`g`, `j`, `p`, `y`)',
        'Removing underlines on body links completely without a 3:1 contrast difference against surrounding body text fails WCAG 2.2 SC 1.4.1'
      ],
      checklist: [
        'Uses native `text-underline-offset` and `text-decoration-thickness` for multi-line inline links',
        'Ensures inline links stay distinguishable without relying on color alone'
      ]
    },
    {
      id: 'css-inert-attribute-focus-blocking',
      title: 'Native Background Locking with the HTML `inert` Attribute',
      subdomain: 'Modern Web Platform',
      difficulty: 'Intermediate',
      summary: 'Block pointer clicks, keyboard Tab traversal, text selection, and assistive-technology browsing on obscured background content behind drawers or modals with a single standard `inert` attribute instead of custom focus-trap libraries.',
      standards: ['HTML Living Standard — inert attribute'],
      tags: ['inert', 'focus-trap', 'modals', 'accessibility'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert',
      lang: 'tsx',
      code: `<div id="app-shell" inert={isModalOpen || undefined}>
  {/* Background navigation and cards are completely non-interactive while modal is open */}
</div>`,
      pitfalls: [
        'Setting `inert` on an ancestor that ALSO contains the open modal locks the modal itself out of focus and clicks—always mount modals as siblings via Portal or `<dialog>`',
        'Passing `inert={false}` in older React 18 builds can render `inert="false"` as a truthy HTML boolean attribute—pass `inert={open || undefined}`'
      ],
      checklist: [
        'Keeps active modal/drawer outside the `inert` background container',
        'Verifies Tab key cannot escape into obscured page chrome while dialog is open'
      ]
    },
    {
      id: 'css-accent-outline-offset-focus',
      title: 'Two-Tone Accessible Focus Halos (`outline-offset` + `box-shadow`)',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Foundational',
      summary: 'Guarantee focus rings remain unmistakably visible on BOTH dark and light surfaces—including photographic cards and colored buttons—by pairing a dark inner gap with a bright outer `outline` via `outline-offset: 2px`.',
      standards: ['WCAG 2.2 SC 2.4.13 Focus Appearance'],
      tags: ['outline-offset', 'focus-ring', 'wcag-2-2', 'dual-contrast'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html',
      lang: 'css',
      code: `.interactive-control:focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px #090d16;
}`,
      pitfalls: [
        'Drawing a blue focus outline flush (`outline-offset: 0`) against a blue primary button makes focus nearly invisible',
        'Using `overflow: hidden` on a button’s tight parent container clips outer `outline-offset` rings'
      ],
      checklist: [
        'Focus ring stays clearly visible over both dark slate cards and bright sky-blue CTA buttons',
        'Parent containers leave `>= 4px` breathing room so focus rings are never clipped'
      ]
    },
    {
      id: 'web-crypto-random-uuid-keys',
      title: 'Collision-Free Client IDs with `crypto.randomUUID()`',
      subdomain: 'Modern Web Platform',
      difficulty: 'Foundational',
      summary: 'Generate cryptographically unique client IDs for toast notifications, unsaved draft rows, and optimistic mutations using built-in `crypto.randomUUID()` instead of `Math.random().toString(36)` or installing `uuid`.',
      standards: ['W3C Web Cryptography API'],
      tags: ['crypto-randomUUID', 'react-keys', 'zero-dependency', 'web-api'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID',
      lang: 'ts',
      code: `export function createToastId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return \`id-\${Date.now()}-\${Math.floor(Math.random() * 1e6)}\`;
}`,
      pitfalls: [
        'Calling `crypto.randomUUID()` inside JSX `key={crypto.randomUUID()}` during render forces React to unmount and remount the entire subtree on every keystroke—always generate IDs once when the item is created',
        'Assuming `crypto.randomUUID` exists on plain `http://` non-localhost LAN origins (it requires a Secure Context)—keep a safe fallback'
      ],
      checklist: [
        'Generates IDs once at item creation time, never inside the React render body',
        'Includes a clean fallback for non-secure local network test contexts'
      ]
    },
    {
      id: 'css-starting-style-entry-transitions',
      title: 'Pure-CSS Mount & Top-Layer Entry Transitions (`@starting-style`)',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Intermediate',
      summary: 'Animate newly inserted elements, `<dialog>` modals, and `[popover]` panels smoothly from `display: none` without JavaScript double-`requestAnimationFrame` hacks using `@starting-style` and `transition-behavior: allow-discrete`.',
      standards: ['CSS Transitions Level 2'],
      tags: ['starting-style', 'allow-discrete', 'dialog', 'entry-animation'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style',
      lang: 'css',
      code: `dialog[open] {
  opacity: 1;
  transform: scale(1);
  transition: opacity 180ms ease, transform 180ms ease, overlay 180ms allow-discrete, display 180ms allow-discrete;
}
@starting-style {
  dialog[open] { opacity: 0; transform: scale(0.96); }
}`,
      pitfalls: [
        'Placing `@starting-style` BEFORE the open state rule gets overridden by cascade order—always place `@starting-style` AFTER the target rule or nested inside it',
        'Omitting `overlay` and `display` with `allow-discrete` causes exit animations on `<dialog>` to vanish instantaneously'
      ],
      checklist: [
        'Places `@starting-style` after the active state declaration so cascade order works',
        'Zero JS `setTimeout` mount-class hacks needed for native `<dialog>`/`popover` animations'
      ]
    },
    {
      id: 'intl-formatters-locale-aware-ui',
      title: 'Zero-Bundle-Cost Locale Formatting with `Intl` APIs',
      subdomain: 'Internationalization',
      difficulty: 'Foundational',
      summary: 'Format currency, compact KPIs (`1.2K`), dates, relative timestamps (`3 hours ago`), and comma-separated lists natively with `Intl.NumberFormat`, `Intl.DateTimeFormat`, `Intl.RelativeTimeFormat`, and `Intl.ListFormat`.',
      standards: ['ECMA-402 Internationalization API'],
      tags: ['intl', 'i18n', 'formatting', 'zero-dependency'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl',
      lang: 'ts',
      code: `const compactFmt = new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 });
const listFmt = new Intl.ListFormat(undefined, { style: 'short', type: 'conjunction' });
export const formatCount = (n: number) => compactFmt.format(n);
export const formatList = (items: string[]) => listFmt.format(items);`,
      pitfalls: [
        'Instantiating `new Intl.NumberFormat()` inside a `.map()` loop over 500 rows wastes CPU—hoist or memoize formatter instances outside render loops',
        'Hardcoding `"$" + amount.toFixed(2)` breaks non-USD currencies, negative sign placement, and locale decimal separators'
      ],
      checklist: [
        'Reuses hoisted or cached `Intl.*` formatter instances for high-frequency lists',
        'Avoids shipping heavy 50KB+ date/number formatting libraries when native `Intl` suffices'
      ]
    },
    {
      id: 'code-splitting-route-lazy-suspense',
      title: 'Route & Heavy-Widget Code Splitting (`React.lazy` + `Suspense`)',
      subdomain: 'Rendering Performance',
      difficulty: 'Intermediate',
      summary: 'Keep the initial JavaScript bundle lean by lazy-loading heavy secondary views (interactive graphs, code editors, markdown previewers) with `React.lazy()` wrapped in a layout-matched `<Suspense>` skeleton.',
      standards: ['ECMAScript Dynamic import()', 'React Suspense'],
      tags: ['code-splitting', 'react-lazy', 'suspense', 'bundle-size'],
      reference: 'https://react.dev/reference/react/lazy',
      lang: 'tsx',
      code: `const KnowledgeGraphView = React.lazy(() =>
  import('./components/KnowledgeGraphView').then((m) => ({ default: m.KnowledgeGraphView }))
);
// Wrap in <Suspense fallback={<GraphSkeleton />}> inside the view switch`,
      pitfalls: [
        'Calling `React.lazy()` inside a component body instead of at module top-level recreates the lazy component on every render and unmounts state',
        'Splitting tiny 2KB components adds extra HTTP waterfalls that make navigation slower than bundling them'
      ],
      checklist: [
        'Declares `React.lazy()` imports strictly at top-level module scope',
        'Matches `<Suspense fallback>` dimensions to the loaded view to prevent CLS'
      ]
    },
    {
      id: 'css-custom-property-typed-houdini',
      title: 'Animatable Typed Tokens with CSS `@property`',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Advanced',
      summary: 'Register CSS custom properties with explicit types (`<color>`, `<percentage>`, `<angle>`) via `@property` so browsers can interpolate gradients, radial progress rings, and theme transitions smoothly and validate fallbacks.',
      standards: ['CSS Properties and Values API Level 1'],
      tags: ['at-property', 'houdini', 'custom-properties', 'gradients'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@property',
      lang: 'css',
      code: `@property --progress {
  syntax: '<percentage>';
  inherits: false;
  initial-value: 0%;
}
.ring-meter {
  background: conic-gradient(#38bdf8 var(--progress), #1e293b 0);
  transition: --progress 350ms ease;
}`,
      pitfalls: [
        'Omitting `inherits` or `initial-value` when `syntax` is not `*` invalidates the entire `@property` rule silently',
        'Setting `inherits: true` on a rapidly animated `--progress` variable forces style recalculation on every descendant node'
      ],
      checklist: [
        'Sets `inherits: false` on animated custom properties to keep style recalc scoped',
        'Provides a valid `initial-value` matching the declared `syntax` type'
      ]
    },
    {
      id: 'web-storage-quota-safe-persistence',
      title: 'Quota-Safe & Private-Mode-Safe `localStorage` Persistence',
      subdomain: 'Frontend Architecture',
      difficulty: 'Foundational',
      summary: 'Wrap `localStorage.getItem`/`setItem` in defensive `try/catch` helpers with schema version validation so Safari private browsing, sandboxed iframes, corrupted JSON, or quota limits never crash the app.',
      standards: ['HTML Living Standard — Web Storage API'],
      tags: ['localStorage', 'persistence', 'error-handling', 'resilience'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API',
      lang: 'ts',
      code: `export function readLocalJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}`,
      pitfalls: [
        'Calling `JSON.parse(localStorage.getItem(k)!)` without error handling white-screens returning users if a previous schema version stored incompatible data',
        'Storing sensitive auth tokens or PII inside `localStorage` exposes them to any XSS vector'
      ],
      checklist: [
        'All `localStorage` reads/writes handle `SecurityError`, `QuotaExceededError`, and malformed JSON cleanly',
        'Never stores secrets or sensitive credentials in `localStorage`'
      ]
    },
    {
      id: 'passive-event-listeners-scroll-perf',
      title: 'Zero-Jank Touch & Wheel Handling with Passive Event Listeners',
      subdomain: 'Rendering Performance',
      difficulty: 'Foundational',
      summary: 'Pass `{ passive: true }` to `scroll`, `wheel`, and `touchstart`/`touchmove` listeners whenever `preventDefault()` is not required so the browser compositor can scroll immediately without waiting on JavaScript.',
      standards: ['WHATWG DOM Standard — AddEventListenerOptions'],
      tags: ['passive-listeners', 'scroll-performance', 'compositor', 'touch'],
      reference: 'https://developer.chrome.com/docs/lighthouse/best-practices/uses-passive-event-listeners',
      lang: 'ts',
      code: `useEffect(() => {
  const onScroll = () => setElevated(window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
}, []);`,
      pitfalls: [
        'Attaching non-passive `wheel` or `touchmove` listeners on `window` stalls every scroll frame by waiting for the main thread to respond',
        'Calling `e.preventDefault()` inside a passive listener logs console warnings and has no effect'
      ],
      checklist: [
        'All read-only `scroll`, `wheel`, and `touch*` listeners specify `{ passive: true }`',
        'Prefer `IntersectionObserver` over `scroll` listeners whenever detecting sticky elevation or reveal'
      ]
    },
    {
      id: 'page-visibility-battery-friendly-ui',
      title: 'Battery-Friendly Polling & Animations via Page Visibility API',
      subdomain: 'Rendering Performance',
      difficulty: 'Intermediate',
      summary: 'Pause background intervals, live metric tickers, and `requestAnimationFrame` canvas loops when `document.hidden` becomes `true` via the `visibilitychange` event, resuming cleanly when the user returns.',
      standards: ['W3C Page Visibility Level 2'],
      tags: ['visibilitychange', 'battery', 'polling', 'performance'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API',
      lang: 'ts',
      code: `useEffect(() => {
  const onVis = () => {
    if (document.hidden) pauseLoop();
    else resumeLoop();
  };
  document.addEventListener('visibilitychange', onVis);
  return () => document.removeEventListener('visibilitychange', onVis);
}, []);`,
      pitfalls: [
        'Leaving 1-second `setInterval` polling running in 15 background browser tabs drains laptop batteries and triggers API rate limits',
        'Using `window.onblur` instead of `visibilitychange` pauses dashboards whenever the user clicks a second monitor while still watching the chart'
      ],
      checklist: [
        'Pauses expensive polling and WebGL/Canvas loops when `document.hidden === true`',
        'Triggers an immediate fresh sync when returning to a stale tab'
      ]
    },
    {
      id: 'preloading-critical-resources',
      title: 'Resource Hints Discipline (`preconnect`, `preload`, `modulepreload`)',
      subdomain: 'Core Web Vitals',
      difficulty: 'Intermediate',
      summary: 'Accelerate critical fonts, hero imagery, and API origins with targeted `<link rel="preconnect">` and `<link rel="preload">`, strictly capping hints to 2–4 above-the-fold essentials so they never starve main scripts.',
      standards: ['W3C Resource Hints Specification'],
      tags: ['preconnect', 'preload', 'resource-hints', 'lcp'],
      reference: 'https://web.dev/articles/preconnect-and-dns-prefetch',
      lang: 'html',
      code: `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="preload" as="image" href="/hero.webp" fetchpriority="high" />`,
      pitfalls: [
        'Adding 15 `<link rel="preload">` tags for below-the-fold images and secondary tabs causes bandwidth contention and makes LCP worse',
        'Forgetting `crossorigin` on `fonts.gstatic.com` preconnect opens an unused non-CORS connection while fonts open a second CORS connection'
      ],
      checklist: [
        'Limits `<link rel="preconnect">` to 2–3 critical third-party origins used above the fold',
        'Zero Chrome DevTools warnings about unused preloaded resources'
      ]
    },
    {
      id: 'css-grid-named-template-areas',
      title: 'Self-Documenting App Shells with `grid-template-areas`',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Foundational',
      summary: 'Define multi-region application shells (`header`, `sidebar`, `main`, `inspector`, `footer`) using visual ASCII `grid-template-areas` so responsive layout reorganizations take 4 readable lines instead of fragile column line numbers.',
      standards: ['CSS Grid Layout Module Level 1'],
      tags: ['grid-template-areas', 'app-shell', 'css-grid', 'maintainability'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-areas',
      lang: 'css',
      code: `.workspace-shell {
  display: grid;
  grid-template-columns: 16rem minmax(0, 1fr);
  grid-template-areas:
    "header header"
    "sidebar main";
}
.ws-main { grid-area: main; min-width: 0; }`,
      pitfalls: [
        'Using `1fr` instead of `minmax(0, 1fr)` on the main grid track allows wide `<pre>` code blocks to force the entire column wider than the viewport',
        'Creating non-rectangular L-shaped named areas invalidates the entire `grid-template-areas` declaration'
      ],
      checklist: [
        'Main content column uses `minmax(0, 1fr)` (and `min-width: 0` on children) so wide code blocks scroll internally',
        'All named areas form valid rectangles across every breakpoint'
      ]
    },
    {
      id: 'css-scroll-snap-precision-rails',
      title: 'Tactile Carousels & Horizontal Rails with CSS Scroll Snap',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Intermediate',
      summary: 'Build silky native touch- and trackpad-friendly horizontal card rails with `scroll-snap-type: x proximity` (or `mandatory`) and `scroll-padding-inline` so cards snap cleanly with zero JavaScript drag-physics jitter.',
      standards: ['CSS Scroll Snap Module Level 1'],
      tags: ['scroll-snap', 'carousel', 'horizontal-scroll', 'touch'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap',
      lang: 'css',
      code: `.card-rail {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scroll-padding-inline: 1rem;
}
.card-rail > article {
  scroll-snap-align: start;
  flex: 0 0 min(82vw, 22rem);
}`,
      pitfalls: [
        'Using `scroll-snap-type: y mandatory` on long-form text pages traps users if a section is taller than the viewport',
        'Omitting keyboard prev/next buttons on desktop carousels forces mouse-wheel users without horizontal trackpads to drag tiny scrollbars'
      ],
      checklist: [
        'Includes `scroll-padding-inline` matching container padding so snapped cards align cleanly with page margins',
        'Provides desktop Previous/Next controls alongside native touch/trackpad scrolling'
      ]
    },
    {
      id: 'css-grid-subgrid-alignment',
      title: 'Cross-Card Baseline Alignment with CSS `subgrid`',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Intermediate',
      summary: 'Align card titles, descriptions, tag strips, and action footers across every neighbor in a multi-column catalog row using `grid-template-rows: subgrid; grid-row: span 4;` regardless of differing title lengths.',
      standards: ['CSS Grid Layout Module Level 2'],
      tags: ['subgrid', 'css-grid', 'card-alignment', 'baseline'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid',
      lang: 'css',
      code: `.catalog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(19rem, 1fr));
  gap: 1.25rem;
}
.catalog-card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  row-gap: 0.5rem;
}`,
      pitfalls: [
        'Forgetting to set `grid-row: span N` matching the exact count of direct children inside each card collapses all children into one overlapping row',
        'Inheriting large parent `row-gap` unintentionally when forgetting to override `row-gap` on the subgrid card itself'
      ],
      checklist: [
        'Every card child count matches its `grid-row: span N` track count consistently',
        'Card footers and titles align cleanly along horizontal rows across varying description lengths'
      ]
    },
    {
      id: 'web-worker-offload-search-indexing',
      title: 'Off-Main-Thread Search & Parsing with Web Workers',
      subdomain: 'Rendering Performance',
      difficulty: 'Advanced',
      summary: 'Move heavy client-side fuzzy indexing, Markdown/AST parsing, or CSV imports over 10,000+ rows into a dedicated Web Worker so typing, scrolling, and hover states stay locked at 60fps.',
      standards: ['HTML Living Standard — Web Workers'],
      tags: ['web-workers', 'fuzzy-search', 'off-main-thread', 'inp'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers',
      lang: 'ts',
      code: `const worker = new Worker(new URL('./search.worker.ts', import.meta.url), { type: 'module' });
worker.postMessage({ type: 'query', term, requestId });
worker.onmessage = (e) => {
  if (e.data.requestId === latestRequestId) setResults(e.data.hits);
};`,
      pitfalls: [
        'Posting a 10MB JSON object via `postMessage()` on every keystroke spends more time in structured cloning than searching—load the index once inside the worker and only pass query strings',
        'Forgetting `requestId` guards lets an older worker response overwrite a newer query'
      ],
      checklist: [
        'Keeps large datasets resident inside the worker and passes only compact query/ID messages',
        'Terminates worker cleanly (`worker.terminate()`) on unmount'
      ]
    },
    {
      id: 'aria-live-region-status-architecture',
      title: 'Single Persistent Live Region Pattern for SPA Announcements',
      subdomain: 'Frontend Architecture',
      difficulty: 'Intermediate',
      summary: 'Mount one persistent `role="status" aria-live="polite" aria-atomic="true"` announcer node in the app shell and update its text content cleanly on filter counts, copy confirmations, and route changes so screen readers never drop announcements.',
      standards: ['WAI-ARIA 1.2 Live Regions'],
      tags: ['aria-live', 'spa-announcer', 'accessibility', 'react'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions',
      lang: 'tsx',
      code: `export function LiveAnnouncer({ message }: { message: string }) {
  return (
    <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
      {message}
    </div>
  );
}`,
      pitfalls: [
        'Conditionally mounting `<div aria-live="polite">{msg}</div>` only when `msg` is truthy causes NVDA and VoiceOver to miss the announcement completely—the container must exist in the DOM BEFORE its text updates',
        'Using `aria-live="assertive"` for routine filter count updates interrupts screen readers aggressively'
      ],
      checklist: [
        'Live region element stays permanently mounted in the DOM',
        'Uses `polite` for routine status updates and `assertive` strictly for urgent errors'
      ]
    },
    {
      id: 'structured-clone-immutable-state',
      title: 'Safe Deep State Cloning with Native `structuredClone()`',
      subdomain: 'Frontend Architecture',
      difficulty: 'Foundational',
      summary: 'Create deep immutable snapshots for undo/redo history stacks, form draft resets, and playground config editors using built-in `structuredClone()` without `JSON.parse(JSON.stringify())` data loss or lodash bloat.',
      standards: ['HTML Living Standard — Structured Clone Algorithm'],
      tags: ['structuredClone', 'immutability', 'undo-redo', 'forms'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone',
      lang: 'ts',
      code: `export function pushHistory<T>(stack: T[], current: T, max = 30): T[] {
  const snapshot = structuredClone(current);
  return [...stack.slice(-(max - 1)), snapshot];
}`,
      pitfalls: [
        'Passing objects containing functions, DOM nodes, or React elements into `structuredClone()` throws `DataCloneError`—clone pure serializable state data only',
        'Mutating nested arrays inside React state without cloning breaks shallow equality checks and hides re-renders'
      ],
      checklist: [
        'Separates serializable UI draft state from class instances/callbacks before cloning',
        'Caps undo/redo snapshot stacks to a bounded length (e.g., 30–50 entries)'
      ]
    },
    {
      id: 'css-accent-focus-high-contrast-forced-colors',
      title: 'Windows High Contrast & Forced Colors Resilience (`forced-colors`)',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Intermediate',
      summary: 'Ensure custom buttons, focus rings, toggle switches, and SVG icons remain unmistakably visible when OS `forced-colors: active` strips background fills and box-shadows by using transparent `1px solid transparent` borders and system keywords.',
      standards: ['CSS Color Adjustment Module Level 1', 'WCAG 2.2 SC 1.4.11'],
      tags: ['forced-colors', 'high-contrast', 'system-colors', 'accessibility'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors',
      lang: 'css',
      code: `.pill-button {
  border: 1px solid transparent; /* becomes visible system border in Forced Colors mode */
}
.pill-button:focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: 2px;
}
@media (forced-colors: active) {
  .status-dot { forced-color-adjust: none; background: CanvasText; }
}`,
      pitfalls: [
        'Relying solely on `box-shadow` for focus outlines or button boundaries makes controls disappear completely in Windows High Contrast Mode because forced colors strips `box-shadow`',
        'Applying `forced-color-adjust: none` globally defeats the user’s accessibility preference'
      ],
      checklist: [
        'Every interactive button/card uses a real `border` (even `transparent`) and native `outline` for focus',
        'Tested in Chrome DevTools Rendering panel with `Emulate CSS media feature forced-colors: active`'
      ]
    },
    {
      id: 'css-scroll-driven-reading-progress',
      title: 'Zero-JS Compositor Scroll Progress Bars (`animation-timeline: scroll()`)',
      subdomain: 'Visual Effects Engineering',
      difficulty: 'Advanced',
      summary: 'Drive documentation reading progress indicators and subtle sticky header elevation purely on the GPU compositor using `animation-timeline: scroll(root)` wrapped inside `@supports (animation-timeline: scroll())` and motion checks.',
      standards: ['CSS Scroll-Driven Animations Level 1'],
      tags: ['scroll-driven-animations', 'animation-timeline', 'compositor', 'zero-js'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline',
      lang: 'css',
      code: `@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .reading-progress {
      transform-origin: left center;
      animation: grow-x linear both;
      animation-timeline: scroll(root block);
    }
    @keyframes grow-x { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  }
}`,
      pitfalls: [
        'Animating `width: 0%` to `100%` instead of `transform: scaleX()` forces layout recalculation on every scroll frame',
        'Omitting `@media (prefers-reduced-motion: no-preference)` animates scroll-linked motion for vestibular-sensitive users'
      ],
      checklist: [
        'Animates strictly GPU-composited `transform` or `opacity` properties',
        'Feature-gated with `@supports (animation-timeline: scroll())` and reduced-motion guard'
      ]
    },
    {
      id: 'typescript-discriminated-union-ui-states',
      title: 'Impossible-State-Proof Async UI with Discriminated Unions',
      subdomain: 'Frontend Architecture',
      difficulty: 'Foundational',
      summary: 'Model async view states as a TypeScript discriminated union (`idle | loading | error | success`) instead of 4 independent booleans (`isLoading`, `isError`, `data`, `error`) so contradictory states like showing both a spinner and an error banner are compile-time impossible.',
      standards: ['TypeScript Handbook — Narrowing & Discriminated Unions'],
      tags: ['typescript', 'state-machines', 'discriminated-unions', 'async-ui'],
      reference: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions',
      lang: 'ts',
      code: `export type AsyncViewState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; data: T };`,
      pitfalls: [
        'Tracking separate `isLoading` and `error` flags routinely forgets to clear `error` on retry or forgets to clear `isLoading` in `catch` blocks',
        'Using `data?: T` forces defensive optional chaining everywhere even after the success branch is verified'
      ],
      checklist: [
        'Exhaustive `switch (state.status)` handles loading, error, empty, and ready states explicitly',
        'Impossible combinations (e.g., `loading` + `error` simultaneously) cannot compile'
      ]
    },
    {
      id: 'css-prefers-contrast-more',
      title: 'Enhanced Contrast Theme Support (`prefers-contrast: more`)',
      subdomain: 'Modern CSS Color',
      difficulty: 'Intermediate',
      summary: 'Respond automatically to macOS/iOS/Windows "Increase Contrast" OS settings via `@media (prefers-contrast: more)` by raising subtle border opacity, darkening muted backgrounds, and bumping secondary text toward AAA 7:1 contrast.',
      standards: ['CSS Media Queries Level 5', 'WCAG 2.2 AAA SC 1.4.6'],
      tags: ['prefers-contrast', 'aaa-contrast', 'accessibility', 'tokens'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast',
      lang: 'css',
      code: `:root {
  --border-subtle: #1e293b;
  --text-muted: #94a3b8;
}
@media (prefers-contrast: more) {
  :root {
    --border-subtle: #64748b;
    --text-muted: #e2e8f0;
  }
}`,
      pitfalls: [
        'Relying on whisper-thin `border-white/5` dividers leaves cards visually indistinguishable for users with low vision or bright glare',
        'Hardcoding hex values directly on every component instead of semantic CSS variables prevents global contrast escalation'
      ],
      checklist: [
        'Border and muted-text tokens escalate cleanly under `@media (prefers-contrast: more)`',
        'Removes translucent glass blur in `prefers-contrast: more` mode in favor of crisp opaque surfaces'
      ]
    },
    {
      id: 'css-touch-callout-user-select',
      title: 'Intentional Text Selection Boundaries (`user-select`)',
      subdomain: 'Modern CSS Architecture',
      difficulty: 'Foundational',
      summary: 'Apply `user-select: none` selectively to drag handles, icon buttons, and interactive tabs so double-clicking controls never highlights ugly random chrome—while keeping code blocks, error messages, IDs, and docs 100% selectable.',
      standards: ['CSS Basic User Interface Module Level 4'],
      tags: ['user-select', 'copy-paste', 'micro-polish', 'ux'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/user-select',
      lang: 'css',
      code: `.drag-handle, .tab-trigger, .stepper-btn {
  user-select: none;
}
.copyable-id, pre code {
  user-select: text;
}
.one-click-token {
  user-select: all;
}`,
      pitfalls: [
        'Setting `user-select: none` globally on `body` prevents users from copying error messages, order numbers, or quotes to search or share with support',
        'Applying `user-select: all` to multi-line code blocks prevents users from selecting a single line'
      ],
      checklist: [
        'All prose, tables, error codes, and IDs remain freely selectable',
        'Uses `user-select: all` sparingly on short single-token strings like API slugs or CLI commands'
      ]
    }
  ]
};
