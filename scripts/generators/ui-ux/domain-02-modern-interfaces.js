// Domain 02: Modern Interfaces & Production UI Component Patterns (60 authentic skills)
module.exports = {
  id: '02-modern-interfaces',
  label: 'Modern Interfaces',
  description: 'Production UI component patterns: bento layouts, command palettes, virtualized tables, dialogs, drawers, empty states, dashboards, and forms.',
  skills: [
    {
      id: 'bento-grid-layout',
      title: 'Bento Grid Modular Feature Layout',
      subdomain: 'Layout Patterns',
      difficulty: 'Intermediate',
      summary: 'Compose asymmetric multi-span CSS Grid tiles (`col-span`, `row-span`) with uniform gutter and corner-radius harmony for feature showcases and overview dashboards.',
      standards: ['CSS Grid Level 2'],
      tags: ['bento', 'css-grid', 'dashboard', 'modular'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout',
      lang: 'css',
      code: `.bento {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-auto-flow: dense;
  gap: 1rem;
}
.bento-hero { grid-column: span 8; grid-row: span 2; }
.bento-side { grid-column: span 4; }
@media (max-width: 900px) { .bento-hero, .bento-side { grid-column: 1 / -1; grid-row: auto; } }`,
      pitfalls: [
        'Using `grid-auto-flow: dense` can diverge visual order from DOM tab order—only reorder non-sequential showcase cards',
        'Packing 12 dense paragraphs into bento tiles defeats their scannable visual rhythm'
      ],
      checklist: [
        'All bento tiles collapse into a logical single-column stack on mobile viewports',
        'Visual tab order remains coherent for keyboard navigation'
      ]
    },
    {
      id: 'command-palette-cmdk',
      title: 'Command Palette (Cmd+K / Ctrl+K)',
      subdomain: 'Navigation Patterns',
      difficulty: 'Intermediate',
      summary: 'Provide a fast, keyboard-first search and action overlay with instant fuzzy/token ranking, arrow-key traversal, Enter execution, and Escape dismissal.',
      standards: ['WAI-ARIA Combobox / Dialog'],
      tags: ['command-palette', 'cmdk', 'search', 'keyboard'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/combobox/',
      lang: 'tsx',
      code: `useEffect(() => {
  const onKey = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      setOpen((v) => !v);
    }
  };
  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
}, []);`,
      pitfalls: [
        'Attaching duplicate `Cmd+K` listeners in both parent and modal components causes open/close toggle conflicts',
        'Forgetting to reset search query and active index when reopening leaves stale selections'
      ],
      checklist: [
        'Input auto-focuses on open and restores focus to trigger on close',
        'ArrowUp, ArrowDown, Enter, Escape, and backdrop click all work deterministically'
      ]
    },
    {
      id: 'master-detail-split-view',
      title: 'Master-Detail Split Workspace',
      subdomain: 'Layout Patterns',
      difficulty: 'Intermediate',
      summary: 'Display a scrollable index rail beside a live detail inspector on desktop while seamlessly transitioning to single-pane drill-down on mobile.',
      standards: ['Responsive Layout Patterns', 'Apple HIG'],
      tags: ['master-detail', 'split-view', 'inbox', 'inspector'],
      reference: 'https://developer.apple.com/design/human-interface-guidelines/split-views',
      lang: 'css',
      code: `.master-detail {
  display: grid;
  grid-template-columns: minmax(280px, 340px) minmax(0, 1fr);
  height: calc(100dvh - 4rem);
}
.master-pane, .detail-pane { overflow-y: auto; }`,
      pitfalls: [
        'Scrolling the entire document instead of independent panes loses the user’s position in the master list',
        'Leaving the detail pane completely blank on desktop before selection feels broken—preselect the first item or show a clear overview'
      ],
      checklist: [
        'Selected master item stays clearly highlighted with `aria-current="true"`',
        'Mobile view provides an explicit Back button from detail to master list'
      ]
    },
    {
      id: 'collapsible-sidebar-rail',
      title: 'Collapsible Navigation Sidebar & Icon Rail',
      subdomain: 'Navigation Patterns',
      difficulty: 'Intermediate',
      summary: 'Offer an expandable desktop sidebar with persisted collapsed rail preference, tooltip labels in collapsed mode, and an off-canvas drawer on mobile.',
      standards: ['WAI-ARIA Navigation Landmark'],
      tags: ['sidebar', 'navigation', 'rail', 'drawer'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/navigation.html',
      lang: 'css',
      code: `.app-shell {
  display: grid;
  grid-template-columns: var(--sidebar-w, 240px) minmax(0, 1fr);
  transition: grid-template-columns 180ms ease;
}
.app-shell[data-collapsed="true"] { --sidebar-w: 64px; }`,
      pitfalls: [
        'Hiding sidebar text without adding tooltips and accessible names leaves collapsed icons indecipherable',
        'Forgetting `aria-expanded` on the collapse toggle breaks screen reader state announcements'
      ],
      checklist: [
        'Collapsed icons retain `aria-label` and visible hover/focus tooltip labels',
        'Sidebar state persists across page reloads via `localStorage`'
      ]
    },
    {
      id: 'sticky-column-data-table',
      title: 'Data Table with Sticky Header & Frozen Lead Column',
      subdomain: 'Data Display',
      difficulty: 'Intermediate',
      summary: 'Keep column headers and the identifying lead column visible while scrolling wide financial or analytics tables horizontally and vertically.',
      standards: ['HTML Tables', 'CSS Position Sticky'],
      tags: ['data-table', 'sticky-header', 'frozen-column', 'scroll'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/position',
      lang: 'css',
      code: `.table-scroll { overflow: auto; max-height: 70vh; }
.table-scroll thead th { position: sticky; top: 0; z-index: 2; background: var(--surface-1); }
.table-scroll th:first-child, .table-scroll td:first-child {
  position: sticky; left: 0; z-index: 1; background: var(--surface-0);
}
.table-scroll thead th:first-child { z-index: 3; }`,
      pitfalls: [
        'Using transparent backgrounds on sticky cells makes scrolling rows bleed visibly underneath headers',
        'Applying `overflow: hidden` to an ancestor breaks `position: sticky` completely'
      ],
      checklist: [
        'Top-left corner header uses higher z-index than both sticky header row and sticky first column',
        'Horizontal scroll wrapper has `tabindex="0"` and an accessible region label for keyboard scrolling'
      ]
    },
    {
      id: 'faceted-filter-bar',
      title: 'Faceted Search & Multi-Attribute Filter Bar',
      subdomain: 'Search & Filtering',
      difficulty: 'Intermediate',
      summary: 'Combine instant keyword search with discrete facet filters, live item counts per option, active filter summary, and one-click Reset.',
      standards: ['Information Architecture', 'NN/g'],
      tags: ['faceted-search', 'filters', 'catalog', 'counts'],
      reference: 'https://www.nngroup.com/articles/filters-vs-facets/',
      lang: 'tsx',
      code: `<div className="flex flex-wrap items-center gap-2">
  {activeFilters.map((f) => (
    <button key={f.key} type="button" onClick={() => removeFilter(f.key)}
      aria-label={\`Remove \${f.label} filter\`} className="px-2.5 py-1 rounded-md text-xs bg-sky-500/15 text-sky-300">
      {f.label} ×
    </button>
  ))}
  {activeFilters.length > 0 && <button type="button" onClick={resetAll}>Clear all</button>}
</div>`,
      pitfalls: [
        'Allowing filter combinations that dead-end on 0 items without providing a prominent one-click Reset button',
        'Hiding live matching counts forces users to guess how many results remain'
      ],
      checklist: [
        'Every active filter can be cleared individually or reset all at once',
        'Result count updates live as users type or toggle facets'
      ]
    },
    {
      id: 'skeleton-loading-screens',
      title: 'Content-Shaped Skeleton Loading Placeholders',
      subdomain: 'Loading & Empty States',
      difficulty: 'Foundational',
      summary: 'Render layout-matched skeleton wireframes that mirror the exact dimensions of incoming cards or rows to eliminate CLS and reduce wait anxiety.',
      standards: ['Core Web Vitals CLS', 'WAI-ARIA'],
      tags: ['skeleton', 'loading', 'cls', 'perceived-speed'],
      reference: 'https://web.dev/articles/cls',
      lang: 'html',
      code: `<div role="status" aria-busy="true" aria-label="Loading skills" class="space-y-3">
  <div class="h-5 w-2/3 rounded bg-slate-800 animate-pulse"></div>
  <div class="h-4 w-full rounded bg-slate-800/80 animate-pulse"></div>
  <div class="h-4 w-4/5 rounded bg-slate-800/80 animate-pulse"></div>
</div>`,
      pitfalls: [
        'Animating background gradients with expensive `background-position` repaints on 30 cards at once instead of subtle opacity pulse',
        'Using arbitrary skeleton heights that cause massive layout jumps when real content arrives'
      ],
      checklist: [
        'Skeleton blocks mirror real component height and aspect ratios closely',
        'Animation respects `prefers-reduced-motion: reduce`'
      ]
    },
    {
      id: 'actionable-empty-states',
      title: 'Actionable Empty States (First-Use, Zero-Search, Error)',
      subdomain: 'Loading & Empty States',
      difficulty: 'Foundational',
      summary: 'Differentiate first-time onboarding empty states from zero-search-results states and always provide a concrete next action.',
      standards: ['Material Design 3', 'NN/g'],
      tags: ['empty-state', 'zero-results', 'onboarding', 'ux-writing'],
      reference: 'https://www.nngroup.com/articles/empty-state-interface-design/',
      lang: 'tsx',
      code: `<div className="rounded-xl border border-slate-800 bg-slate-900/60 p-10 text-center space-y-3">
  <h3 className="text-base font-semibold text-white">No skills match &ldquo;{query}&rdquo;</h3>
  <p className="text-sm text-slate-400">Try a broader keyword or reset your domain and difficulty filters.</p>
  <button type="button" onClick={onReset} className="px-4 py-2 rounded-lg bg-sky-500 text-white text-xs font-semibold">
    Reset Filters
  </button>
</div>`,
      pitfalls: [
        'Rendering a blank white void when an array is empty makes the app look crashed',
        'Showing a "Create first item" CTA when the list is only empty because of an active search filter'
      ],
      checklist: [
        'First-use empty state explains value and provides a primary creation or import CTA',
        'Zero-filter-results empty state names the active query and offers a one-click Reset button'
      ]
    },
    {
      id: 'toast-vs-inline-notifications',
      title: 'Toast Notifications vs Inline Feedback Architecture',
      subdomain: 'Feedback & Overlays',
      difficulty: 'Intermediate',
      summary: 'Reserve auto-dismissing toasts for brief non-critical confirmations (with Undo when destructive) and keep validation/critical errors inline.',
      standards: ['WCAG 2.2 SC 2.2.1', 'WAI-ARIA Live Regions'],
      tags: ['toast', 'notifications', 'inline-feedback', 'aria-live'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/alert/',
      lang: 'tsx',
      code: `<div aria-live="polite" aria-atomic="true" className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
  {toasts.map((t) => (
    <div key={t.id} role="status" className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 shadow-xl">
      <span className="text-sm text-slate-100">{t.message}</span>
      <button type="button" onClick={() => dismiss(t.id)} aria-label="Dismiss notification">×</button>
    </div>
  ))}
</div>`,
      pitfalls: [
        'Putting critical multi-line form errors into a 3-second disappearing toast forces users to scramble to read before it vanishes',
        'Auto-dismissing toasts that contain interactive Undo buttons without pausing timer on hover/focus'
      ],
      checklist: [
        'Toasts pause auto-dismiss while hovered or keyboard-focused',
        'Critical failures and field validation errors always persist inline near the source'
      ]
    },
    {
      id: 'modal-vs-drawer-vs-popover',
      title: 'Overlay Selection: Modal Dialog vs Side Drawer vs Popover',
      subdomain: 'Feedback & Overlays',
      difficulty: 'Intermediate',
      summary: 'Use modal dialogs for focused blocking decisions, slide-over drawers for contextual secondary editing/inspection, and light-dismiss popovers for quick menus.',
      standards: ['WAI-ARIA Dialog APG', 'HTML Popover API'],
      tags: ['modal', 'drawer', 'popover', 'overlays'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/',
      lang: 'html',
      code: `<!-- Native light-dismiss popover for non-blocking quick controls -->
<button popovertarget="filter-menu">Filter options</button>
<div id="filter-menu" popover class="rounded-xl border border-slate-700 bg-slate-900 p-4 shadow-2xl">
  ...
</div>`,
      pitfalls: [
        'Stacking a modal on top of another modal traps users in disorienting nested backdrop layers',
        'Putting long multi-section forms inside tiny centered modals instead of a dedicated route or spacious drawer'
      ],
      checklist: [
        'Only one modal overlay is open at any moment',
        'All overlays dismiss cleanly via Escape key, backdrop click, and an explicit Close button'
      ]
    },
    {
      id: 'mobile-bottom-sheet',
      title: 'Mobile Bottom Sheet Drawer Pattern',
      subdomain: 'Feedback & Overlays',
      difficulty: 'Intermediate',
      summary: 'Present mobile menus, filter selectors, and share actions in a thumb-reachable bottom sheet with a drag handle, rounded top corners, and safe-area padding.',
      standards: ['Material Design 3 Bottom Sheets', 'Apple HIG Sheets'],
      tags: ['bottom-sheet', 'mobile-ui', 'drawer', 'thumb-zone'],
      reference: 'https://m3.material.io/components/bottom-sheets/overview',
      lang: 'css',
      code: `.bottom-sheet {
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  max-height: 85dvh;
  border-radius: 1.25rem 1.25rem 0 0;
  padding-bottom: max(1rem, env(safe-area-inset-bottom));
  overflow-y: auto;
  overscroll-behavior: contain;
}`,
      pitfalls: [
        'Forgetting `overscroll-behavior: contain` causes background page scroll chaining when scrolling inside the sheet',
        'Omitting a visible Close button for users who cannot perform swipe-down gestures'
      ],
      checklist: [
        'Bottom sheet caps height at <= 85dvh so top backdrop tap-to-close remains reachable',
        'Bottom padding honors `env(safe-area-inset-bottom)` on gesture-bar phones'
      ]
    },
    {
      id: 'multi-step-wizard-stepper',
      title: 'Multi-Step Wizard & Progress Stepper',
      subdomain: 'Forms & Workflows',
      difficulty: 'Intermediate',
      summary: 'Split complex onboarding or checkout tasks into logical steps with clear progress state, Back/Next preservation, and per-step validation.',
      standards: ['WAI-ARIA', 'Form UX'],
      tags: ['wizard', 'stepper', 'multi-step', 'forms'],
      reference: 'https://www.nngroup.com/articles/wizards/',
      lang: 'tsx',
      code: `<nav aria-label="Setup steps">
  <ol className="flex items-center gap-4">
    {steps.map((s, idx) => (
      <li key={s.id} aria-current={idx === current ? 'step' : undefined}>
        <span className="font-mono text-xs">{idx < current ? '✓' : idx + 1}</span> {s.label}
      </li>
    ))}
  </ol>
</nav>`,
      pitfalls: [
        'Wiping previously entered fields when the user clicks Back to revise an earlier step',
        'Moving focus nowhere on step transition instead of shifting focus to the new step heading'
      ],
      checklist: [
        'Going Back preserves every entered value cleanly',
        'Completed steps allow direct review before final submission'
      ]
    },
    {
      id: 'inline-click-to-edit',
      title: 'Inline Click-to-Edit Fields',
      subdomain: 'Forms & Workflows',
      difficulty: 'Intermediate',
      summary: 'Allow rapid editing of titles, notes, or table cells directly in place with Enter to save, Escape to revert, and blur commit.',
      standards: ['Enterprise UX', 'Keyboard Accessibility'],
      tags: ['inline-edit', 'rename', 'tables', 'productivity'],
      reference: 'https://www.nngroup.com/articles/inline-editing/',
      lang: 'tsx',
      code: `<input
  value={draft}
  onChange={(e) => setDraft(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === 'Enter') commit(draft);
    if (e.key === 'Escape') { setDraft(initial); cancel(); }
  }}
  onBlur={() => commit(draft)}
/>`,
      pitfalls: [
        'Giving zero hover/edit icon affordance so users never discover that text is editable',
        'Failing to cancel cleanly on Escape leaves accidental half-typed edits saved'
      ],
      checklist: [
        'Enter commits, Escape reverts to previous value, and keyboard users can activate edit via a focusable button',
        'Input width preserves surrounding layout geometry without jumping neighboring elements'
      ]
    },
    {
      id: 'combobox-autocomplete',
      title: 'Accessible Combobox & Autocomplete Input',
      subdomain: 'Forms & Workflows',
      difficulty: 'Advanced',
      summary: 'Build searchable select inputs with `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`, and highlighted substring matches.',
      standards: ['WAI-ARIA APG Combobox'],
      tags: ['combobox', 'autocomplete', 'select', 'aria'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/combobox/',
      lang: 'html',
      code: `<input role="combobox" aria-autocomplete="list" aria-expanded="true"
  aria-controls="country-listbox" aria-activedescendant="opt-us" />
<ul id="country-listbox" role="listbox">
  <li id="opt-us" role="option" aria-selected="true">United States</li>
  <li id="opt-uk" role="option" aria-selected="false">United Kingdom</li>
</ul>`,
      pitfalls: [
        'Stealing focus away from the text input onto `<li>` items prevents users from continuing to type',
        'Closing the dropdown on `blur` before `click` fires on an option causes clicks to silently fail (use `onMouseDown` preventDefault or pointer tracking)'
      ],
      checklist: [
        'Focus stays on the input while ArrowUp/ArrowDown updates `aria-activedescendant`',
        'Empty match state announces "No options found" inside the listbox'
      ]
    },
    {
      id: 'multi-select-tag-input',
      title: 'Multi-Select Chip / Token Input',
      subdomain: 'Forms & Workflows',
      difficulty: 'Intermediate',
      summary: 'Let users pick or enter multiple tags/recipients inside one composite field with removable chips, Backspace deletion, and duplicate prevention.',
      standards: ['Form UX', 'WAI-ARIA'],
      tags: ['tag-input', 'multi-select', 'chips', 'tokens'],
      reference: 'https://m3.material.io/components/chips/overview',
      lang: 'tsx',
      code: `const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
    removeTag(tags[tags.length - 1]);
  }
  if (e.key === 'Enter' && inputValue.trim()) {
    e.preventDefault();
    addUniqueTag(inputValue.trim());
  }
};`,
      pitfalls: [
        'Allowing 20 tags to overflow horizontally out of the input box instead of wrapping cleanly',
        'Leaving chip remove `×` buttons without `aria-label="Remove <tag>"`'
      ],
      checklist: [
        'Selected chips wrap gracefully within the input border container',
        'Every chip remove button has a descriptive `aria-label` and keyboard reachability'
      ]
    },
    {
      id: 'otp-segmented-input',
      title: 'One-Time Passcode (OTP) Segmented Input',
      subdomain: 'Forms & Workflows',
      difficulty: 'Intermediate',
      summary: 'Support 6-digit verification codes with `autocomplete="one-time-code"`, `inputmode="numeric"`, auto-advance, Backspace retreat, and full-code paste handling.',
      standards: ['HTML Autofill Spec', 'WebOTP API'],
      tags: ['otp', '2fa', 'verification', 'paste-handling'],
      reference: 'https://web.dev/articles/sms-otp-form',
      lang: 'tsx',
      code: `function handlePaste(e: React.ClipboardEvent) {
  e.preventDefault();
  const digits = e.clipboardData.getData('text').replace(/\\D/g, '').slice(0, 6);
  onChange(digits);
}
// Use inputMode="numeric" and autoComplete="one-time-code" on the input`,
      pitfalls: [
        'Splitting OTP into 6 separate inputs without handling paste forces users to type digits manually one by one',
        'Using `type="number"` renders spinner arrows and breaks leading zeroes in some browsers'
      ],
      checklist: [
        'Pasting a full 6-digit code populates all slots immediately',
        'Uses `inputMode="numeric"`, `pattern="[0-9]*"`, and `autoComplete="one-time-code"`'
      ]
    },
    {
      id: 'file-dropzone-upload-queue',
      title: 'Drag-and-Drop File Upload Zone with Progress Queue',
      subdomain: 'Forms & Workflows',
      difficulty: 'Intermediate',
      summary: 'Combine a keyboard-accessible native file input with drag-over highlight state, client-side MIME/size validation, and per-file cancelable progress bars.',
      standards: ['HTML File API', 'Drag and Drop API'],
      tags: ['file-upload', 'dropzone', 'drag-and-drop', 'progress'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API/File_drag_and_drop',
      lang: 'tsx',
      code: `<label
  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
  onDragLeave={() => setDragging(false)}
  onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
  className={\`block cursor-pointer rounded-xl border-2 border-dashed p-8 text-center \${dragging ? 'border-sky-400 bg-sky-500/10' : 'border-slate-700'}\`}
>
  <input type="file" multiple accept=".pdf,.png,.jpg" className="sr-only" onChange={(e) => handleFiles(e.target.files)} />
  <span>Drop files here or click to browse (max 10 MB)</span>
</label>`,
      pitfalls: [
        'Hiding `<input type="file">` with `display: none` removes keyboard focusability—use `.sr-only` with `:focus-within` ring on the label',
        'Skipping client-side file size checks wastes user bandwidth before server rejection'
      ],
      checklist: [
        'Dropzone clearly communicates allowed extensions and max file size before upload',
        'Each queued file shows progress, status, and a Remove/Cancel button'
      ]
    },
    {
      id: 'date-range-picker-ux',
      title: 'Date Range Picker with Quick Presets',
      subdomain: 'Forms & Workflows',
      difficulty: 'Advanced',
      summary: 'Pair calendar range selection with one-click relative presets ("Last 7 days", "Last 30 days", "This quarter") and direct typed ISO date input.',
      standards: ['WAI-ARIA Grid', 'Intl.DateTimeFormat'],
      tags: ['date-picker', 'date-range', 'calendar', 'analytics'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/',
      lang: 'ts',
      code: `export const DATE_PRESETS = [
  { label: 'Last 7 days', days: 7 },
  { label: 'Last 30 days', days: 30 },
  { label: 'Last 90 days', days: 90 },
] as const;`,
      pitfalls: [
        'Forcing users to click backward 360 months in a calendar widget to pick a birth date instead of allowing direct typing',
        'Ambiguous `03/04/2026` formatting confuses US (MM/DD) and international (DD/MM) audiences—display month names ("Mar 4, 2026")'
      ],
      checklist: [
        'Selected start, end, and in-range dates have distinct accessible states',
        'Keyboard arrow keys navigate calendar days and PageUp/PageDown switch months'
      ]
    },
    {
      id: 'segmented-control-tabs',
      title: 'Segmented Control & Adaptive View Switcher',
      subdomain: 'Navigation Patterns',
      difficulty: 'Foundational',
      summary: 'Use compact segmented controls for mutually exclusive view modes (Grid/List, Day/Week/Month) keeping 2–5 short single-line labels.',
      standards: ['Apple HIG Segmented Controls', 'WAI-ARIA Radiogroup'],
      tags: ['segmented-control', 'view-switcher', 'toggle-group'],
      reference: 'https://developer.apple.com/design/human-interface-guidelines/segmented-controls',
      lang: 'tsx',
      code: `<div role="radiogroup" aria-label="View mode" className="inline-flex rounded-lg bg-slate-900 p-1 border border-slate-800">
  {(['grid', 'table'] as const).map((mode) => (
    <button key={mode} type="button" role="radio" aria-checked={view === mode} onClick={() => setView(mode)}
      className={\`px-3 py-1 rounded-md text-xs font-medium \${view === mode ? 'bg-slate-800 text-white' : 'text-slate-400'}\`}>
      {mode}
    </button>
  ))}
</div>`,
      pitfalls: [
        'Cramming 7 long multi-word labels into a segmented control forces ugly wrapping on mobile',
        'Using segmented controls for page-level route navigation instead of view-mode switching'
      ],
      checklist: [
        'All segments stay single-line (`whitespace-nowrap`) with equal or balanced padding',
        'Active segment exposes `aria-checked="true"` or `aria-pressed="true"`'
      ]
    },
    {
      id: 'breadcrumb-truncation',
      title: 'Accessible Breadcrumb Trail with Middle Truncation',
      subdomain: 'Navigation Patterns',
      difficulty: 'Foundational',
      summary: 'Show hierarchical location inside deep trees using `<nav aria-label="Breadcrumb">` and `<ol>`, collapsing deep middle ancestors cleanly on narrow screens.',
      standards: ['WAI-ARIA APG Breadcrumb'],
      tags: ['breadcrumbs', 'navigation', 'hierarchy', 'truncation'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/',
      lang: 'html',
      code: `<nav aria-label="Breadcrumb">
  <ol class="flex items-center gap-2 text-xs text-slate-400">
    <li><a href="/ui-ux-skills" class="hover:text-white">UI/UX Skills</a></li>
    <li aria-hidden="true">/</li>
    <li><a href="/ui-ux-skills/05-accessibility-a11y" class="hover:text-white">Accessibility</a></li>
    <li aria-hidden="true">/</li>
    <li aria-current="page" class="text-white font-medium">Focus Trapping</li>
  </ol>
</nav>`,
      pitfalls: [
        'Leaving `/` separators exposed to screen readers so they announce "slash" between every item—always mark separators `aria-hidden="true"`',
        'Making the current page item a clickable link that reloads the same screen'
      ],
      checklist: [
        'Wrapped in `<nav aria-label="Breadcrumb">` with an `<ol>` list',
        'Current page carries `aria-current="page"`'
      ]
    },
    {
      id: 'kpi-stat-cards-dashboard',
      title: 'Dashboard KPI Stat Cards with Delta Context',
      subdomain: 'Data Display',
      difficulty: 'Foundational',
      summary: 'Present headline metrics using tabular numerals, clear unit labels, directional comparison deltas, and an explicit timeframe baseline.',
      standards: ['Data Visualization UX'],
      tags: ['kpi', 'dashboard', 'metrics', 'tabular-nums'],
      reference: 'https://www.nngroup.com/articles/dashboards-preattentive/',
      lang: 'html',
      code: `<article class="rounded-xl border border-slate-800 bg-slate-900 p-5">
  <p class="text-xs font-medium text-slate-400">P95 API Latency</p>
  <p class="mt-1 text-3xl font-bold font-mono tabular-nums text-white">142ms</p>
  <p class="mt-2 text-xs text-emerald-400">↓ 18ms faster vs last 7 days</p>
</article>`,
      pitfalls: [
        'Showing "+12%" with zero timeframe ("vs yesterday? vs last year?") or polarity context (is +12% error rate good or bad?)',
        'Using green exclusively for positive numbers when lower is better (e.g. latency, churn, errors)'
      ],
      checklist: [
        'Every KPI card states the metric name, value with unit, and comparison period',
        'Delta indicators include directional arrow + text + semantic color (green for improvement, red for regression)'
      ]
    },
    {
      id: 'sparklines-micro-charts',
      title: 'Inline Sparklines & Micro-Charts',
      subdomain: 'Data Display',
      difficulty: 'Intermediate',
      summary: 'Embed lightweight word-sized SVG trend lines inside table rows and KPI tiles to show trajectory without full chart axes.',
      standards: ['Edward Tufte Sparklines', 'SVG'],
      tags: ['sparkline', 'svg', 'trends', 'micro-charts'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Element/polyline',
      lang: 'tsx',
      code: `export function Sparkline({ points, label }: { points: number[]; label: string }) {
  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const coords = points
    .map((v, i) => \`\${(i / Math.max(1, points.length - 1)) * 100},\${24 - ((v - min) / Math.max(1, max - min)) * 20}\`)
    .join(' ');
  return (
    <svg viewBox="0 0 100 28" className="w-24 h-7" role="img" aria-label={label}>
      <polyline fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" points={coords} />
    </svg>
  );
}`,
      pitfalls: [
        'Truncating Y-axes aggressively on volatile metrics can exaggerate tiny 0.1% noise into scary spikes',
        'Rendering sparklines without an `aria-label` summary leaves screen reader users missing trend direction'
      ],
      checklist: [
        'Sparkline uses crisp `viewBox` coordinates and smooth stroke caps',
        'Includes concise `aria-label` summarizing start, end, and trend direction'
      ]
    },
    {
      id: 'virtualized-high-volume-list',
      title: 'Virtualized List & Table Windowing UI',
      subdomain: 'Data Display',
      difficulty: 'Advanced',
      summary: 'Render only the visible viewport slice plus small overscan buffer for 1,000+ row lists so initial paint and scrolling remain locked at 60fps.',
      standards: ['DOM Performance', 'WAI-ARIA Feed / Table'],
      tags: ['virtualization', 'windowing', 'performance', 'large-lists'],
      reference: 'https://web.dev/articles/virtualize-long-lists-react-window',
      lang: 'ts',
      code: `export function getVisibleRange(scrollTop: number, viewportHeight: number, rowHeight: number, total: number, overscan = 4) {
  const start = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
  const end = Math.min(total, Math.ceil((scrollTop + viewportHeight) / rowHeight) + overscan);
  return { start, end, offsetY: start * rowHeight, totalHeight: total * rowHeight };
}`,
      pitfalls: [
        'Breaking browser native `Ctrl+F` find-in-page without offering an in-app filter/search bar',
        'Omitting `aria-rowcount` and `aria-rowindex` on virtualized tables causes screen readers to report wrong row counts'
      ],
      checklist: [
        'Virtualized containers expose an explicit search/filter input',
        'Rendered rows include `aria-rowindex` or `aria-posinset` / `aria-setsize` metadata'
      ]
    },
    {
      id: 'contextual-bulk-action-bar',
      title: 'Contextual Bulk Selection & Floating Action Bar',
      subdomain: 'Data Display',
      difficulty: 'Intermediate',
      summary: 'Reveal a sleek bottom or top contextual toolbar as soon as one or more table/grid items are selected, with count, select-all, and batch operations.',
      standards: ['Enterprise UX', 'WAI-ARIA'],
      tags: ['bulk-actions', 'selection', 'toolbar', 'tables'],
      reference: 'https://m3.material.io/components/top-app-bar/guidelines',
      lang: 'tsx',
      code: `{selectedIds.size > 0 && (
  <div role="region" aria-label="Bulk actions" className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 shadow-2xl">
    <span className="text-xs font-mono text-white">{selectedIds.size} selected</span>
    <button type="button" onClick={onArchiveSelected}>Archive</button>
    <button type="button" onClick={clearSelection}>Clear</button>
  </div>
)}`,
      pitfalls: [
        'Making the bulk action bar jump layout rows up and down every time the first checkbox is toggled',
        'Ambiguity between "Select all 25 on this page" vs "Select all 4,200 matching items"'
      ],
      checklist: [
        'Contextual bar clearly displays exact selected count and an instant Clear button',
        'Header checkbox properly renders `indeterminate = true` for partial selection'
      ]
    },
    {
      id: 'activity-timeline-feed',
      title: 'Chronological Activity & Audit Timeline Feed',
      subdomain: 'Data Display',
      difficulty: 'Foundational',
      summary: 'Render audit trails, deployments, and comment streams along a continuous vertical rail with grouped day headers, actor avatars, and concise diffs.',
      standards: ['Semantic HTML Lists'],
      tags: ['timeline', 'activity-feed', 'audit-log', 'history'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/time',
      lang: 'html',
      code: `<ol class="relative border-l border-slate-800 pl-6 space-y-5">
  <li>
    <span class="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full bg-sky-400" aria-hidden="true"></span>
    <p class="text-sm text-slate-200"><strong>Maya</strong> deployed <code class="font-mono">v2.4.1</code></p>
    <time datetime="2026-11-18T14:22:00Z" class="text-xs text-slate-400">12 minutes ago</time>
  </li>
</ol>`,
      pitfalls: [
        'Rendering timestamps without `<time datetime="...">` breaks machine readability and exact timestamp inspection',
        'Flooding activity feeds with noisy low-value micro-events without grouping or event-type filters'
      ],
      checklist: [
        'Timeline uses an ordered list `<ol>` and semantic `<time>` elements',
        'Verbose logs support filtering by actor or event category'
      ]
    },
    {
      id: 'side-by-side-diff-viewer',
      title: 'Unified & Split Code/Text Diff Viewer UI',
      subdomain: 'Developer Interfaces',
      difficulty: 'Intermediate',
      summary: 'Present additions and removals using semantic `<ins>`/`<del>` cues, explicit `+`/`-` prefixes (not color alone), line numbers, and hunk collapse controls.',
      standards: ['WCAG 2.2 SC 1.4.1', 'Developer Tool UX'],
      tags: ['diff-viewer', 'code-review', 'developer-ui', 'ins-del'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ins',
      lang: 'html',
      code: `<pre class="font-mono text-xs leading-6 overflow-x-auto"><code>
<span class="block bg-rose-500/10 text-rose-300 px-3">- const validAgents = ['codex'];</span>
<span class="block bg-emerald-500/10 text-emerald-300 px-3">+ const validAgents = ['codex-cli'];</span>
</code></pre>`,
      pitfalls: [
        'Distinguishing added vs removed lines purely by red/green background without `+` / `-` markers fails red-green color blindness',
        'Making line numbers user-selectable causes copy-pasting code from a diff to include line numbers'
      ],
      checklist: [
        'Line numbers apply `user-select: none` so copied code stays clean',
        'Switch between Unified (mobile default) and Split (wide desktop) layouts seamlessly'
      ]
    },
    {
      id: 'resizable-split-pane',
      title: 'Keyboard-Accessible Resizable Split Panes',
      subdomain: 'Developer Interfaces',
      difficulty: 'Advanced',
      summary: 'Allow users to adjust side-by-side IDE/studio panel widths via pointer drag and Left/Right arrow keys on a `role="separator"` handle.',
      standards: ['WAI-ARIA Window Splitter APG'],
      tags: ['split-pane', 'resizable', 'separator', 'studio-ui'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/',
      lang: 'tsx',
      code: `<div
  role="separator"
  aria-orientation="vertical"
  aria-valuenow={splitPct}
  aria-valuemin={25}
  aria-valuemax={75}
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'ArrowLeft') setSplitPct((p) => Math.max(25, p - 5));
    if (e.key === 'ArrowRight') setSplitPct((p) => Math.min(75, p + 5));
  }}
  className="w-1.5 cursor-col-resize bg-slate-800 hover:bg-sky-400"
/>`,
      pitfalls: [
        'Allowing users to drag a panel down to 0px with no `min-width` guard makes the panel disappear permanently',
        'Making the drag divider 1px wide without a generous 8-12px invisible hit zone frustrates pointer acquisition'
      ],
      checklist: [
        'Splitter enforces safe min/max bounds (e.g., 25%-75%) and double-click resets to 50%',
        'Supports keyboard resizing with Arrow keys and exposes `aria-valuenow`'
      ]
    },
    {
      id: 'kanban-board-columns',
      title: 'Kanban Workflow Board & WIP Column Caps',
      subdomain: 'Workspace Patterns',
      difficulty: 'Intermediate',
      summary: 'Organize multi-stage tasks in horizontally scrollable fixed-width columns with card counts, WIP limit warnings, and keyboard move menus alongside drag-and-drop.',
      standards: ['WCAG 2.2 SC 2.5.7 Dragging Movements'],
      tags: ['kanban', 'board', 'columns', 'workflow'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html',
      lang: 'css',
      code: `.kanban-board {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(280px, 320px);
  gap: 1rem;
  overflow-x: auto;
  padding-bottom: 1rem;
}`,
      pitfalls: [
        'Requiring drag-and-drop as the ONLY way to move a card across columns violates WCAG 2.2 SC 2.5.7',
        'Letting 40 cards stretch one column vertically off screen without independent column scroll containers'
      ],
      checklist: [
        'Every card offers a keyboard-accessible "Move to column" action menu in addition to dragging',
        'Columns display item count and snap cleanly during horizontal scroll on touch devices'
      ]
    },
    {
      id: 'notification-center-inbox',
      title: 'Notification Center & Unread Inbox Popover',
      subdomain: 'Feedback & Overlays',
      difficulty: 'Intermediate',
      summary: 'Consolidate system alerts into a scannable bell popover with Unread/All filter tabs, "Mark all as read", and clear visual unread indicators.',
      standards: ['WAI-ARIA', 'Notification UX'],
      tags: ['notifications', 'inbox', 'unread', 'popover'],
      reference: 'https://www.nngroup.com/articles/indicators-validations-notifications/',
      lang: 'tsx',
      code: `<button type="button" aria-label={\`Notifications (\${unread} unread)\`} className="relative p-2 rounded-lg">
  <BellIcon aria-hidden="true" />
  {unread > 0 && (
    <span aria-hidden="true" className="absolute top-1 right-1 h-2 w-2 rounded-full bg-sky-400" />
  )}
</button>`,
      pitfalls: [
        'Displaying a glaring red badge "99+" that users cannot clear in one click causes notification fatigue',
        'Marking every item read immediately on opening the popover before the user actually reads them'
      ],
      checklist: [
        'Bell trigger exposes exact unread count in its `aria-label`',
        'Provides one-click "Mark all as read" and per-item read toggle'
      ]
    },
    {
      id: 'pricing-comparison-matrix',
      title: 'Pricing Tier Cards & Feature Comparison Matrix',
      subdomain: 'Marketing & Conversion UI',
      difficulty: 'Intermediate',
      summary: 'Structure 3–4 clear plans with a monthly/annual billing toggle, one highlighted recommended tier, aligned CTA baselines, and collapsible detailed comparison rows.',
      standards: ['Conversion UX', 'HTML Tables'],
      tags: ['pricing', 'comparison-table', 'saas', 'cards'],
      reference: 'https://www.nngroup.com/articles/comparison-tables/',
      lang: 'css',
      code: `.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
  align-items: stretch;
}
.pricing-card { display: flex; flex-direction: column; }
.pricing-cta { margin-top: auto; }`,
      pitfalls: [
        'Misaligned CTA buttons across pricing cards because one plan has 2 more bullet points than its neighbor',
        'Hiding billing frequency switches so users mistakenly think annual monthly-equivalent pricing is billed monthly'
      ],
      checklist: [
        'Billing toggle clearly updates both price and billing cadence copy simultaneously',
        'Feature comparison table uses sticky column headers and real `✓`/`—` with screen-reader text ("Included"/"Not included")'
      ]
    },
    {
      id: 'avatar-stack-presence',
      title: 'Overlapping Avatar Stack & Presence Indicators',
      subdomain: 'Collaboration UI',
      difficulty: 'Foundational',
      summary: 'Display collaborator groups cleanly using overlapped circular avatars with crisp canvas ring cutouts, initials fallback, and a `+N` overflow counter.',
      standards: ['Collaboration UI', 'CSS'],
      tags: ['avatars', 'presence', 'collaboration', 'overlap'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img',
      lang: 'html',
      code: `<div class="flex items-center -space-x-2" aria-label="4 active collaborators">
  <img src="/a1.jpg" alt="Alex Rivera" class="h-8 w-8 rounded-full ring-2 ring-[#090d16] object-cover" />
  <span class="h-8 w-8 rounded-full ring-2 ring-[#090d16] bg-slate-800 text-xs font-mono flex items-center justify-center">+3</span>
</div>`,
      pitfalls: [
        'Failing to render clean initials fallback when user avatar images 404 leaves broken image icons',
        'Omitting a ring cutout matching the parent background makes overlapping avatars visually mash together'
      ],
      checklist: [
        'Every avatar uses `object-fit: cover` and has deterministic initials fallback',
        'Group wrapper or individual avatars expose collaborator names to assistive tech'
      ]
    },
    {
      id: 'floating-contextual-toolbar',
      title: 'Floating Contextual Formatting Toolbar',
      subdomain: 'Workspace Patterns',
      difficulty: 'Advanced',
      summary: 'Anchor a compact formatting or action bar near highlighted text or selected canvas objects without obscuring the selection itself.',
      standards: ['Selection API', 'CSS Anchor Positioning'],
      tags: ['floating-toolbar', 'rich-text', 'selection', 'editor'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/getSelection',
      lang: 'ts',
      code: `export function getSelectionRect(): DOMRect | null {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null;
  return sel.getRangeAt(0).getBoundingClientRect();
}`,
      pitfalls: [
        'Positioning the floating toolbar off-screen when selected text is near the top or right viewport edge',
        'Stealing focus on `mousedown` clears the user’s text selection before the Bold/Link command runs'
      ],
      checklist: [
        'Toolbar clamps within viewport bounds and flips below selection if near top edge',
        'Buttons prevent default mousedown focus theft when operating on text selections'
      ]
    },
    {
      id: 'onboarding-checklist-widget',
      title: 'Dismissible Interactive Onboarding Checklist',
      subdomain: 'Onboarding UI',
      difficulty: 'Intermediate',
      summary: 'Guide new users through 3–5 high-leverage activation steps with deep links, live completion checks, and an explicit collapse/dismiss option.',
      standards: ['Product Onboarding UX'],
      tags: ['onboarding', 'checklist', 'activation', 'progress'],
      reference: 'https://www.nngroup.com/articles/mobile-app-onboarding/',
      lang: 'tsx',
      code: `<section aria-label="Getting started checklist" className="rounded-xl border border-slate-800 bg-slate-900 p-5">
  <div className="flex items-center justify-between">
    <h2 className="font-semibold text-white text-sm">Quickstart ({done}/{items.length})</h2>
    <button type="button" onClick={onDismiss} className="text-xs text-slate-400 hover:text-white">Dismiss</button>
  </div>
</section>`,
      pitfalls: [
        'Forcing an unskippable 9-step tooltip product tour that blocks users from exploring the actual app',
        'Failing to auto-complete steps when the user performs the action outside the checklist'
      ],
      checklist: [
        'Checklist tracks real application state automatically',
        'Can be minimized or permanently dismissed at any time'
      ]
    },
    {
      id: 'progressive-profiling-forms',
      title: 'Progressive Profiling & Minimal Friction Signup',
      subdomain: 'Onboarding UI',
      difficulty: 'Intermediate',
      summary: 'Collect only essential fields up front (e.g., email) and defer optional workspace preferences until after the user experiences initial product value.',
      standards: ['Form Conversion UX'],
      tags: ['signup', 'progressive-profiling', 'forms', 'friction'],
      reference: 'https://baymard.com/blog/checkout-flow-average-form-fields',
      lang: 'html',
      code: `<form class="space-y-4">
  <label for="email" class="block text-sm font-medium">Work email</label>
  <input id="email" type="email" autocomplete="email" required class="w-full rounded-lg border px-3 py-2" />
  <button type="submit" class="w-full rounded-lg bg-sky-500 py-2.5 font-semibold text-white">Continue</button>
</form>`,
      pitfalls: [
        'Asking for company size, phone number, role, and billing address before letting someone even try a free workspace',
        'Marking every optional field with "(optional)" inconsistently instead of clearly distinguishing optional vs required'
      ],
      checklist: [
        'Initial signup asks only fields strictly necessary to create the account',
        'Every input includes proper `autocomplete` token for browser/password-manager autofill'
      ]
    },
    {
      id: 'mega-menu-navigation',
      title: 'Structured Mega Menu with Safe Hover & Keyboard Support',
      subdomain: 'Navigation Patterns',
      difficulty: 'Intermediate',
      summary: 'Organize large multi-category sites into scannable 2–3 column mega-menu panels triggered reliably via click/Enter and safe pointer intent.',
      standards: ['WAI-ARIA Disclosure Navigation'],
      tags: ['mega-menu', 'navigation', 'disclosure', 'ia'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/',
      lang: 'html',
      code: `<button type="button" aria-expanded="false" aria-controls="products-panel">Products</button>
<div id="products-panel" hidden class="grid grid-cols-3 gap-6 p-6 rounded-xl bg-slate-900 border border-slate-800">
  <!-- Categorized links with brief 1-line descriptions -->
</div>`,
      pitfalls: [
        'Triggering mega menus purely on CSS `:hover` makes them impossible for keyboard and touch users to open cleanly',
        'Closing the menu instantaneously on a 1px mouse wobble across the gap between trigger and panel'
      ],
      checklist: [
        'Disclosure button toggles `aria-expanded` on click/Enter/Space and closes on Escape',
        'Panel columns stay clean (2-3 groups) without horizontal overflow'
      ]
    },
    {
      id: 'status-indicators-semantic-cues',
      title: 'Semantic Status Badges with Icon + Text Cues',
      subdomain: 'Data Display',
      difficulty: 'Foundational',
      summary: 'Communicate operational health (Healthy, Degraded, Failed, Pending) using distinct shapes/icons paired with concise single-word labels and soft tinted backgrounds.',
      standards: ['WCAG 2.2 SC 1.4.1'],
      tags: ['status', 'badges', 'health', 'indicators'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
      lang: 'tsx',
      code: `const STATUS_META = {
  healthy: { label: 'Healthy', icon: '●', cls: 'text-emerald-400 bg-emerald-500/15' },
  degraded: { label: 'Degraded', icon: '▲', cls: 'text-amber-300 bg-amber-500/15' },
  failed: { label: 'Failed', icon: '■', cls: 'text-rose-400 bg-rose-500/15' },
} as const;`,
      pitfalls: [
        'Pulsing animated dots on every static "Active" row distracts users—reserve pulse strictly for live in-progress streams',
        'Using bright saturated neon text on dark pills that fails 4.5:1 text contrast'
      ],
      checklist: [
        'Each status pairs distinct shape/icon + clear label + high-contrast text color',
        'Pulse animations are disabled under `prefers-reduced-motion`'
      ]
    },
    {
      id: 'glassmorphism-accessible-scrim',
      title: 'Accessible Translucent Surfaces (Glassmorphism with Contrast Scrim)',
      subdomain: 'Visual Surface Patterns',
      difficulty: 'Intermediate',
      summary: 'Apply `backdrop-filter: blur()` over high-opacity tinted surfaces with subtle inner highlight borders while maintaining >= 4.5:1 text contrast regardless of scrolling content beneath.',
      standards: ['CSS Filter Effects Level 2', 'WCAG 2.2'],
      tags: ['glassmorphism', 'backdrop-filter', 'sticky-header', 'contrast'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter',
      lang: 'css',
      code: `.frosted-header {
  background: rgb(9 13 22 / 86%);
  backdrop-filter: blur(12px) saturate(140%);
  border-bottom: 1px solid rgb(255 255 255 / 10%);
}
@supports not (backdrop-filter: blur(12px)) {
  .frosted-header { background: #090d16; }
}`,
      pitfalls: [
        'Setting glass surface opacity below 65% lets busy scrolling text bleed through and destroys nav link contrast',
        'Applying `backdrop-filter` to 20 scrolling cards on mobile tanks GPU frame rates'
      ],
      checklist: [
        'Translucent sticky headers maintain >= 82% background opacity and crisp fallback via `@supports`',
        'Text legibility passes 4.5:1 even when bright content scrolls directly underneath'
      ]
    },
    {
      id: 'sticky-scroll-storytelling',
      title: 'Sticky-Media Scroll Storytelling Layout',
      subdomain: 'Marketing & Conversion UI',
      difficulty: 'Intermediate',
      summary: 'Pin an illustrative diagram or interactive preview in one column via `position: sticky` while narrative chapters scroll smoothly beside it.',
      standards: ['CSS Position Sticky', 'IntersectionObserver'],
      tags: ['sticky-scroll', 'storytelling', 'editorial', 'landing-page'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/position',
      lang: 'css',
      code: `.story-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
.story-visual { position: sticky; top: 5.5rem; }
@media (max-width: 900px) { .story-grid { grid-template-columns: 1fr; } .story-visual { position: static; } }`,
      pitfalls: [
        'Forgetting `align-items: start` on the grid stretches the sticky column to full row height, silently disabling stickiness',
        'Keeping sticky overlays on mobile screens steals half the tiny viewport'
      ],
      checklist: [
        'Grid container sets `align-items: start` and avoids `overflow: hidden` on ancestors',
        'Collapses cleanly to linear stacked cards below 900px'
      ]
    },
    {
      id: 'theme-switcher-no-fouc',
      title: 'Zero-FOUC Theme Switcher (Light / Dark / System)',
      subdomain: 'Visual Surface Patterns',
      difficulty: 'Intermediate',
      summary: 'Resolve stored or `prefers-color-scheme` theme synchronously in a tiny blocking `<head>` script before first paint to eliminate light/dark flash.',
      standards: ['CSS Color Scheme', 'prefers-color-scheme'],
      tags: ['dark-mode', 'theme-switcher', 'fouc', 'color-scheme'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme',
      lang: 'html',
      code: `<script>
  const saved = localStorage.getItem('theme');
  const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
</script>`,
      pitfalls: [
        'Reading `localStorage` inside a React `useEffect` causes a bright white flash on every reload for dark-mode users',
        'Forgetting CSS `color-scheme: dark` leaves native scrollbars and `<select>` menus bright white on dark pages'
      ],
      checklist: [
        'Sets `color-scheme` alongside theme class/attribute before first paint',
        'Offers System, Light, and Dark choices and listens to OS `matchMedia` changes when set to System'
      ]
    },
    {
      id: 'code-block-workbench-ui',
      title: 'Developer Code Block with Language Header & Copy Feedback',
      subdomain: 'Developer Interfaces',
      difficulty: 'Foundational',
      summary: 'Render syntax blocks inside a crisp headered frame showing filename/language, horizontal scroll containment, and accessible Copy button with 2-second confirmation.',
      standards: ['Developer Documentation UX'],
      tags: ['code-block', 'copy-button', 'syntax', 'docs'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/pre',
      lang: 'tsx',
      code: `<div className="rounded-xl border border-slate-800 bg-[#060a12] overflow-hidden">
  <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 text-xs font-mono text-slate-400">
    <span>{filename}</span>
    <button type="button" onClick={handleCopy}>{copied ? 'Copied!' : 'Copy'}</button>
  </div>
  <pre className="p-4 overflow-x-auto text-xs font-mono text-slate-200"><code>{code}</code></pre>
</div>`,
      pitfalls: [
        'Omitting `overflow-x-auto` on `<pre>` causes long code lines to break page width on mobile',
        'Including shell prompt `$ ` characters inside the copied text forces developers to manually delete `$ ` after pasting'
      ],
      checklist: [
        'Copy button copies clean executable code without shell prompts or line numbers',
        'Copy button announces or displays clear "Copied!" confirmation'
      ]
    },
    {
      id: 'settings-page-architecture',
      title: 'Structured Settings & Danger Zone Architecture',
      subdomain: 'Workspace Patterns',
      difficulty: 'Foundational',
      summary: 'Organize account/project settings into anchored category sections, explicit Save feedback per section, and a visually isolated red Danger Zone at the bottom.',
      standards: ['SaaS UX Patterns'],
      tags: ['settings', 'danger-zone', 'forms', 'saas'],
      reference: 'https://www.nngroup.com/articles/confirmation-dialog/',
      lang: 'html',
      code: `<section aria-labelledby="danger-heading" class="rounded-xl border border-rose-500/35 bg-rose-950/20 p-5">
  <h2 id="danger-heading" class="text-sm font-bold text-rose-300">Danger Zone</h2>
  <p class="text-xs text-slate-300 mt-1">Permanently delete this project and all associated API keys.</p>
  <button type="button" class="mt-4 px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold">Delete Project</button>
</section>`,
      pitfalls: [
        'Putting a single "Save" button at the very bottom of a 4-screen-tall settings page hides unsaved edits',
        'Allowing instant 1-click workspace deletion without naming the resource to confirm'
      ],
      checklist: [
        'Each settings card either auto-saves with status confirmation or has its own local Save button',
        'Irreversible Danger Zone actions are separated at the bottom with explicit confirmation'
      ]
    },
    {
      id: 'pagination-vs-load-more',
      title: 'Pagination vs Load-More Catalog Navigation',
      subdomain: 'Search & Filtering',
      difficulty: 'Intermediate',
      summary: 'Use numbered pagination or explicit "Load more" buttons (with total count display) for large catalogs so users can reach the footer and keep stable back-button history.',
      standards: ['NN/g Pagination Research'],
      tags: ['pagination', 'load-more', 'catalog', 'navigation'],
      reference: 'https://www.nngroup.com/articles/infinite-scrolling-tips/',
      lang: 'tsx',
      code: `<div className="flex flex-col items-center gap-2 pt-6">
  <p className="text-xs font-mono text-slate-400">Showing {visible.length} of {filtered.length} skills</p>
  {visible.length < filtered.length && (
    <button type="button" onClick={() => setLimit((n) => n + 24)}
      className="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-white">
      Load 24 more skills
    </button>
  )}
</div>`,
      pitfalls: [
        'Using infinite scroll on catalog pages with a footer makes the footer permanently unreachable',
        'Rendering 500+ complex DOM cards simultaneously on first mount degrades INP and scroll frame rate'
      ],
      checklist: [
        'Shows exact visible vs total count ("Showing 36 of 466")',
        'Resets pagination cleanly whenever search or filter criteria change'
      ]
    },
    {
      id: 'masked-credit-card-input',
      title: 'Formatted Payment & Masked Input Ergonomics',
      subdomain: 'Forms & Workflows',
      difficulty: 'Intermediate',
      summary: 'Auto-format card groups, expiration (`MM / YY`), and currency inputs while preserving caret position and native browser payment autofill.',
      standards: ['HTML Autofill Spec', 'Baymard Checkout UX'],
      tags: ['checkout', 'payment-input', 'masking', 'autofill'],
      reference: 'https://web.dev/articles/payment-and-address-form-best-practices',
      lang: 'html',
      code: `<input name="cc-number" autocomplete="cc-number" inputmode="numeric" placeholder="1234 5678 9012 3456" />
<input name="cc-exp" autocomplete="cc-exp" inputmode="numeric" placeholder="MM / YY" />
<input name="cc-csc" autocomplete="cc-csc" inputmode="numeric" placeholder="CVC" />`,
      pitfalls: [
        'Jumping the text cursor to the end of the field when a user edits a digit in the middle of a masked input',
        'Splitting expiration date into two non-standard dropdowns instead of one `autocomplete="cc-exp"` field'
      ],
      checklist: [
        'All payment fields include exact `autocomplete` tokens (`cc-number`, `cc-exp`, `cc-csc`)',
        'Accepts pasted card numbers containing spaces or hyphens cleanly'
      ]
    },
    {
      id: 'password-input-visibility-meter',
      title: 'Password Input with Visibility Toggle & Live Requirements',
      subdomain: 'Forms & Workflows',
      difficulty: 'Foundational',
      summary: 'Let users toggle password visibility, never block pasting from password managers, and validate concrete rules live as users type.',
      standards: ['WCAG 2.2 SC 3.3.8', 'NIST SP 800-63B'],
      tags: ['password', 'authentication', 'forms', 'usability'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html',
      lang: 'tsx',
      code: `<div className="relative">
  <input id="pw" type={show ? 'text' : 'password'} autoComplete="new-password" className="w-full pr-16" />
  <button type="button" onClick={() => setShow((v) => !v)} aria-pressed={show}
    aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-2 top-1/2 -translate-y-1/2 text-xs">
    {show ? 'Hide' : 'Show'}
  </button>
</div>`,
      pitfalls: [
        'Blocking `onPaste` on password fields breaks password managers and violates WCAG 2.2 Accessible Authentication',
        'Hiding password requirements until after the user submits and fails'
      ],
      checklist: [
        'Paste and password manager autofill (`current-password` / `new-password`) work unobstructed',
        'Show/Hide toggle has explicit `aria-label` and `type="button"` so it never accidentally submits the form'
      ]
    },
    {
      id: 'filterable-sidebar-tree',
      title: 'Documentation & File Explorer Sidebar Tree',
      subdomain: 'Navigation Patterns',
      difficulty: 'Intermediate',
      summary: 'Build collapsible documentation/file hierarchies with active item highlight, auto-expanded ancestor groups, and instant tree filtering.',
      standards: ['WAI-ARIA Treeview / Disclosure'],
      tags: ['tree-view', 'docs-sidebar', 'navigation', 'hierarchy'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/treeview/',
      lang: 'html',
      code: `<nav aria-label="Documentation sections">
  <details open>
    <summary class="cursor-pointer font-semibold text-sm text-white">Guides</summary>
    <ul class="mt-1 ml-3 border-l border-slate-800 pl-3 space-y-1 text-sm">
      <li><a href="#spec" aria-current="page" class="text-sky-400">SKILL.md Spec</a></li>
    </ul>
  </details>
</nav>`,
      pitfalls: [
        'Using heavy `role="tree"` when a simple nested `<details>` + `<a>` disclosure navigation is simpler and better supported on web docs',
        'Collapsing the user’s currently active section after route changes'
      ],
      checklist: [
        'Active page link marks `aria-current="page"` and automatically expands its parent group',
        'Sticky sidebar scrolls independently without hijacking main document scroll'
      ]
    },
    {
      id: 'destructive-confirmation-dialog',
      title: 'Friction-Scaled Destructive Confirmation Dialog',
      subdomain: 'Feedback & Overlays',
      difficulty: 'Foundational',
      summary: 'Scale confirmation friction to blast radius: Undo toast for soft deletes, explicit named button ("Delete API Key") for hard deletes, and typed resource name for irreversible workspace wipes.',
      standards: ['NN/g Confirmation Dialogs', 'WAI-ARIA Alertdialog'],
      tags: ['confirmation', 'destructive', 'alertdialog', 'safety'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/',
      lang: 'tsx',
      code: `<div role="alertdialog" aria-modal="true" aria-labelledby="del-title" aria-describedby="del-desc">
  <h2 id="del-title">Delete production API key?</h2>
  <p id="del-desc">Services using key <code className="font-mono">pk_live_...89a</code> will immediately receive 401 errors.</p>
  <div className="flex justify-end gap-2 mt-5">
    <button type="button" onClick={onCancel}>Cancel</button>
    <button type="button" onClick={onConfirm} className="bg-rose-600 text-white px-4 py-2 rounded-lg">Delete API Key</button>
  </div>
</div>`,
      pitfalls: [
        'Labeling dialog buttons "OK" / "Cancel" or "Yes" / "No" forces users to re-read the prompt carefully',
        'Auto-focusing the red "Delete" button so an accidental Enter press destroys data'
      ],
      checklist: [
        'Initial focus lands on Cancel (safe default) or the confirmation text input',
        'Confirm CTA names the exact destructive verb and target ("Delete API Key")'
      ]
    },
    {
      id: 'adaptive-scrollable-tabs',
      title: 'Adaptive Tab Bar with Horizontal Scroll & Overflow Indicators',
      subdomain: 'Navigation Patterns',
      difficulty: 'Intermediate',
      summary: 'Keep tab strips cleanly single-line across desktop and mobile using horizontal scroll with subtle edge fade gradients and automatic `scrollIntoView` for active tabs.',
      standards: ['WAI-ARIA Tabs APG'],
      tags: ['tabs', 'horizontal-scroll', 'overflow', 'mobile-ui'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/tabs/',
      lang: 'css',
      code: `.tabs-rail {
  display: flex;
  gap: 0.25rem;
  overflow-x: auto;
  scrollbar-width: none;
  mask-image: linear-gradient(to right, black 90%, transparent 100%);
}
.tabs-rail [role="tab"] { white-space: nowrap; flex-shrink: 0; }`,
      pitfalls: [
        'Wrapping 6 tabs onto two uneven rows breaks the bottom active indicator border visually',
        'Hiding overflow tabs off-screen with zero fade or peek cue leaves mobile users unaware more tabs exist'
      ],
      checklist: [
        'Tab labels stay strictly single-line (`whitespace-nowrap shrink-0`)',
        'Implements ArrowLeft/ArrowRight keyboard tab switching and `aria-selected`'
      ]
    },
    {
      id: 'print-stylesheet-design',
      title: 'Clean Print Stylesheet (`@media print`) UI',
      subdomain: 'Document & Export UI',
      difficulty: 'Intermediate',
      summary: 'Strip interactive chrome (navbars, sidebars, filter controls), force high-contrast ink on white paper, and prevent awkward mid-card page splits.',
      standards: ['CSS Paged Media Module'],
      tags: ['print', 'media-print', 'invoices', 'reports'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Printing',
      lang: 'css',
      code: `@media print {
  header, nav, footer, .no-print { display: none !important; }
  body { background: #fff !important; color: #000 !important; font-size: 11pt; }
  article, tr { break-inside: avoid; }
  a[href^="http"]::after { content: " (" attr(href) ")"; font-size: 9pt; }
}`,
      pitfalls: [
        'Printing dark-mode apps with white text on suppressed backgrounds produces blank invisible pages',
        'Allowing invoice summary rows or code cards to slice cleanly in half across page breaks'
      ],
      checklist: [
        'Nav bars, drawers, and interactive action toolbars hide cleanly in print preview',
        'Cards and table rows use `break-inside: avoid` and high-contrast dark ink'
      ]
    },
    {
      id: 'rich-tooltip-vs-toggletip',
      title: 'Tooltip vs Interactive Popover (Toggletip) Discipline',
      subdomain: 'Feedback & Overlays',
      difficulty: 'Intermediate',
      summary: 'Use hover/focus tooltips strictly for brief plain-text supplementary labels; use click-activated popovers whenever content contains links, buttons, or paragraphs.',
      standards: ['WCAG 2.2 SC 1.4.13', 'WAI-ARIA APG Tooltip'],
      tags: ['tooltip', 'toggletip', 'popover', 'wcag-1-4-13'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html',
      lang: 'html',
      code: `<!-- Toggletip for rich interactive help (works on touch + keyboard) -->
<button type="button" aria-expanded="false" aria-controls="quota-tip">Rate limit details</button>
<div id="quota-tip" hidden role="region" class="p-3 rounded-lg bg-slate-900 border border-slate-700 text-xs">
  100 requests/sec burst. <a href="/docs/quotas" class="text-sky-400 underline">Request increase</a>
</div>`,
      pitfalls: [
        'Putting clickable links inside hover-only tooltips makes them vanish as soon as the pointer moves toward the link (fails WCAG 1.4.13)',
        'Hiding critical instructions inside hover tooltips locks out touch-screen mobile users'
      ],
      checklist: [
        'Hover tooltips are dismissible with Escape, hoverable without closing, and persistent until blur/mouseout',
        'Any tip containing interactive elements or essential info uses a click-toggled popover'
      ]
    },
    {
      id: 'banner-announcement-bar',
      title: 'Dismissible System Banner & Maintenance Notice',
      subdomain: 'Feedback & Overlays',
      difficulty: 'Foundational',
      summary: 'Display global system announcements (maintenance, offline status, deprecation) cleanly above main content with clear severity icon, action link, and dismiss persistence.',
      standards: ['WAI-ARIA Region / Status'],
      tags: ['banner', 'announcement', 'alerts', 'system-notice'],
      reference: 'https://m3.material.io/components/snackbar/overview',
      lang: 'html',
      code: `<div role="status" class="border-b border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200 flex items-center justify-between gap-4">
  <p>Scheduled database maintenance on Sunday 02:00 UTC (est. 10 min).</p>
  <button type="button" aria-label="Dismiss notice" class="text-amber-300 hover:text-white shrink-0">Dismiss</button>
</div>`,
      pitfalls: [
        'Stacking 3 simultaneous top banners pushes the entire navbar and hero below the fold on mobile',
        'Re-showing a dismissed promo banner on every single route navigation'
      ],
      checklist: [
        'At most one global banner renders at a time',
        'Dismissal persists in storage keyed by announcement ID'
      ]
    },
    {
      id: 'table-column-sorting-headers',
      title: 'Accessible Sortable Table Column Headers',
      subdomain: 'Data Display',
      difficulty: 'Foundational',
      summary: 'Place `<button type="button">` inside `<th aria-sort="ascending|descending|none">` so column sorting works reliably via keyboard and announces sort direction.',
      standards: ['WAI-ARIA APG Table Sort'],
      tags: ['tables', 'sorting', 'aria-sort', 'headers'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/',
      lang: 'tsx',
      code: `<th scope="col" aria-sort={sortBy === 'latency' ? sortDir : 'none'}>
  <button type="button" onClick={() => toggleSort('latency')} className="inline-flex items-center gap-1 font-mono">
    <span>P50 Latency</span>
    <span aria-hidden="true">{sortBy === 'latency' ? (sortDir === 'ascending' ? '↑' : '↓') : '↕'}</span>
  </button>
</th>`,
      pitfalls: [
        'Attaching `onClick` directly to `<th>` instead of an inner `<button>` makes sorting unreachable via Tab key',
        'Omitting `aria-sort` leaves screen reader users unsure whether the column is sorted ascending or descending'
      ],
      checklist: [
        'Sortable headers contain a native `<button>` inside `<th aria-sort=...>`',
        'Active sort column clearly highlights direction with an unambiguous arrow icon'
      ]
    },
    {
      id: 'masonry-media-gallery',
      title: 'Balanced Media & Card Gallery Layout',
      subdomain: 'Layout Patterns',
      difficulty: 'Intermediate',
      summary: 'Present variable-height imagery or inspiration cards cleanly with consistent horizontal gaps, preserved aspect ratios, and logical left-to-right reading order.',
      standards: ['CSS Grid', 'CSS Multi-Column'],
      tags: ['masonry', 'gallery', 'media-grid', 'cards'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Masonry_layout',
      lang: 'css',
      code: `.gallery-columns {
  columns: 3 280px;
  column-gap: 1rem;
}
.gallery-item {
  break-inside: avoid;
  margin-bottom: 1rem;
}`,
      pitfalls: [
        'Using CSS `columns` for interactive forms or sequential articles scrambles top-to-bottom tab order across columns',
        'Omitting `break-inside: avoid` slices cards awkwardly across column boundaries'
      ],
      checklist: [
        'Use `columns` masonry strictly for non-sequential visual galleries; use CSS Grid for interactive catalogs',
        'Every gallery image declares `width` and `height` or `aspect-ratio` to eliminate CLS'
      ]
    },
    {
      id: 'dock-launcher-navigation',
      title: 'Floating Bottom Dock & Quick Switcher',
      subdomain: 'Navigation Patterns',
      difficulty: 'Intermediate',
      summary: 'Anchor a compact floating tool dock for canvas/creative workspaces with crisp active state dots, keyboard shortcuts, and non-blocking viewport clearance.',
      standards: ['Spatial Workspace UI'],
      tags: ['dock', 'canvas-ui', 'toolbar', 'floating-nav'],
      reference: 'https://developer.apple.com/design/human-interface-guidelines/toolbars',
      lang: 'css',
      code: `.canvas-dock {
  position: fixed;
  bottom: max(1rem, env(safe-area-inset-bottom));
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem;
  border-radius: 0.875rem;
  background: rgb(15 23 42 / 90%);
  backdrop-filter: blur(12px);
  border: 1px solid rgb(255 255 255 / 12%);
}`,
      pitfalls: [
        'Letting a floating dock overlap bottom pagination controls or form submit buttons on short viewports',
        'Adding exaggerated macOS-style magnification scaling on hover that shifts neighboring icon targets away from the cursor'
      ],
      checklist: [
        'Main content adds sufficient bottom padding so nothing scrolls hidden behind the dock',
        'Each tool button shows active state, tooltip, and single-key shortcut hint'
      ]
    },
    {
      id: 'search-results-highlighting',
      title: 'Safe Substring Match Highlighting (`<mark>`)',
      subdomain: 'Search & Filtering',
      difficulty: 'Foundational',
      summary: 'Highlight matching query fragments inside search results using semantic `<mark>` tags split safely in JSX without `dangerouslySetInnerHTML`.',
      standards: ['HTML Living Standard', 'XSS Prevention'],
      tags: ['search-highlight', 'mark', 'security', 'search-ui'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/mark',
      lang: 'tsx',
      code: `export function HighlightMatch({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const escaped = q.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&');
  const parts = text.split(new RegExp(\`(\${escaped})\`, 'gi'));
  return <>{parts.map((p, i) => p.toLowerCase() === q.toLowerCase()
    ? <mark key={i} className="bg-sky-400/25 text-sky-200 rounded px-0.5">{p}</mark>
    : <span key={i}>{p}</span>)}</>;
}`,
      pitfalls: [
        'Passing unescaped user regex characters (like `(` or `[`) into `new RegExp(query)` crashes the search UI',
        'Injecting `<mark>` via `innerHTML` opens XSS vulnerabilities when highlighting untrusted text'
      ],
      checklist: [
        'Query strings are regex-escaped before splitting',
        'Rendered purely via React/DOM nodes with zero raw HTML injection'
      ]
    },
    {
      id: 'inline-copyable-secret-field',
      title: 'Revealable & Copyable API Key / Token Display',
      subdomain: 'Developer Interfaces',
      difficulty: 'Foundational',
      summary: 'Mask sensitive keys by default with fixed-width bullets, explicit Show/Hide toggle, one-click Copy confirmation, and clear one-time-display warnings.',
      standards: ['Developer Portal UX', 'Security UX'],
      tags: ['api-key', 'secrets', 'copy', 'developer-ui'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText',
      lang: 'tsx',
      code: `<div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-[#060a12] px-3 py-2 font-mono text-xs">
  <code className="flex-1 truncate text-slate-200">{revealed ? token : 'sk_live_••••••••••••••••8f2a'}</code>
  <button type="button" onClick={() => setRevealed((v) => !v)}>{revealed ? 'Hide' : 'Reveal'}</button>
  <button type="button" onClick={copyToken}>{copied ? 'Copied' : 'Copy'}</button>
</div>`,
      pitfalls: [
        'Displaying full production secrets in plaintext by default risks shoulder-surfing during screen shares',
        'Truncating the token string visually AND accidentally copying the truncated ellipsis string instead of the full value'
      ],
      checklist: [
        'Shows only a short non-sensitive prefix/suffix while masked',
        'Copy always writes the full underlying value with clear confirmation feedback'
      ]
    },
    {
      id: 'card-action-hitbox-pattern',
      title: 'Accessible Clickable Card with Nested Secondary Actions',
      subdomain: 'Layout Patterns',
      difficulty: 'Intermediate',
      summary: 'Avoid invalid nested `<button>` inside `<button>` or clickable `<div>` anti-patterns by scoping primary card clicks to a dedicated heading link/button alongside sibling footer actions.',
      standards: ['HTML Living Standard', 'WCAG 2.2'],
      tags: ['cards', 'nested-buttons', 'semantics', 'accessibility'],
      reference: 'https://inclusive-components.design/cards/',
      lang: 'tsx',
      code: `<article className="rounded-xl border border-slate-800 bg-slate-900 p-4 flex flex-col justify-between">
  <button type="button" onClick={() => onInspect(item)} className="text-left focus-visible:ring-2 focus-visible:ring-sky-400 rounded">
    <h3 className="font-bold text-white">{item.title}</h3>
    <p className="text-xs text-slate-400 mt-1">{item.summary}</p>
  </button>
  <div className="mt-3 pt-2 border-t border-slate-800 flex justify-between">
    <button type="button" onClick={() => onCopy(item)}>Copy</button>
    <button type="button" onClick={() => onInspect(item)}>Inspect →</button>
  </div>
</article>`,
      pitfalls: [
        'Nesting a `<button>` inside an outer clickable `<button>` or `<a>` is invalid HTML and breaks screen readers',
        'Using `<div onClick={...}>` without keyboard handlers locks out Tab/Enter users completely'
      ],
      checklist: [
        'Card uses semantic `<article>` with zero nested interactive elements',
        'Both primary inspection and secondary copy actions are independently keyboard focusable'
      ]
    },
    {
      id: 'read-only-summary-definition-list',
      title: 'Structured Key-Value Inspector (`<dl>` Grid)',
      subdomain: 'Data Display',
      difficulty: 'Foundational',
      summary: 'Render entity metadata (owner, timestamps, region, protocol, version) using semantic `<dl>`, `<dt>`, and `<dd>` elements laid out in a crisp responsive grid.',
      standards: ['HTML Living Standard'],
      tags: ['definition-list', 'metadata', 'inspector', 'semantics'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dl',
      lang: 'html',
      code: `<dl class="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4 text-xs">
  <div><dt class="text-slate-400 uppercase font-mono text-[10px]">Region</dt><dd class="text-white mt-0.5">us-east-1</dd></div>
  <div><dt class="text-slate-400 uppercase font-mono text-[10px]">Runtime</dt><dd class="text-white mt-0.5">Node 22 LTS</dd></div>
</dl>`,
      pitfalls: [
        'Using bare nested `<div><span>` pairs loses programmatic term-to-value association for screen readers',
        'Leaving empty values completely blank instead of displaying a clear em-dash (`—`) or "Not configured"'
      ],
      checklist: [
        'Pairs every `<dt>` and `<dd>` inside a grouping `<div>` (valid HTML5) for clean CSS Grid alignment',
        'Empty values render a consistent fallback placeholder'
      ]
    },
    {
      id: 'stepper-numeric-quantity-control',
      title: 'Accessible Numeric Quantity Stepper Control',
      subdomain: 'Forms & Workflows',
      difficulty: 'Foundational',
      summary: 'Combine decrement (`-`), direct numeric input, and increment (`+`) buttons with `min`/`max` disabling for fast cart and quota adjustments.',
      standards: ['Form UX', 'WCAG 2.2'],
      tags: ['quantity', 'stepper', 'number-input', 'ecommerce'],
      reference: 'https://www.nngroup.com/articles/input-steppers/',
      lang: 'tsx',
      code: `<div className="inline-flex items-center rounded-lg border border-slate-700 bg-slate-900">
  <button type="button" disabled={qty <= min} onClick={() => setQty(qty - 1)} aria-label="Decrease quantity" className="px-3 py-1.5">−</button>
  <input type="text" inputMode="numeric" aria-label="Quantity" value={qty} onChange={handleTyped} className="w-12 text-center bg-transparent font-mono" />
  <button type="button" disabled={qty >= max} onClick={() => setQty(qty + 1)} aria-label="Increase quantity" className="px-3 py-1.5">+</button>
</div>`,
      pitfalls: [
        'Forcing users to click `+` 45 times instead of allowing direct typing in the middle input',
        'Forgetting `aria-label` on `-` and `+` buttons leaves them ambiguous out of context'
      ],
      checklist: [
        'Buttons disable cleanly at `min` and `max` boundaries',
        'Supports both direct typed input and single-click increments'
      ]
    },
    {
      id: 'split-button-primary-menu',
      title: 'Split Action Button (Primary Default + Secondary Menu)',
      subdomain: 'Forms & Workflows',
      difficulty: 'Intermediate',
      summary: 'Unite a frequent primary action ("Merge pull request") with an adjacent caret menu trigger for alternative modes ("Squash and merge", "Rebase") without cluttering the toolbar.',
      standards: ['WAI-ARIA Menu Button APG'],
      tags: ['split-button', 'menu-button', 'actions', 'toolbar'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/',
      lang: 'html',
      code: `<div class="inline-flex rounded-lg overflow-hidden border border-sky-400/40">
  <button type="button" class="bg-sky-500 px-4 py-2 text-xs font-semibold text-white">Deploy Production</button>
  <button type="button" aria-haspopup="menu" aria-expanded="false" aria-label="More deploy options"
    class="bg-sky-600 px-2.5 py-2 text-white border-l border-sky-400/30">▾</button>
</div>`,
      pitfalls: [
        'Making the caret trigger narrower than 32px causes accidental clicks on the primary submit half',
        'Forgetting `aria-label` on the caret half makes the second button nameless'
      ],
      checklist: [
        'Clear hairline divider separates primary button from secondary menu trigger',
        'Menu supports ArrowUp/ArrowDown/Escape keyboard navigation'
      ]
    },
    {
      id: 'scroll-linked-reading-progress',
      title: 'Subtle Reading Progress Bar for Long Documentation',
      subdomain: 'Document & Export UI',
      difficulty: 'Foundational',
      summary: 'Place a crisp 2–3px progress hairline along the bottom edge of the sticky header so readers gauge remaining length on long technical articles.',
      standards: ['CSS Scroll-Driven Animations'],
      tags: ['reading-progress', 'documentation', 'scroll', 'indicator'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/scroll',
      lang: 'css',
      code: `.reading-bar {
  position: fixed; top: 0; left: 0; right: 0; height: 3px;
  background: var(--accent);
  transform-origin: left center;
  animation: grow-bar linear both;
  animation-timeline: scroll(root block);
}
@keyframes grow-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }`,
      pitfalls: [
        'Animating `width` on JS `scroll` events causes layout thrashing—use GPU `scaleX()` or CSS `animation-timeline: scroll()`',
        'Adding reading progress bars to short dashboard screens adds pointless visual clutter'
      ],
      checklist: [
        'Uses compositor-only `scaleX` transform with `pointer-events: none`',
        'Hidden or static when content does not exceed viewport height'
      ]
    },
    {
      id: 'table-of-contents-scrollspy',
      title: 'Sticky On-Page Table of Contents with Active Scroll-Spy',
      subdomain: 'Document & Export UI',
      difficulty: 'Intermediate',
      summary: 'Track the currently visible heading in long documentation via `IntersectionObserver` and highlight the corresponding TOC anchor with `aria-current="location"`.',
      standards: ['IntersectionObserver API', 'WAI-ARIA'],
      tags: ['table-of-contents', 'scrollspy', 'docs', 'navigation'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API',
      lang: 'ts',
      code: `const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries.find((e) => e.isIntersecting);
    if (visible?.target.id) setActiveId(visible.target.id);
  },
  { rootMargin: '-15% 0px -70% 0px' }
);`,
      pitfalls: [
        'Forgetting `scroll-margin-top` on anchored headings causes clicked TOC links to land hidden underneath the sticky navbar',
        'Running `getBoundingClientRect()` on every scroll event instead of `IntersectionObserver` wastes main-thread budget'
      ],
      checklist: [
        'All anchored headings declare `scroll-margin-top: 5rem` matching the sticky header height',
        'Active TOC link sets `aria-current="location"`'
      ]
    },
    {
      id: 'inline-callout-admonitions',
      title: 'Semantic Documentation Callouts (Note, Tip, Warning, Danger)',
      subdomain: 'Document & Export UI',
      difficulty: 'Foundational',
      summary: 'Frame critical technical caveats in left-accented callout blocks combining an unmistakable icon, explicit severity heading, and tinted surface.',
      standards: ['Technical Documentation UX'],
      tags: ['callout', 'admonition', 'warning', 'docs'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
      lang: 'html',
      code: `<aside aria-label="Warning" class="rounded-xl border-l-4 border-amber-400 bg-amber-500/10 p-4 text-sm text-amber-100">
  <p class="font-semibold text-amber-300">Warning: Raw Request Body Required</p>
  <p class="mt-1 text-slate-300">Parse webhook signatures before applying JSON body middleware.</p>
</aside>`,
      pitfalls: [
        'Wrapping every normal paragraph in callout boxes numbs readers to real security warnings',
        'Using only a left border color without a bold severity title ("Warning:", "Tip:")'
      ],
      checklist: [
        'Every callout has an explicit text label ("Note", "Warning", "Danger") alongside color and icon',
        'Text contrast inside tinted surfaces exceeds 4.5:1'
      ]
    },
    {
      id: 'interactive-sandbox-split-studio',
      title: 'Live Editor + Tabbed Preview Workbench UI',
      subdomain: 'Developer Interfaces',
      difficulty: 'Intermediate',
      summary: 'Pair a schema/code editor pane with real-time diagnostic, preview, and output tabs plus curated one-click presets so users evaluate tooling in seconds.',
      standards: ['Developer Tool UX'],
      tags: ['playground', 'studio', 'live-preview', 'workbench'],
      reference: 'https://www.nngroup.com/articles/direct-manipulation/',
      lang: 'tsx',
      code: `<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
  <section aria-label="Editor"><textarea value={source} onChange={onChange} spellCheck={false} /></section>
  <section aria-label="Live preview">{renderPreview(source)}</section>
</div>`,
      pitfalls: [
        'Crashing the entire preview pane on a single intermediate JSON syntax keystroke instead of displaying a clear inline diagnostic banner',
        'Forgetting `spellCheck={false}` on code `<textarea>` covers JSON keys in distracting red squiggles'
      ],
      checklist: [
        'Malformed input degrades gracefully into inline parse diagnostics with zero unhandled exceptions',
        'Includes real one-click presets and stacks vertically cleanly on mobile'
      ]
    },
    {
      id: 'inline-avatar-account-menu',
      title: 'Workspace Switcher & Account Menu Pattern',
      subdomain: 'Navigation Patterns',
      difficulty: 'Intermediate',
      summary: 'Unify profile details, workspace switching, theme toggle, and Sign Out inside a clearly sectioned menu button anchored to the header edge.',
      standards: ['WAI-ARIA Menu Button APG'],
      tags: ['account-menu', 'workspace-switcher', 'dropdown', 'saas'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/',
      lang: 'html',
      code: `<div role="menu" aria-label="Account menu" class="w-56 rounded-xl border border-slate-800 bg-slate-900 p-1.5 shadow-2xl">
  <div class="px-3 py-2 border-b border-slate-800 text-xs">
    <p class="font-semibold text-white truncate">Alex Rivera</p>
    <p class="text-slate-400 truncate">alex@acme.dev</p>
  </div>
  <button role="menuitem" type="button" class="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-slate-800">Settings</button>
  <button role="menuitem" type="button" class="w-full text-left px-3 py-2 text-sm rounded-lg text-rose-400 hover:bg-rose-500/10">Sign out</button>
</div>`,
      pitfalls: [
        'Long email addresses overflowing the fixed 220px menu box without `truncate`',
        'Menu opening off the right edge of the viewport instead of right-aligning (`right-0`)'
      ],
      checklist: [
        'Separates destructive "Sign out" with a divider at the bottom',
        'Supports Escape dismissal and returns focus to the avatar button'
      ]
    },
    {
      id: 'filter-pill-bar-scrollable',
      title: 'Single-Line Scrollable Category Filter Rail',
      subdomain: 'Search & Filtering',
      difficulty: 'Foundational',
      summary: 'Present category filters with live counts in a clean horizontal scroll rail on mobile and balanced wrap on desktop, marking active items with `aria-pressed`.',
      standards: ['WAI-ARIA Button'],
      tags: ['category-filters', 'chips', 'aria-pressed', 'catalog'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-pressed',
      lang: 'tsx',
      code: `<div className="flex items-center gap-2 overflow-x-auto md:flex-wrap pb-1 no-scrollbar">
  {domains.map((d) => (
    <button key={d.id} type="button" aria-pressed={active === d.id} onClick={() => setActive(d.id)}
      className={\`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border \${active === d.id ? 'bg-violet-500/15 text-violet-200 border-violet-400' : 'bg-slate-900 text-slate-400 border-slate-800'}\`}>
      {d.label} ({d.count})
    </button>
  ))}
</div>`,
      pitfalls: [
        'Forgetting `shrink-0 whitespace-nowrap` squashes filter labels into ugly 2-line slivers on mobile',
        'Omitting `aria-pressed` hides which filter is currently selected from screen readers'
      ],
      checklist: [
        'Every filter toggle exposes `aria-pressed` and live item count',
        'Active filter contrasts cleanly against inactive peers'
      ]
    },
    {
      id: 'accordion-faq-disclosure',
      title: 'Accessible Accordion & FAQ Disclosure List',
      subdomain: 'Content Patterns',
      difficulty: 'Foundational',
      summary: 'Structure collapsible FAQ and filter sections using headings wrapping `<button aria-expanded aria-controls>` or native `<details>` with rotating chevron cues.',
      standards: ['WAI-ARIA APG Accordion', 'HTML Details'],
      tags: ['accordion', 'faq', 'disclosure', 'aria-expanded'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/accordion/',
      lang: 'html',
      code: `<div class="divide-y divide-slate-800 border-y border-slate-800">
  <details class="group py-4">
    <summary class="flex cursor-pointer list-none items-center justify-between font-medium text-white">
      <span>How are UI/UX skills structured?</span>
      <span class="transition-transform group-open:rotate-180" aria-hidden="true">▾</span>
    </summary>
    <p class="mt-3 text-sm text-slate-300">Each skill ships SKILL.md and metadata.json with real code and checklists.</p>
  </details>
</div>`,
      pitfalls: [
        'Forcing auto-collapse of open sections when users open a second section can cause jarring scroll jumps on long panels',
        'Using `<div>` triggers instead of `<button>` or `<summary>` breaks Space/Enter keyboard toggling'
      ],
      checklist: [
        'Triggers are native `<button>` or `<summary>` elements with clear expand/collapse rotation indicator',
        'Hidden content stays searchable via `hidden="until-found"` or native `<details>` in Chromium'
      ]
    },
    {
      id: 'email-safe-responsive-ui',
      title: 'Transactional Email Responsive UI Architecture',
      subdomain: 'Document & Export UI',
      difficulty: 'Intermediate',
      summary: 'Design high-deliverability transactional emails (receipts, OTPs, alerts) using single-column <=600px max width, bulletproof CTA buttons, system fonts, and dark-mode contrast guards.',
      standards: ['Email Client Rendering Standards'],
      tags: ['email-ui', 'transactional', 'responsive', 'bulletproof-buttons'],
      reference: 'https://www.caniemail.com/',
      lang: 'html',
      code: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;font-family:-apple-system,Segoe UI,Roboto,sans-serif;">
  <tr><td style="padding:24px;">
    <a href="https://example.com/verify" style="display:inline-block;background:#0284c7;color:#ffffff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;">Verify Email</a>
  </td></tr>
</table>`,
      pitfalls: [
        'Relying on CSS Grid or Flexbox in HTML emails breaks layout completely in Outlook desktop clients',
        'Sending transparent dark logos without a light container makes them vanish in Apple Mail/Gmail dark mode'
      ],
      checklist: [
        'Includes plain-text fallback URL beneath primary CTA button',
        'Tested across light and dark email client color inversions'
      ]
    },
    {
      id: 'inline-metric-progress-bar',
      title: 'Quota & Usage Meter Bar (`<meter>` / Progressbar)',
      subdomain: 'Data Display',
      difficulty: 'Foundational',
      summary: 'Visualize bounded resource usage (storage, API quota, seats) using clear numerator/denominator labels, threshold color shifts (normal/warning/critical), and accessible value semantics.',
      standards: ['HTML Meter Element', 'WAI-ARIA'],
      tags: ['quota', 'meter', 'usage-bar', 'billing-ui'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meter',
      lang: 'tsx',
      code: `<div className="space-y-1.5">
  <div className="flex justify-between text-xs font-mono">
    <span className="text-slate-300">Monthly API Calls</span>
    <span className="text-slate-400 tabular-nums">{used.toLocaleString()} / {limit.toLocaleString()}</span>
  </div>
  <div role="progressbar" aria-label="Monthly API Calls" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}
    className="h-2 rounded-full bg-slate-800 overflow-hidden">
    <div className={\`h-full rounded-full \${pct > 90 ? 'bg-rose-500' : pct > 75 ? 'bg-amber-400' : 'bg-sky-400'}\`} style={{ width: \`\${Math.min(100, pct)}%\` }} />
  </div>
</div>`,
      pitfalls: [
        'Rendering a progress bar with zero exact numeric text forces users to guess how close they are to quota',
        'Allowing `width > 100%` when overage occurs breaks container clipping'
      ],
      checklist: [
        'Bar width is clamped between 0% and 100% while text displays exact overage if exceeded',
        'Threshold warnings (>75%, >90%) pair color shift with explicit warning copy'
      ]
    },
    {
      id: 'interactive-data-legend-filter',
      title: 'Interactive Chart Legend & Series Toggle',
      subdomain: 'Data Display',
      difficulty: 'Intermediate',
      summary: 'Turn chart legends into focusable toggle buttons so users isolate or compare individual series cleanly without cluttering the visualization.',
      standards: ['Data Visualization Accessibility'],
      tags: ['charts', 'legend', 'filtering', 'data-viz'],
      reference: 'https://www.w3.org/WAI/tutorials/images/complex/',
      lang: 'tsx',
      code: `<div className="flex flex-wrap gap-2" role="group" aria-label="Toggle chart series">
  {series.map((s) => (
    <button key={s.id} type="button" aria-pressed={visible.has(s.id)} onClick={() => toggleSeries(s.id)}
      className={\`inline-flex items-center gap-2 px-2.5 py-1 rounded text-xs \${visible.has(s.id) ? 'text-white' : 'text-slate-500 line-through'}\`}>
      <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: s.color }} aria-hidden="true" />
      <span>{s.label}</span>
    </button>
  ))}
</div>`,
      pitfalls: [
        'Using 12 nearly identical shades of blue across chart series makes legend matching impossible',
        'Placing legends far from the chart forces constant back-and-forth eye travel'
      ],
      checklist: [
        'Disabled series strike through text and dim swatch cleanly',
        'Direct end-of-line labels are preferred when charting <= 4 lines'
      ]
    },
    {
      id: 'sticky-footer-form-actions',
      title: 'Sticky Action Footer for Long Editors & Drawers',
      subdomain: 'Forms & Workflows',
      difficulty: 'Foundational',
      summary: 'Pin Save/Cancel controls cleanly at the bottom of scrollable side drawers or long configuration screens with a subtle top border and dirty-state cue.',
      standards: ['Form UX', 'CSS Position Sticky'],
      tags: ['sticky-footer', 'forms', 'drawers', 'save-bar'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/position',
      lang: 'css',
      code: `.drawer-shell { display: flex; flex-direction: column; height: 100%; }
.drawer-body { flex: 1; overflow-y: auto; padding: 1.5rem; }
.drawer-footer {
  flex-shrink: 0;
  border-top: 1px solid var(--border-subtle);
  background: var(--surface-1);
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}`,
      pitfalls: [
        'Making the entire drawer scroll as one container hides the Save button until users scroll to the bottom',
        'Allowing the Save button to remain ambiguously active when no changes were made or during in-flight submission'
      ],
      checklist: [
        'Drawer body scrolls independently between fixed header and fixed footer',
        'Footer indicates unsaved changes cleanly and disables submit while saving'
      ]
    },
    {
      id: 'hero-social-proof-strip',
      title: 'Restrained Proof & Metrics Strip Below Hero',
      subdomain: 'Marketing & Conversion UI',
      difficulty: 'Foundational',
      summary: 'Anchor hero claims with a crisp, scannable 3–4 metric or partner strip using monospace tabular numbers and calm neutral dividers.',
      standards: ['Editorial Landing UX'],
      tags: ['social-proof', 'stats-strip', 'hero', 'trust'],
      reference: 'https://www.nngroup.com/articles/trustworthy-design/',
      lang: 'html',
      code: `<dl class="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-800 rounded-xl border border-slate-800 bg-slate-900 p-4 text-center">
  <div class="p-2"><dt class="text-xs text-slate-400">API Skills</dt><dd class="text-2xl font-mono font-bold text-sky-400 tabular-nums">141</dd></div>
  <div class="p-2"><dt class="text-xs text-slate-400">UI/UX Skills</dt><dd class="text-2xl font-mono font-bold text-violet-400 tabular-nums">466</dd></div>
</dl>`,
      pitfalls: [
        'Displaying full-color clashing third-party logos at wildly different visual weights steals focus from the hero CTA',
        'Inflating fake vanity counters undermines developer credibility'
      ],
      checklist: [
        'Every displayed number is real, verifiable, and formatted cleanly with `tabular-nums`',
        'Grid adapts cleanly from 2 columns on mobile to 4 columns on desktop without orphan cells'
      ]
    },
    {
      id: 'inline-expandable-table-row',
      title: 'Expandable Detail Table Rows (Master-Detail in Table)',
      subdomain: 'Data Display',
      difficulty: 'Intermediate',
      summary: 'Reveal secondary metadata, stack traces, or line items directly beneath a table row via an explicit chevron `<button aria-expanded>` without navigating away.',
      standards: ['HTML Tables', 'WAI-ARIA'],
      tags: ['expandable-rows', 'tables', 'drilldown', 'data-display'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tr',
      lang: 'tsx',
      code: `<tr>
  <td>
    <button type="button" aria-expanded={open} aria-controls={\`row-\${row.id}\`} onClick={() => toggle(row.id)}
      aria-label={\`\${open ? 'Collapse' : 'Expand'} details for \${row.name}\`}>
      {open ? '▾' : '▸'}
    </button>
  </td>
  <td>{row.name}</td>
</tr>
{open && <tr id={\`row-\${row.id}\`}><td colSpan={colCount} className="bg-slate-950 p-4">{renderDetails(row)}</td></tr>}`,
      pitfalls: [
        'Hardcoding `colSpan={4}` when a 5th column is later added breaks table border alignment',
        'Opening expanded content inside a non-`<tr>` `<div>` inside `<tbody>` produces invalid DOM nesting'
      ],
      checklist: [
        'Detail row is a valid `<tr><td colSpan={columns.length}>`',
        'Toggle button uses `aria-expanded` and descriptive `aria-label`'
      ]
    },
    {
      id: 'zero-layout-shift-image-card',
      title: 'Aspect-Ratio Locked Media Card with Caption Scrim',
      subdomain: 'Visual Surface Patterns',
      difficulty: 'Foundational',
      summary: 'Lock card imagery to explicit `aspect-ratio` containers with `object-fit: cover` and lazy decoding so grids paint smoothly with zero layout shift.',
      standards: ['Core Web Vitals CLS', 'HTML Image Decoding'],
      tags: ['media-card', 'aspect-ratio', 'cls', 'images'],
      reference: 'https://web.dev/articles/optimize-cls',
      lang: 'html',
      code: `<figure class="relative aspect-[16/9] overflow-hidden rounded-xl bg-slate-900">
  <img src="/preview.webp" alt="Interactive graph explorer view" loading="lazy" decoding="async"
    class="h-full w-full object-cover" />
  <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-sm text-white">
    Interactive Graph Explorer
  </figcaption>
</figure>`,
      pitfalls: [
        'Omitting `aspect-ratio` or explicit dimensions causes cards to snap open asynchronously and jump the viewport',
        'Applying `loading="lazy"` to the primary above-the-fold LCP hero image delays initial paint'
      ],
      checklist: [
        'Above-the-fold hero images use eager loading + `fetchpriority="high"`; below-the-fold images use `loading="lazy"`',
        'Overlay captions always sit on a dark gradient scrim ensuring >= 4.5:1 contrast'
      ]
    },
    {
      id: 'inline-filter-search-header',
      title: 'Unified Catalog Toolbar (Search + Facets + Live Counter)',
      subdomain: 'Search & Filtering',
      difficulty: 'Foundational',
      summary: 'Consolidate catalog search input, clear button, key dropdown/chip filters, and a live results counter into one balanced control band above the grid.',
      standards: ['Catalog UX Patterns'],
      tags: ['catalog-toolbar', 'search', 'filter-bar', 'ergonomics'],
      reference: 'https://www.nngroup.com/articles/site-search-suggestions/',
      lang: 'tsx',
      code: `<div className="flex flex-col md:flex-row md:items-center gap-3">
  <div className="relative flex-1">
    <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search 466 UI/UX skills..." aria-label="Search UI/UX skills" className="w-full pl-10 pr-9 py-2.5 rounded-xl" />
    {q && <button type="button" onClick={() => setQ('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2">×</button>}
  </div>
  <output aria-live="polite" className="text-xs font-mono text-slate-400 shrink-0">{filteredCount} of {totalCount} skills</output>
</div>`,
      pitfalls: [
        'Omitting a Clear (`×`) button forces users to manually select-all and backspace inside search inputs',
        'Triggering full page reloads on every filter change destroys rapid exploratory browsing'
      ],
      checklist: [
        'Search input includes explicit `aria-label` and one-click clear button when non-empty',
        'Filtered count updates inside an `<output aria-live="polite">` element'
      ]
    },
    {
      id: 'browser-terminal-emulator-ui',
      title: 'Interactive Browser CLI Terminal & Preset Runner UI',
      subdomain: 'Developer Interfaces',
      difficulty: 'Intermediate',
      summary: 'Build an authentic developer CLI simulator with quick-run command chips, clickable entity links in output, container-scoped auto-scroll, and live `performance.now()` metrics.',
      standards: ['Developer Experience UI'],
      tags: ['terminal', 'cli-ui', 'developer-tools', 'interactive'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Performance/now',
      lang: 'tsx',
      code: `// Scroll ONLY the terminal container after user interaction — never scrollIntoView the entire page on mount
useEffect(() => {
  if (!hasInteractedRef.current || !containerRef.current) return;
  containerRef.current.scrollTop = containerRef.current.scrollHeight;
}, [logs]);`,
      pitfalls: [
        'Calling `scrollIntoView()` on initial component mount yanks the user’s viewport abruptly to the bottom of the page',
        'Hardcoding fake millisecond timings destroys trust with technical users inspecting source code'
      ],
      checklist: [
        'Auto-scroll stays strictly inside the terminal log pane and never runs on initial mount',
        'Benchmark timings reflect genuine `performance.now()` execution measurements'
      ]
    }
  ]
};
