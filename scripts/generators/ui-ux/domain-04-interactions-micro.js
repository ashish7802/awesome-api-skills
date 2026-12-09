// Domain 04: Interactions, Micro-Interactions, Keyboard UX, Forms & Gestures (58 authentic skills)
module.exports = {
  id: '04-interactions-micro',
  label: 'Interactions & Micro-UX',
  description: 'Keyboard navigation architecture, focus management, optimistic UI, undo/redo, form validation ergonomics, gestures, pointer handling, and URL state sync.',
  skills: [
    {
      id: 'keyboard-shortcut-architecture',
      title: 'Safe Global Keyboard Shortcut Architecture',
      subdomain: 'Keyboard UX',
      difficulty: 'Intermediate',
      summary: 'Design ergonomic keyboard shortcuts that ignore editable targets (`input`, `textarea`, `select`, `contentEditable`), respect OS modifier conventions, and expose a discoverable `?` legend.',
      standards: ['WCAG 2.2 SC 2.1.4 Character Key Shortcuts'],
      tags: ['shortcuts', 'keyboard', 'hotkeys', 'wcag-2-1-4'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html',
      lang: 'ts',
      code: `export function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
}`,
      pitfalls: [
        'Triggering single-letter shortcuts while the user is typing inside a search box or form field',
        'Shipping single-character shortcuts without a way to disable or remap them violates WCAG 2.2 SC 2.1.4'
      ],
      checklist: [
        'Global shortcut listener exits immediately when `isEditableTarget(e.target)` is true',
        'Mod+K uses `e.metaKey || e.ctrlKey` so both macOS and Windows/Linux work naturally'
      ]
    },
    {
      id: 'roving-tabindex-pattern',
      title: 'Roving `tabindex` Composite Widget Navigation',
      subdomain: 'Keyboard UX',
      difficulty: 'Intermediate',
      summary: 'Keep composite controls (toolbars, tab lists, radio groups, grids) as a single Tab stop (`tabIndex={0}` on active item, `-1` on siblings) traversed via Arrow keys, Home, and End.',
      standards: ['WAI-ARIA APG Keyboard Interface'],
      tags: ['roving-tabindex', 'toolbar', 'tabs', 'arrow-keys'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/',
      lang: 'tsx',
      code: `function onKeyDown(e: React.KeyboardEvent, idx: number, count: number) {
  let next = idx;
  if (e.key === 'ArrowRight') next = (idx + 1) % count;
  else if (e.key === 'ArrowLeft') next = (idx - 1 + count) % count;
  else if (e.key === 'Home') next = 0;
  else if (e.key === 'End') next = count - 1;
  else return;
  e.preventDefault();
  setActiveIndex(next);
  itemRefs.current[next]?.focus();
}`,
      pitfalls: [
        'Leaving 20 toolbar buttons all at `tabIndex="0"` forces keyboard users to press Tab 20 times just to reach main content',
        'Forgetting `e.preventDefault()` on ArrowUp/ArrowDown scrolls the entire page behind the menu'
      ],
      checklist: [
        'Exactly one item in the composite group has `tabIndex={0}` at any time',
        'Supports Arrow keys, Home, and End cleanly'
      ]
    },
    {
      id: 'modal-focus-trap-restoration',
      title: 'Modal Focus Trap & Trigger Focus Restoration',
      subdomain: 'Keyboard UX',
      difficulty: 'Intermediate',
      summary: 'Move focus into newly opened dialogs, cycle Tab/Shift+Tab strictly within modal controls, and restore focus to the invoking trigger button upon close.',
      standards: ['WAI-ARIA APG Dialog Modal', 'HTML Dialog'],
      tags: ['focus-trap', 'focus-restoration', 'modal', 'keyboard'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/',
      lang: 'ts',
      code: `export function useRestoreFocus(isOpen: boolean) {
  const previousRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (isOpen) {
      previousRef.current = document.activeElement as HTMLElement | null;
      return () => { previousRef.current?.focus(); };
    }
  }, [isOpen]);
}`,
      pitfalls: [
        'Closing a modal without restoring focus drops keyboard users all the way back to `<body>` at the top of the document',
        'Allowing Tab to escape behind a dark modal backdrop into hidden page links'
      ],
      checklist: [
        'Prefer native `<dialog>.showModal()` or mark sibling app root `inert` while modal is open',
        'Closing via Escape, Close button, or backdrop click restores focus to the opener'
      ]
    },
    {
      id: 'optimistic-ui-with-rollback',
      title: 'Optimistic UI Mutations with Safe Error Rollback',
      subdomain: 'State & Feedback',
      difficulty: 'Intermediate',
      summary: 'Apply instant local state updates on user actions (likes, bookmarks, status toggles, reorders) and roll back cleanly with an inline error toast if the server request fails.',
      standards: ['React useOptimistic', 'Perceived Performance'],
      tags: ['optimistic-ui', 'rollback', 'latency', 'mutations'],
      reference: 'https://react.dev/reference/react/useOptimistic',
      lang: 'ts',
      code: `export async function toggleBookmarkOptimistic(
  prev: boolean,
  setBookmarked: (v: boolean) => void,
  persist: (next: boolean) => Promise<void>
) {
  const next = !prev;
  setBookmarked(next);
  try {
    await persist(next);
  } catch (err) {
    setBookmarked(prev); // Deterministic rollback on failure
    throw err;
  }
}`,
      pitfalls: [
        'Using optimistic UI for irreversible financial charges or permanent deletions where rollback is misleading',
        'Failing to handle out-of-order responses when users rapidly toggle the same switch 4 times'
      ],
      checklist: [
        'Rollback restores the exact prior snapshot and explains why the change could not be saved',
        'In-flight mutations reconcile cleanly against canonical server responses'
      ]
    },
    {
      id: 'undo-redo-command-history',
      title: 'Undo/Redo Stack (`Cmd+Z` / `Cmd+Shift+Z`) & Soft-Delete Undo',
      subdomain: 'State & Feedback',
      difficulty: 'Intermediate',
      summary: 'Empower fearless editing by maintaining bounded immutable past/future history stacks in editors and timed Undo toasts for list item deletions.',
      standards: ['Nielsen Heuristic #3', 'HCI'],
      tags: ['undo', 'redo', 'history-stack', 'editing'],
      reference: 'https://www.nngroup.com/articles/user-control-and-freedom/',
      lang: 'ts',
      code: `export interface HistoryState<T> { past: T[]; present: T; future: T[]; }
export function undo<T>(h: HistoryState<T>): HistoryState<T> {
  if (h.past.length === 0) return h;
  const previous = h.past[h.past.length - 1];
  return { past: h.past.slice(0, -1), present: previous, future: [h.present, ...h.future] };
}`,
      pitfalls: [
        'Storing unbounded full-document clones on every single keystroke leaks gigabytes of RAM—coalesce rapid typing bursts and cap history length (e.g. 50–100 states)',
        'Intercepting `Cmd+Z` globally while a native `<input>` has focus breaks standard browser text undo'
      ],
      checklist: [
        'Supports both `Cmd+Z` / `Ctrl+Z` (Undo) and `Cmd+Shift+Z` / `Ctrl+Y` (Redo)',
        'Shows disabled state clearly when past or future stack is empty'
      ]
    },
    {
      id: 'form-validation-timing',
      title: 'Reward Early, Punish Late Form Validation Timing',
      subdomain: 'Form Ergonomics',
      difficulty: 'Foundational',
      summary: 'Wait until field blur or form submit before showing an error on a pristine input, then validate live on every keystroke so the error clears the moment the user fixes it.',
      standards: ['Form UX Best Practices', 'WCAG 2.2 SC 3.3.1'],
      tags: ['form-validation', 'blur', 'inline-errors', 'ergonomics'],
      reference: 'https://www.smashingmagazine.com/2022/09/inline-validation-web-forms-ux/',
      lang: 'ts',
      code: `export function shouldShowFieldError(touched: boolean, submitted: boolean, error?: string): boolean {
  return Boolean(error && (touched || submitted));
}`,
      pitfalls: [
        'Screaming "Invalid email address!" in bright red the instant the user types the first letter `a`',
        'Keeping a red error banner stuck on screen after the user has corrected the field until they click Submit again'
      ],
      checklist: [
        'Errors appear only after blur or submit; errors vanish immediately on valid input',
        'On submit failure, focus jumps smoothly to the first invalid field'
      ]
    },
    {
      id: 'idempotent-submit-double-click-guard',
      title: 'Double-Click Submit Protection & Button Width Lock',
      subdomain: 'Form Ergonomics',
      difficulty: 'Foundational',
      summary: 'Prevent duplicate API requests by locking submission state during in-flight promises while preserving exact button width so surrounding controls never shift.',
      standards: ['Form UX', 'API Idempotency'],
      tags: ['double-submit', 'loading-button', 'idempotency', 'forms'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form',
      lang: 'tsx',
      code: `<button type="submit" disabled={submitting} aria-busy={submitting}
  className="relative inline-flex items-center justify-center min-w-[140px] px-4 py-2 rounded-lg bg-sky-500 text-white">
  <span className={submitting ? 'opacity-0' : ''}>Create Key</span>
  {submitting && <span className="absolute text-xs font-mono">Creating…</span>}
</button>`,
      pitfalls: [
        'Using `disabled` during loading without keeping the button in a readable busy state can drop focus on click—alternatively use `aria-disabled="true"` and early-return in `onSubmit`',
        'Swapping a wide label for a tiny 16px spinner shrinks the button and shifts the entire footer bar'
      ],
      checklist: [
        'Button width stays locked when transitioning to loading state',
        'Early-returns on `if (submitting) return;` inside submit handler to guarantee single flight'
      ]
    },
    {
      id: 'autosave-dirty-state-guard',
      title: 'Debounced Autosave & Unsaved Changes Navigation Guard',
      subdomain: 'Form Ergonomics',
      difficulty: 'Intermediate',
      summary: 'Persist document edits automatically after brief idle pause (600–1000ms) with a live status indicator, and warn via `beforeunload` only when dirty unsaved edits exist.',
      standards: ['HTML beforeunload Event'],
      tags: ['autosave', 'dirty-state', 'beforeunload', 'data-loss'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event',
      lang: 'ts',
      code: `useEffect(() => {
  if (!isDirty) return;
  const onBeforeUnload = (e: BeforeUnloadEvent) => {
    e.preventDefault();
    e.returnValue = '';
  };
  window.addEventListener('beforeunload', onBeforeUnload);
  return () => window.removeEventListener('beforeunload', onBeforeUnload);
}, [isDirty]);`,
      pitfalls: [
        'Leaving a `beforeunload` listener registered unconditionally disables browser back-forward cache (bfcache) and annoys users leaving clean pages',
        'Auto-saving on every keystroke without debouncing floods API endpoints and races older responses against newer edits'
      ],
      checklist: [
        'Registers `beforeunload` strictly when `isDirty === true` and unregisters immediately on save',
        'Displays clear Saving / Saved / Save Failed status indicator'
      ]
    },
    {
      id: 'debounced-abortable-live-search',
      title: 'Debounced Remote Search with `AbortController` Race Prevention',
      subdomain: 'Search & Navigation',
      difficulty: 'Intermediate',
      summary: 'Debounce network search calls by 200–300ms and cancel superseded requests via `AbortController` so slow earlier responses never overwrite fresh query results.',
      standards: ['Fetch API', 'AbortController'],
      tags: ['debounce', 'abort-controller', 'race-condition', 'live-search'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController',
      lang: 'ts',
      code: `useEffect(() => {
  const controller = new AbortController();
  const timer = setTimeout(async () => {
    try {
      const res = await fetch(\`/api/search?q=\${encodeURIComponent(query)}\`, { signal: controller.signal });
      setResults(await res.json());
    } catch (err) {
      if ((err as Error).name !== 'AbortError') setError('Search failed');
    }
  }, 220);
  return () => { clearTimeout(timer); controller.abort(); };
}, [query]);`,
      pitfalls: [
        'Ignoring request ordering lets a slow 900ms response for `"st"` overwrite a fast 120ms response for `"stripe"`',
        'Treating `AbortError` as a user-facing error flashes red error banners on normal typing'
      ],
      checklist: [
        'Cancels prior in-flight requests cleanly via `AbortController`',
        'Silently ignores `AbortError` while surfacing genuine network errors'
      ]
    },
    {
      id: 'deep-linkable-url-filter-state',
      title: 'Shareable URL Query-Param State Sync',
      subdomain: 'Search & Navigation',
      difficulty: 'Intermediate',
      summary: 'Sync active tabs, search queries, filters, and sort orders to URL query parameters (`URLSearchParams`) using `replaceState` so links are shareable and Back works naturally.',
      standards: ['URLSearchParams API', 'History API'],
      tags: ['url-state', 'deep-linking', 'filters', 'history'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams',
      lang: 'ts',
      code: `export function syncFilterUrl(params: Record<string, string>) {
  const url = new URL(window.location.href);
  for (const [k, v] of Object.entries(params)) {
    if (v && v !== 'All') url.searchParams.set(k, v);
    else url.searchParams.delete(k);
  }
  window.history.replaceState(null, '', url.toString());
}`,
      pitfalls: [
        'Calling `history.pushState` on every search keystroke pollutes browser history with 20 broken Back entries',
        'Leaving default `"All"` or empty params in URLs creates messy links'
      ],
      checklist: [
        'Uses `replaceState` for live typing/filters and `pushState` for distinct view transitions',
        'Reloading or pasting a filtered URL restores the exact view cleanly'
      ]
    },
    {
      id: 'hover-intent-safe-triangle',
      title: 'Safe Triangle & Hover-Intent Delay for Nested Submenus',
      subdomain: 'Pointer Ergonomics',
      difficulty: 'Advanced',
      summary: 'Prevent nested flyout menus from snapping closed when users move diagonally from a parent item toward a submenu item by applying a brief exit grace delay or geometric safe triangle.',
      standards: ['Pointer Ergonomics', 'HCI'],
      tags: ['safe-triangle', 'hover-intent', 'submenu', 'menus'],
      reference: 'https://bjk5.com/post/44698559168/breaking-down-amazons-mega-dropdown',
      lang: 'ts',
      code: `// Grace timer allows diagonal cursor movement across adjacent rows into open submenu
let closeTimer: ReturnType<typeof setTimeout> | undefined;
export function scheduleSubmenuClose(cb: () => void, delayMs = 180) {
  clearTimeout(closeTimer);
  closeTimer = setTimeout(cb, delayMs);
}
export function cancelSubmenuClose() { clearTimeout(closeTimer); }`,
      pitfalls: [
        'Zero-tolerance `:hover` submenus force users to navigate strict 90-degree L-shaped mouse corridors',
        'Relying exclusively on hover locks out touch-screen and keyboard users'
      ],
      checklist: [
        'Diagonal pointer travel from parent trigger into child submenu stays open reliably',
        'Click and ArrowRight/Enter also open submenus cleanly'
      ]
    },
    {
      id: 'shift-click-range-selection',
      title: 'Multi-Selection with Shift+Click Range & Ctrl/Cmd Toggle',
      subdomain: 'Productivity UX',
      difficulty: 'Intermediate',
      summary: 'Support desktop productivity selection patterns: anchor last clicked row index so Shift+Click selects the contiguous range cleanly without highlighting accidental DOM text.',
      standards: ['Desktop & Enterprise UX'],
      tags: ['shift-click', 'range-select', 'multi-select', 'tables'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent/shiftKey',
      lang: 'ts',
      code: `export function selectRange<T extends string>(orderedIds: T[], anchorIdx: number, targetIdx: number): T[] {
  const [start, end] = anchorIdx < targetIdx ? [anchorIdx, targetIdx] : [targetIdx, anchorIdx];
  return orderedIds.slice(start, end + 1);
}`,
      pitfalls: [
        'Shift+Click triggers jarring blue browser text selection across 15 table rows unless checkbox labels suppress selection on shift-click',
        'Forgetting to update the anchor index on normal clicks causes unexpected range jumps'
      ],
      checklist: [
        'Shift+Click selects inclusive range between last interacted row and current row',
        'Accessible individual checkboxes remain operable without modifier keys'
      ]
    },
    {
      id: 'unified-pointer-events-handling',
      title: 'Unified Pointer Events (`pointerdown` / `setPointerCapture`)',
      subdomain: 'Pointer Ergonomics',
      difficulty: 'Intermediate',
      summary: 'Handle mouse, touch, and stylus uniformly through Pointer Events with `setPointerCapture` so dragging sliders, splitters, or canvas nodes never drops outside element bounds.',
      standards: ['W3C Pointer Events Level 3'],
      tags: ['pointer-events', 'set-pointer-capture', 'touch', 'drag'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Element/setPointerCapture',
      lang: 'ts',
      code: `function onPointerDown(e: React.PointerEvent<HTMLElement>) {
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  e.currentTarget.setPointerCapture(e.pointerId);
  startDrag(e.clientX, e.clientY);
}`,
      pitfalls: [
        'Listening to both `mousedown` and `touchstart` without guards fires double handlers on hybrid touch laptops',
        'Forgetting `touch-action: none` on custom drag handles causes mobile browsers to scroll the page and fire `pointercancel`'
      ],
      checklist: [
        'Custom drag surfaces set `touch-action: none` (or `pan-y` for horizontal-only sliders)',
        'Handles both `pointerup` and `pointercancel` to clean up drag state reliably'
      ]
    },
    {
      id: 'typeahead-menu-navigation',
      title: 'Typeahead Character Navigation in Menus & Listboxes',
      subdomain: 'Keyboard UX',
      difficulty: 'Intermediate',
      summary: 'Let keyboard users jump straight to matching options in long select menus and listboxes by typing the first few letters within a 500ms buffer window.',
      standards: ['WAI-ARIA APG Listbox'],
      tags: ['typeahead', 'keyboard', 'listbox', 'menus'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/listbox/',
      lang: 'ts',
      code: `export function findTypeaheadMatch(labels: string[], query: string, startAfter = 0): number {
  const q = query.toLowerCase();
  for (let i = 0; i < labels.length; i++) {
    const idx = (startAfter + i) % labels.length;
    if (labels[idx].toLowerCase().startsWith(q)) return idx;
  }
  return -1;
}`,
      pitfalls: [
        'Not clearing the character buffer after ~500ms of silence makes typing `"u"` followed later by `"s"` search for `"us"` instead of `"s"`',
        'Ignoring modifier keys (`e.metaKey || e.ctrlKey || e.altKey`) hijacks browser shortcuts'
      ],
      checklist: [
        'Buffer clears cleanly after 500ms idle',
        'Repeating the same single letter cycles through all options starting with that letter'
      ]
    },
    {
      id: 'smart-clipboard-copy-fallback',
      title: 'Resilient Clipboard Copy with Iframe Fallback & Feedback',
      subdomain: 'State & Feedback',
      difficulty: 'Foundational',
      summary: 'Wrap `navigator.clipboard.writeText()` in async try/catch with a fallback copy path and clear 2-second visual confirmation so copy buttons never fail silently in sandboxed iframes.',
      standards: ['Clipboard API'],
      tags: ['clipboard', 'copy', 'iframe', 'feedback'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText',
      lang: 'ts',
      code: `export async function safeCopy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }
}`,
      pitfalls: [
        'Calling `navigator.clipboard.writeText()` without `.catch()` throws unhandled rejections in restricted iframe or HTTP contexts',
        'Failing to reset "Copied!" feedback state if the user switches tabs or inspects another item'
      ],
      checklist: [
        'Never throws unhandled promise rejections on permission denial',
        'Provides visible and accessible confirmation ("Copied!") for ~2 seconds'
      ]
    },
    {
      id: 'autofill-inputmode-ergonomics',
      title: 'Semantic `autocomplete`, `inputmode` & `enterkeyhint` Attributes',
      subdomain: 'Form Ergonomics',
      difficulty: 'Foundational',
      summary: 'Configure mobile virtual keyboards and OS autofill accurately using `inputmode` (`numeric`, `decimal`, `email`, `url`, `search`), `enterkeyhint`, and standard `autocomplete` tokens.',
      standards: ['HTML Living Standard'],
      tags: ['inputmode', 'autocomplete', 'enterkeyhint', 'mobile-forms'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inputmode',
      lang: 'html',
      code: `<input type="text" inputmode="decimal" autocomplete="transaction-amount" enterkeyhint="next" />
<input type="search" inputmode="search" enterkeyhint="search" autocomplete="off" />
<input type="email" autocomplete="email" autocapitalize="none" spellcheck="false" />`,
      pitfalls: [
        'Using `type="number"` for postal codes, OTPs, or credit cards strips leading zeroes and allows `e`/`+`/`-` characters',
        'Forgetting `autocapitalize="none"` on username/email inputs forces mobile keyboards to capitalize the first letter'
      ],
      checklist: [
        'Numeric codes use `type="text" inputmode="numeric"` instead of `type="number"`',
        'Search inputs use `enterkeyhint="search"` so mobile keyboards display a Search key'
      ]
    },
    {
      id: 'native-dialog-backdrop-click',
      title: 'Clean Backdrop Click Dismissal (Without Accidental Drag Close)',
      subdomain: 'Overlays & Focus',
      difficulty: 'Intermediate',
      summary: 'Close modals on backdrop click only when BOTH `pointerdown` and `click` originate on the backdrop so dragging to highlight text inside the modal never accidentally closes it.',
      standards: ['Dialog Interaction Ergonomics'],
      tags: ['backdrop-click', 'modal', 'drag-bug', 'pointerdown'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog',
      lang: 'tsx',
      code: `const startedOnBackdrop = useRef(false);
<div
  onPointerDown={(e) => { startedOnBackdrop.current = e.target === e.currentTarget; }}
  onClick={(e) => { if (startedOnBackdrop.current && e.target === e.currentTarget) onClose(); }}
/>`,
      pitfalls: [
        'Checking only `onClick` closes the modal abruptly whenever a user drags to select text inside an input and releases outside the modal box',
        'Blocking Escape or backdrop dismissal on non-destructive inspector modals frustrates users'
      ],
      checklist: [
        'Dragging text selection outward from inside a modal never dismisses the modal',
        'Genuine single clicks directly on the backdrop close the modal smoothly'
      ]
    },
    {
      id: 'inline-character-counter',
      title: 'Polite Character Limit Counter (Soft Warning Approach)',
      subdomain: 'Form Ergonomics',
      difficulty: 'Foundational',
      summary: 'Allow users to paste and edit text freely past soft limits (rather than silently truncating via `maxlength`) while showing remaining count and clear inline validation.',
      standards: ['GOV.UK Design System Character Count', 'WAI-ARIA'],
      tags: ['character-count', 'textarea', 'forms', 'microcopy'],
      reference: 'https://design-system.service.gov.uk/components/character-count/',
      lang: 'tsx',
      code: `const remaining = maxChars - value.length;
<p aria-live="polite" className={\`text-xs font-mono \${remaining < 0 ? 'text-rose-400' : 'text-slate-400'}\`}>
  {remaining >= 0 ? \`\${remaining} characters remaining\` : \`\${Math.abs(remaining)} characters over limit\`}
</p>`,
      pitfalls: [
        'Hard `maxlength` silently chops off pasted paragraphs mid-sentence without notifying the user',
        'Putting `aria-live="assertive"` on a character counter interrupts screen readers on every single keystroke'
      ],
      checklist: [
        'Let users paste full text and trim cleanly with visible over-limit feedback',
        'Debounces or uses `aria-live="polite"` near threshold so screen readers stay calm'
      ]
    },
    {
      id: 'smart-form-defaults-preselection',
      title: 'Smart Context-Aware Defaults & Last-Used Memory',
      subdomain: 'Form Ergonomics',
      difficulty: 'Foundational',
      summary: 'Pre-populate obvious choices (current locale, common currency, recent workspace, sensible date) so 80% of submissions require minimal edits.',
      standards: ['Tesler Law', 'Form UX'],
      tags: ['smart-defaults', 'forms', 'friction', 'preselect'],
      reference: 'https://www.nngroup.com/articles/the-power-of-defaults/',
      lang: 'ts',
      code: `export function getInitialCurrency(locale = navigator.language): string {
  if (locale.endsWith('GB')) return 'GBP';
  if (locale.endsWith('JP')) return 'JPY';
  if (locale.startsWith('de') || locale.startsWith('fr')) return 'EUR';
  return 'USD';
}`,
      pitfalls: [
        'Pre-checking marketing newsletter opt-ins or paid add-ons violates user trust and GDPR consent rules',
        'Defaulting a required radio group to an irreversible high-risk choice'
      ],
      checklist: [
        'Defaults always benefit the user (never dark-pattern opt-ins)',
        'Users can override any pre-filled default in one click'
      ]
    },
    {
      id: 'scroll-to-top-threshold-button',
      title: 'Threshold-Revealed Back-to-Top Control',
      subdomain: 'Search & Navigation',
      difficulty: 'Foundational',
      summary: 'Appear cleanly only after scrolling > 2 viewport heights on long catalogs or docs, returning users smoothly to top and moving focus safely if triggered via keyboard.',
      standards: ['IntersectionObserver', 'Keyboard UX'],
      tags: ['back-to-top', 'scroll', 'long-pages', 'navigation'],
      reference: 'https://www.nngroup.com/articles/back-to-top/',
      lang: 'tsx',
      code: `{showBackToTop && (
  <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
    aria-label="Back to top" className="fixed bottom-6 right-6 rounded-full bg-slate-900 border border-slate-700 p-3 shadow-xl">
    ↑
  </button>
)}`,
      pitfalls: [
        'Showing a floating Back-to-Top button on short 1-screen pages or overlapping floating chat/action bars',
        'Using scroll listener without throttling instead of observing a sentinel element'
      ],
      checklist: [
        'Appears only on genuinely long scrollable pages (> 2x viewport height)',
        'Clears safe-area insets and never overlaps primary action buttons'
      ]
    },
    {
      id: 'context-menu-viewport-clamping',
      title: 'Custom Context Menu with Viewport Boundary Clamping',
      subdomain: 'Overlays & Focus',
      difficulty: 'Intermediate',
      summary: 'Clamp right-click context menu coordinates inside viewport bounds, close on Escape/scroll/outside-click, and always preserve an accessible non-right-click trigger button.',
      standards: ['WAI-ARIA Menu Pattern'],
      tags: ['context-menu', 'right-click', 'clamping', 'positioning'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/',
      lang: 'ts',
      code: `export function clampMenuPosition(x: number, y: number, menuW: number, menuH: number, pad = 12) {
  return {
    left: Math.max(pad, Math.min(x, window.innerWidth - menuW - pad)),
    top: Math.max(pad, Math.min(y, window.innerHeight - menuH - pad)),
  };
}`,
      pitfalls: [
        'Hiding critical actions exclusively behind right-click makes them invisible on touch devices and undiscoverable for keyboard users',
        'Overriding the browser’s native right-click menu globally blocks Inspect, Copy, and Spellcheck'
      ],
      checklist: [
        'Every custom context menu action is also reachable via a visible `⋯` button',
        'Clamps cleanly within viewport edges near bottom-right corners'
      ]
    },
    {
      id: 'long-press-touch-ergonomics',
      title: 'Cancelable Touch Long-Press with Movement Tolerance',
      subdomain: 'Pointer Ergonomics',
      difficulty: 'Intermediate',
      summary: 'Trigger touch long-press actions only if the finger remains stationary within a 10px radius for ~450ms, canceling immediately if the user begins scrolling.',
      standards: ['Touch Ergonomics', 'Pointer Events'],
      tags: ['long-press', 'touch', 'mobile-gestures', 'threshold'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events',
      lang: 'ts',
      code: `export function exceededMoveTolerance(startX: number, startY: number, curX: number, curY: number, tolPx = 10): boolean {
  return Math.hypot(curX - startX, curY - startY) > tolPx;
}`,
      pitfalls: [
        'Firing long-press during slow reading scroll interrupts the user constantly',
        'Putting essential functionality exclusively behind hidden long-press gestures with no visible button'
      ],
      checklist: [
        'Cancels timer immediately on >10px pointer drift or `pointercancel`',
        'Always has an explicit visible tap/click equivalent'
      ]
    },
    {
      id: 'swipe-gesture-axis-locking',
      title: 'Swipe Gesture Axis Locking (Horizontal vs Vertical Scroll)',
      subdomain: 'Pointer Ergonomics',
      difficulty: 'Advanced',
      summary: 'Lock gesture direction on the first 8–12px of pointer delta so vertical page scrolling never triggers accidental horizontal swipe-to-delete row gestures.',
      standards: ['Touch Ergonomics'],
      tags: ['axis-locking', 'swipe', 'scroll-conflict', 'touch'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action',
      lang: 'ts',
      code: `export function detectSwipeAxis(dx: number, dy: number, deadzone = 10): 'x' | 'y' | null {
  if (Math.abs(dx) < deadzone && Math.abs(dy) < deadzone) return null;
  return Math.abs(dx) > Math.abs(dy) * 1.25 ? 'x' : 'y';
}`,
      pitfalls: [
        'Intercepting diagonal 45-degree thumb scrolls as horizontal swipes makes vertical lists feel sticky and broken',
        'Calling `e.preventDefault()` on passive touch listeners throws console errors—use CSS `touch-action: pan-y`'
      ],
      checklist: [
        'Sets `touch-action: pan-y` on horizontally swipeable rows',
        'Requires clear horizontal dominance (`|dx| > |dy| * 1.25`) before engaging swipe'
      ]
    },
    {
      id: 'pinch-zoom-viewport-respect',
      title: 'Preserving Native Pinch-to-Zoom & Canvas Zoom Controls',
      subdomain: 'Pointer Ergonomics',
      difficulty: 'Foundational',
      summary: 'Never disable page pinch-to-zoom (`user-scalable=no`); for interactive maps/graphs, pair `ctrlKey` wheel/pinch zoom with explicit `+`, `−`, and `Reset` buttons.',
      standards: ['WCAG 2.2 SC 1.4.4 Resize Text'],
      tags: ['pinch-zoom', 'viewport', 'canvas-zoom', 'wcag-1-4-4'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html',
      lang: 'html',
      code: `<!-- Always allow user scaling -->
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<!-- Provide single-click zoom controls for interactive diagrams -->
<div role="group" aria-label="Canvas zoom controls">
  <button type="button" aria-label="Zoom out">−</button>
  <button type="button" aria-label="Reset zoom">100%</button>
  <button type="button" aria-label="Zoom in">+</button>
</div>`,
      pitfalls: [
        'Adding `maximum-scale=1, user-scalable=no` in `<meta name="viewport">` violates WCAG 2.2 AA and locks out low-vision mobile users',
        'Hijacking normal page wheel scrolling over an embedded map/graph traps users mid-page'
      ],
      checklist: [
        'Viewport meta tag never restricts scaling',
        'Interactive zoomable canvases require Cmd/Ctrl+Wheel or explicit zoom buttons so normal page scrolling works unobstructed'
      ]
    },
    {
      id: 'drag-drop-keyboard-alternative',
      title: 'Single-Pointer & Keyboard Alternative to Drag-and-Drop',
      subdomain: 'Keyboard UX',
      difficulty: 'Intermediate',
      summary: 'Satisfy WCAG 2.2 SC 2.5.7 by pairing every drag-and-drop list, slider, or Kanban board with simple single-click Move Up / Move Down / Move To controls.',
      standards: ['WCAG 2.2 SC 2.5.7 Dragging Movements'],
      tags: ['dragging-movements', 'wcag-2-5-7', 'reorder', 'keyboard'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html',
      lang: 'tsx',
      code: `<div className="flex items-center gap-1">
  <button type="button" disabled={idx === 0} onClick={() => moveItem(idx, idx - 1)} aria-label={\`Move \${item.name} up\`}>↑</button>
  <button type="button" disabled={idx === list.length - 1} onClick={() => moveItem(idx, idx + 1)} aria-label={\`Move \${item.name} down\`}>↓</button>
</div>`,
      pitfalls: [
        'Shipping a drag-only sortable list fails WCAG 2.2 AA and frustrates trackpad/voice/switch-control users',
        'Moving an item via button click without announcing the new position in an `aria-live="polite"` region'
      ],
      checklist: [
        'Every drag operation can be completed with single clicks/taps and keyboard arrows',
        'Reordering preserves focus on the moved control and announces its new position'
      ]
    },
    {
      id: 'focus-reset-on-route-or-tab',
      title: 'Predictable Focus & State Reset on Context Switch',
      subdomain: 'Overlays & Focus',
      difficulty: 'Intermediate',
      summary: 'Reset stale modal sub-tabs, local checklists, and search highlights whenever the inspected entity ID changes so users never land on orphaned tabs.',
      standards: ['React State Hygiene', 'Keyboard UX'],
      tags: ['state-reset', 'modal-tabs', 'focus', 'bugs'],
      reference: 'https://react.dev/learn/preserving-and-resetting-state',
      lang: 'tsx',
      code: `useEffect(() => {
  setActiveTab('guide');
  setCheckedItems({});
}, [skill?.id]);`,
      pitfalls: [
        'Clicking a connected skill inside a modal while on the "Code" tab leaves a blank body if the newly selected skill has no code tab',
        'Carrying checked checklist items from Skill A over onto Skill B'
      ],
      checklist: [
        'Entity-scoped modal state resets cleanly whenever `entity.id` changes (or uses `key={entity.id}`)',
        'Scrollable modal body resets `scrollTop = 0` when switching items'
      ]
    },
    {
      id: 'progressive-form-conditional-fields',
      title: 'Conditional Form Fields Without State Loss',
      subdomain: 'Form Ergonomics',
      difficulty: 'Intermediate',
      summary: 'Reveal dependent fields cleanly inline directly beneath their controlling radio/checkbox while preserving draft values if the user briefly toggles back and forth.',
      standards: ['GOV.UK Conditional Reveal', 'Form UX'],
      tags: ['conditional-fields', 'forms', 'progressive-disclosure'],
      reference: 'https://design-system.service.gov.uk/components/radios/#conditionally-revealing-a-related-question',
      lang: 'tsx',
      code: `<fieldset className="space-y-2">
  <legend className="text-sm font-semibold text-white">Authentication mode</legend>
  <label className="flex items-center gap-2"><input type="radio" checked={mode === 'oauth'} onChange={() => setMode('oauth')} /> OAuth 2.0</label>
  {mode === 'oauth' && (
    <div className="ml-6 border-l-2 border-sky-500/40 pl-4 pt-1">
      <label className="block text-xs">Redirect URI <input type="url" value={redirectUri} onChange={(e) => setRedirectUri(e.target.value)} /></label>
    </div>
  )}
</fieldset>`,
      pitfalls: [
        'Clearing the hidden field’s typed text the instant the user accidentally clicks the other radio option',
        'Submitting stale values from hidden conditional fields—strip inactive branch values only at submit serialization time'
      ],
      checklist: [
        'Visually indents conditional fields under the controlling option with a clear left rail',
        'Strips inactive conditional fields cleanly during payload serialization'
      ]
    },
    {
      id: 'paste-magic-structured-parsing',
      title: 'Smart Paste Parsing (Env Vars, Comma Tags, URLs)',
      subdomain: 'Productivity UX',
      difficulty: 'Intermediate',
      summary: 'Detect structured paste payloads (e.g., `.env` `KEY=VALUE` lines or comma-separated emails) and distribute them cleanly into individual fields automatically.',
      standards: ['Clipboard API', 'Developer Tool UX'],
      tags: ['smart-paste', 'env-vars', 'emails', 'productivity'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Element/paste_event',
      lang: 'ts',
      code: `export function parseEnvBlock(text: string): Array<{ key: string; value: string }> {
  return text
    .split(/\\r?\\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#') && line.includes('='))
    .map((line) => {
      const idx = line.indexOf('=');
      return { key: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim().replace(/^["']|["']$/g, '') };
    });
}`,
      pitfalls: [
        'Splitting on `=` with `.split("=")` corrupts base64 secrets containing `=` padding—always split on `indexOf("=")`',
        'Silently dropping lines without showing how many variables were parsed'
      ],
      checklist: [
        'Preserves `=` inside values and strips surrounding quotes safely',
        'Confirms parsed item count immediately in UI feedback'
      ]
    },
    {
      id: 'offline-reconnect-resilience-ux',
      title: 'Offline Detection & Graceful Reconnection Banner',
      subdomain: 'State & Feedback',
      difficulty: 'Intermediate',
      summary: 'Listen to `online`/`offline` events and failed fetches to show a calm non-blocking banner, pause background retries cleanly, and offer one-click retry on reconnect.',
      standards: ['Navigator.onLine', 'Offline-First UX'],
      tags: ['offline', 'network-status', 'resilience', 'retry'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine',
      lang: 'ts',
      code: `useEffect(() => {
  const sync = () => setOffline(!navigator.onLine);
  window.addEventListener('online', sync);
  window.addEventListener('offline', sync);
  return () => { window.removeEventListener('online', sync); window.removeEventListener('offline', sync); };
}, []);`,
      pitfalls: [
        'Trusting `navigator.onLine === true` as proof of server reachability (captive portals and local server outages still fail fetches)',
        'Wiping unsaved form text when the network momentarily drops on a train or tunnel'
      ],
      checklist: [
        'Preserves user drafts locally when offline',
        'Automatically clears offline notice and refreshes stale data upon reconnect'
      ]
    },
    {
      id: 'click-outside-dismiss-hook',
      title: 'Reliable Outside-Click & Escape Dismissal Hook',
      subdomain: 'Overlays & Focus',
      difficulty: 'Foundational',
      summary: 'Dismiss non-modal dropdowns and popovers reliably on `pointerdown` outside the container or Escape key while ignoring clicks inside trigger and portaled content.',
      standards: ['DOM Events'],
      tags: ['click-outside', 'escape', 'dropdown', 'hooks'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Node/contains',
      lang: 'ts',
      code: `export function useDismissOnOutside(ref: React.RefObject<HTMLElement | null>, open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [ref, open, onClose]);
}`,
      pitfalls: [
        'Listening to `click` instead of `pointerdown` allows a click on the trigger button that unmounts itself to misbehave or reopen immediately',
        'Leaving listeners attached even while `open === false`'
      ],
      checklist: [
        'Attaches listeners strictly when `open === true` and cleans up on unmount',
        'Escape key stops propagation when closing a nested popover inside a modal'
      ]
    },
    {
      id: 'auto-growing-textarea-ux',
      title: 'Auto-Expanding Textarea (`field-sizing: content`)',
      subdomain: 'Form Ergonomics',
      difficulty: 'Foundational',
      summary: 'Let comment boxes and prompt inputs grow smoothly with user content up to a comfortable `max-height` using native CSS `field-sizing: content` with JS fallback.',
      standards: ['CSS Basic UI Module Level 4'],
      tags: ['field-sizing', 'textarea', 'auto-grow', 'chat-input'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing',
      lang: 'css',
      code: `.auto-textarea {
  field-sizing: content;
  min-block-size: 3lh;
  max-block-size: 14lh;
  resize: vertical;
}`,
      pitfalls: [
        'Omitting `max-block-size` allows a pasted 200-line log to push the Submit button far off the viewport',
        'Forgetting `min-block-size` collapses empty `field-sizing: content` inputs to 1 tiny line'
      ],
      checklist: [
        'Sets explicit `min-block-size` and `max-block-size` using `lh` or `rem` units',
        'Allows clean Enter vs Shift+Enter ergonomics in chat/comment inputs'
      ]
    },
    {
      id: 'cmd-enter-form-submission',
      title: 'Cmd/Ctrl+Enter Quick Submit in Multiline Editors',
      subdomain: 'Keyboard UX',
      difficulty: 'Foundational',
      summary: 'Keep plain Enter inserting newlines inside `<textarea>` editors while enabling `Cmd+Enter` / `Ctrl+Enter` to submit immediately with a subtle hint next to the button.',
      standards: ['Productivity UX'],
      tags: ['cmd-enter', 'textarea', 'shortcuts', 'forms'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent',
      lang: 'tsx',
      code: `<textarea
  onKeyDown={(e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      submitForm();
    }
  }}
/>`,
      pitfalls: [
        'Binding plain `Enter` to submit a multiline issue description traps users who try to start a second paragraph',
        'Failing to check `!e.isComposing` breaks IME input confirmation for CJK languages (Japanese, Chinese, Korean)'
      ],
      checklist: [
        'Checks `!e.nativeEvent.isComposing` before handling Enter submission',
        'Displays platform-aware hint (`⌘↵` on macOS, `Ctrl+↵` elsewhere)'
      ]
    },
    {
      id: 'ime-composition-safe-inputs',
      title: 'IME Composition-Safe Keyboard Handling (CJK Support)',
      subdomain: 'Form Ergonomics',
      difficulty: 'Intermediate',
      summary: 'Guard Enter, Escape, and shortcut handlers with `e.isComposing` so users typing Chinese, Japanese, or Korean via Input Method Editors never trigger premature submissions.',
      standards: ['UI Events Specification'],
      tags: ['ime', 'is-composing', 'i18n', 'keyboard'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/isComposing',
      lang: 'ts',
      code: `function onInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
  if (e.nativeEvent.isComposing || e.keyCode === 229) return;
  if (e.key === 'Enter') handleCommit();
}`,
      pitfalls: [
        'Pressing Enter to confirm a Japanese kanji candidate accidentally submits the entire chat message or closes the tag input',
        'Running regex character stripping mid-composition destroys active phonetic buffers'
      ],
      checklist: [
        'Every `Enter`/`Escape`/`Backspace` handler checks `e.isComposing`',
        'Avoids mutating input value synchronously during `compositionstart`..`compositionend`'
      ]
    },
    {
      id: 'optimistic-search-empty-suggestions',
      title: 'Zero-State Recent Searches & Suggested Queries',
      subdomain: 'Search & Navigation',
      difficulty: 'Foundational',
      summary: 'Populate an empty search modal with recent queries, popular tags, or quick-jump actions so clicking Search is immediately productive even before typing.',
      standards: ['Nielsen Heuristic #6', 'Search UX'],
      tags: ['search-ux', 'recent-searches', 'suggestions', 'empty-query'],
      reference: 'https://www.nngroup.com/articles/site-search-suggestions/',
      lang: 'ts',
      code: `export function pushRecentSearch(query: string, list: string[], max = 5): string[] {
  const clean = query.trim();
  if (!clean) return list;
  return [clean, ...list.filter((q) => q.toLowerCase() !== clean.toLowerCase())].slice(0, max);
}`,
      pitfalls: [
        'Showing a blank void inside `Cmd+K` until the user types 3 characters wastes valuable discovery space',
        'Storing sensitive passwords or raw tokens in `localStorage` recent search lists'
      ],
      checklist: [
        'Empty search state shows curated quick-start suggestions or recent queries with a Clear option',
        'Recent history deduplicates case-insensitively and caps at 5–6 entries'
      ]
    },
    {
      id: 'error-summary-focus-jump',
      title: 'Accessible Form Error Summary with Jump Links',
      subdomain: 'Form Ergonomics',
      difficulty: 'Intermediate',
      summary: 'On failed multi-field form submission, render a focused alert summary listing every invalid field as a click/Enter link that focuses that exact input.',
      standards: ['GOV.UK Error Summary', 'WCAG 2.2 SC 3.3.1'],
      tags: ['error-summary', 'forms', 'focus', 'wcag'],
      reference: 'https://design-system.service.gov.uk/components/error-summary/',
      lang: 'tsx',
      code: `<div ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby="err-sum-title"
  className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4">
  <h2 id="err-sum-title" className="text-sm font-bold text-rose-200">Fix {errors.length} issues to continue</h2>
  <ul className="mt-2 list-disc pl-5 text-xs space-y-1">
    {errors.map((e) => <li key={e.field}><a href={\`#\${e.field}\`} className="underline text-rose-200">{e.message}</a></li>)}
  </ul>
</div>`,
      pitfalls: [
        'Displaying an error on field #1 at the top of a long page while the user is scrolled down at the bottom Submit button leaves them thinking the button is broken',
        'Forgetting `tabIndex={-1}` on the error summary prevents programmatic `.focus()`'
      ],
      checklist: [
        'Summary receives programmatic focus on failed submit',
        'Every item links directly to its corresponding input `id`'
      ]
    },
    {
      id: 'clearable-input-focus-return',
      title: 'Search Clear (`×`) Button with Immediate Input Re-Focus',
      subdomain: 'Search & Navigation',
      difficulty: 'Foundational',
      summary: 'When clicking a search field’s Clear button, empty the query and immediately return focus to the text input so the user can start typing a new query without a second click.',
      standards: ['Search UX Ergonomics'],
      tags: ['search-input', 'clear-button', 'focus', 'ergonomics'],
      reference: 'https://www.nngroup.com/articles/search-interface-20-things/',
      lang: 'tsx',
      code: `<button type="button" aria-label="Clear search"
  onClick={() => { setQuery(''); inputRef.current?.focus(); }}>
  ×
</button>`,
      pitfalls: [
        'Unmounting the Clear button on click without re-focusing the input drops focus to `document.body`',
        'Forgetting `type="button"` causes the Clear button inside a `<form>` to submit the form unexpectedly'
      ],
      checklist: [
        'Returns focus straight to the search `<input>` on clear',
        'Has explicit `type="button"` and `aria-label="Clear search"`'
      ]
    },
    {
      id: 'rate-limited-retry-countdown',
      title: 'Actionable Retry with Exponential Backoff / Countdown',
      subdomain: 'State & Feedback',
      difficulty: 'Intermediate',
      summary: 'When OTP resend or rate-limited API actions require a cooldown, display a live numeric countdown ("Resend code in 24s") and re-enable cleanly at zero.',
      standards: ['Rate Limit UX', 'Tabular Numerals'],
      tags: ['cooldown', 'countdown', 'retry', 'otp'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After',
      lang: 'tsx',
      code: `<button type="button" disabled={secondsLeft > 0} onClick={onResend} className="font-mono tabular-nums text-xs">
  {secondsLeft > 0 ? \`Resend code in \${secondsLeft}s\` : 'Resend verification code'}
</button>`,
      pitfalls: [
        'Disabling a Resend button with no explanation makes users think the form froze',
        'Not honoring server `Retry-After` headers causes repeated 429 failures'
      ],
      checklist: [
        'Uses `tabular-nums` so button text doesn’t jitter every second',
        'Re-enables automatically and cleans up `setInterval` on unmount'
      ]
    },
    {
      id: 'checkbox-indeterminate-parent',
      title: 'Parent Tri-State Indeterminate Checkbox Synchronization',
      subdomain: 'Form Ergonomics',
      difficulty: 'Foundational',
      summary: 'Set the DOM `input.indeterminate = true` property when some—but not all—child rows are checked so partial selection states are visually and semantically accurate.',
      standards: ['HTML Checkbox API', 'WAI-ARIA Mixed'],
      tags: ['indeterminate', 'checkbox', 'tri-state', 'selection'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/checkbox#indeterminate_state_checkboxes',
      lang: 'tsx',
      code: `useEffect(() => {
  if (checkboxRef.current) {
    checkboxRef.current.indeterminate = selectedCount > 0 && selectedCount < totalCount;
  }
}, [selectedCount, totalCount]);`,
      pitfalls: [
        'Trying to set `indeterminate="true"` as an HTML attribute does nothing—it is a DOM property set via ref',
        'Showing a full checkmark when only 2 of 50 items are selected misleads users about bulk actions'
      ],
      checklist: [
        'Clicking an indeterminate parent selects all (or clears all consistently) across the current scope',
        'Exposes `aria-checked="mixed"` on custom checkbox implementations'
      ]
    },
    {
      id: 'keyboard-accessible-tooltip-trigger',
      title: 'Keyboard & Touch Accessible Info Trigger Pattern',
      subdomain: 'Overlays & Focus',
      difficulty: 'Foundational',
      summary: 'Attach info tooltips/popovers strictly to real `<button type="button">` elements—never to static `<span>` or `<svg>` icons—so keyboard and touch users can read every hint.',
      standards: ['WCAG 2.2 SC 2.1.1', 'WCAG 2.2 SC 1.4.13'],
      tags: ['tooltip', 'keyboard-access', 'info-icon', 'wcag'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html',
      lang: 'html',
      code: `<button type="button" aria-label="About P50 latency" aria-describedby="p50-tip" class="p-1 rounded hover:text-white">
  <svg aria-hidden="true" width="14" height="14">...</svg>
</button>
<span id="p50-tip" role="tooltip">Median response time published in vendor reference benchmarks.</span>`,
      pitfalls: [
        'Putting a hover tooltip on a non-focusable `<i>` or `<svg>` locks out keyboard users completely',
        'Making the tooltip vanish when hovered fails WCAG 1.4.13 for screen-magnifier users'
      ],
      checklist: [
        'Trigger is always a native `<button type="button">` with an accessible label',
        'Tooltip activates on both `:hover` and `:focus-visible` and dismisses on Escape'
      ]
    },
    {
      id: 'inline-rename-conflict-handling',
      title: 'Inline Rename with Trim, Empty Guard & Duplicate Feedback',
      subdomain: 'Productivity UX',
      difficulty: 'Intermediate',
      summary: 'Validate inline renames gracefully: trim whitespace, revert silently on blank or unchanged input, and keep focus inside the input with a clear message if a duplicate name conflicts.',
      standards: ['Desktop Workspace UX'],
      tags: ['rename', 'inline-edit', 'validation', 'focus'],
      reference: 'https://www.nngroup.com/articles/inline-editing/',
      lang: 'ts',
      code: `export function validateRename(draft: string, current: string, existing: Set<string>): string | null {
  const clean = draft.trim();
  if (!clean || clean === current) return null; // Revert quietly
  if (existing.has(clean.toLowerCase())) return 'An item with this name already exists.';
  return null;
}`,
      pitfalls: [
        'Saving an all-whitespace title like `"   "` produces invisible unclickable rows',
        'Exiting edit mode and silently discarding a duplicate-name conflict without telling the user why'
      ],
      checklist: [
        'Auto-selects existing text (`input.select()`) when entering rename mode',
        'Escape always cancels and restores focus cleanly to the item'
      ]
    },
    {
      id: 'drag-file-window-overlay',
      title: 'Full-Window File Drop Overlay Feedback',
      subdomain: 'Pointer Ergonomics',
      difficulty: 'Intermediate',
      summary: 'Track balanced `dragenter`/`dragleave` depth counters across the window so dragging a file anywhere over the workspace displays a crisp drop target without flickering over child elements.',
      standards: ['HTML Drag and Drop API'],
      tags: ['drag-enter', 'file-drop', 'counter', 'flicker-fix'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API',
      lang: 'ts',
      code: `let dragDepth = 0;
window.addEventListener('dragenter', (e) => {
  if (!e.dataTransfer?.types.includes('Files')) return;
  dragDepth += 1;
  setOverlayVisible(true);
});
window.addEventListener('dragleave', () => {
  dragDepth = Math.max(0, dragDepth - 1);
  if (dragDepth === 0) setOverlayVisible(false);
});
window.addEventListener('drop', () => { dragDepth = 0; setOverlayVisible(false); });`,
      pitfalls: [
        'Toggling a boolean directly on `dragenter`/`dragleave` causes violent flickering every time the pointer crosses child element borders',
        'Activating the file upload overlay when the user merely drags highlighted text inside the page—check `types.includes("Files")`'
      ],
      checklist: [
        'Uses an integer `dragDepth` counter and resets to `0` on `drop`',
        'Checks `e.dataTransfer?.types.includes("Files")` before showing drop overlay'
      ]
    },
    {
      id: 'destructive-hold-or-type-confirm',
      title: 'Typed Resource Name Confirmation for Irreversible Actions',
      subdomain: 'Form Ergonomics',
      difficulty: 'Foundational',
      summary: 'Require users to type the exact workspace/project slug before enabling final irreversible deletion—never rely on habit-clicked generic "Yes" buttons.',
      standards: ['Error Prevention UX'],
      tags: ['confirmation', 'destructive', 'safety', 'forms'],
      reference: 'https://www.nngroup.com/articles/confirmation-dialog/',
      lang: 'tsx',
      code: `const canConfirm = typedSlug.trim() === project.slug;
<input value={typedSlug} onChange={(e) => setTypedSlug(e.target.value)}
  aria-label={\`Type \${project.slug} to confirm deletion\`} placeholder={project.slug} />
<button type="button" disabled={!canConfirm} onClick={onDelete}>Permanently delete {project.slug}</button>`,
      pitfalls: [
        'Making the project slug un-copyable or forcing case-sensitive punctuation traps without displaying the exact target string right above the box',
        'Using typed confirmation for trivial reversible actions like archiving a note'
      ],
      checklist: [
        'Displays exact target slug in monospace right above the confirmation field',
        'Reserved strictly for high-blast-radius irreversible operations'
      ]
    },
    {
      id: 'scroll-position-memory-list-detail',
      title: 'Scroll Position Preservation on Back Navigation',
      subdomain: 'Search & Navigation',
      difficulty: 'Intermediate',
      summary: 'Restore the user’s exact catalog scroll offset and loaded page count when closing an inspector or returning from a detail route so they never lose their place.',
      standards: ['History API', 'Catalog UX'],
      tags: ['scroll-restoration', 'back-navigation', 'catalog', 'ux'],
      reference: 'https://www.nngroup.com/articles/infinite-scrolling-tips/',
      lang: 'ts',
      code: `// Save and restore list scroll offset keyed by route/tab
const savedOffsets = new Map<string, number>();
export function saveScroll(key: string) { savedOffsets.set(key, window.scrollY); }
export function restoreScroll(key: string) {
  const y = savedOffsets.get(key) ?? 0;
  requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior }));
}`,
      pitfalls: [
        'Resetting a 400-item catalog back to card #1 after inspecting card #180 forces infuriating re-scrolling',
        'Restoring scroll offset before async list items finish rendering clamps scroll to 0'
      ],
      checklist: [
        'Closing a detail modal keeps the exact underlying scroll position untouched',
        'Returning from detail routes restores both loaded slice count and scroll offset'
      ]
    },
    {
      id: 'non-blocking-inline-save-feedback',
      title: 'Non-Blocking Inline Save Feedback for Settings Toggles',
      subdomain: 'State & Feedback',
      difficulty: 'Foundational',
      summary: 'Confirm instant preference toggles (dark mode, email alerts, density) right beside the control or via a subtle status indicator without popping modal alerts.',
      standards: ['Material Design 3', 'Calm UI'],
      tags: ['settings', 'toggles', 'inline-feedback', 'calm-ui'],
      reference: 'https://www.nngroup.com/articles/toggle-switch-guidelines/',
      lang: 'tsx',
      code: `<div className="flex items-center justify-between py-3">
  <div>
    <label htmlFor="digest-toggle" className="text-sm font-medium text-white">Weekly digest</label>
    <p className="text-xs text-slate-400">Summary of validated skill updates every Monday.</p>
  </div>
  <div className="flex items-center gap-2">
    {saved && <span className="text-xs text-emerald-400 font-mono">Saved</span>}
    <button id="digest-toggle" role="switch" aria-checked={enabled} onClick={toggle} />
  </div>
</div>`,
      pitfalls: [
        'Using `window.alert("Saved!")` interrupts user flow and breaks embedded iframe environments',
        'Failing to show any confirmation on network-backed switches leaves users wondering whether the toggle persisted'
      ],
      checklist: [
        'Never uses `window.alert` or `window.confirm`',
        'Rolls back toggle state and displays inline error if persistence fails'
      ]
    },
    {
      id: 'keyboard-shortcut-help-modal',
      title: 'Discoverable `?` Keyboard Shortcuts Reference Sheet',
      subdomain: 'Keyboard UX',
      difficulty: 'Foundational',
      summary: 'Expose a scannable keyboard shortcuts modal on `?` (Shift+/) grouped by workflow context with semantic `<kbd>` keycaps so power features stay discoverable.',
      standards: ['HTML kbd Element', 'Nielsen Heuristic #7'],
      tags: ['kbd', 'shortcuts-modal', 'discoverability', 'power-users'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/kbd',
      lang: 'html',
      code: `<dl class="divide-y divide-slate-800 text-xs">
  <div class="flex items-center justify-between py-2">
    <dt class="text-slate-300">Open Quick Search</dt>
    <dd class="flex gap-1"><kbd class="px-1.5 py-0.5 rounded bg-slate-800 font-mono">⌘</kbd><kbd class="px-1.5 py-0.5 rounded bg-slate-800 font-mono">K</kbd></dd>
  </div>
</dl>`,
      pitfalls: [
        'Hardcoding macOS `⌘` glyph on Windows/Linux without detecting platform (`Ctrl`)',
        'Documenting outdated shortcuts that no longer match active listeners'
      ],
      checklist: [
        'Generates shortcut cheat sheet from the same single source-of-truth registry as the event handlers',
        'Formats modifier labels accurately for macOS vs Windows/Linux'
      ]
    },
    {
      id: 'smart-form-paste-whitespace-trim',
      title: 'Automatic Whitespace Normalization on Email, Slug & Key Inputs',
      subdomain: 'Form Ergonomics',
      difficulty: 'Foundational',
      summary: 'Trim leading and trailing spaces automatically on blur/submit for emails, URLs, slugs, and API tokens so accidental copy-paste spaces never cause mysterious validation rejections.',
      standards: ['Postel Law', 'Form UX'],
      tags: ['trim', 'normalization', 'paste', 'forms'],
      reference: 'https://lawsofux.com/postels-law/',
      lang: 'tsx',
      code: `<input
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  onBlur={() => setEmail((v) => v.trim())}
/>`,
      pitfalls: [
        'Trimming spaces on `onChange` inside a full-name input prevents users from typing a space between first and last name!',
        'Leaving trailing spaces in pasted API keys causes cryptic 401 auth errors'
      ],
      checklist: [
        'Trims on `onBlur` and before submission rather than fighting mid-typing spaces',
        'Never alters user password characters silently'
      ]
    },
    {
      id: 'table-row-hover-quick-actions',
      title: 'Keyboard-Accessible Row Reveal Actions',
      subdomain: 'Productivity UX',
      difficulty: 'Intermediate',
      summary: 'Reveal secondary row action icons cleanly on both `:hover` AND `:focus-within` (never hover-only!) so dense tables stay calm while remaining 100% keyboard operable.',
      standards: ['WCAG 2.2 SC 2.1.1', 'CSS Focus-Within'],
      tags: ['focus-within', 'row-actions', 'tables', 'keyboard'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-within',
      lang: 'css',
      code: `.row-actions { opacity: 0; transition: opacity 120ms ease; }
.table-row:hover .row-actions,
.table-row:focus-within .row-actions { opacity: 1; }
@media (hover: none) { .row-actions { opacity: 1; } }`,
      pitfalls: [
        'Hiding row actions with `display: none` until `:hover` makes them completely unreachable via Tab key',
        'Hiding row actions on touch screens (`hover: none`) leaves mobile users with no way to trigger them'
      ],
      checklist: [
        'Uses `opacity: 0` + `:focus-within` rather than `display: none`',
        'Always visible by default on touch devices (`@media (hover: none)`)'
      ]
    },
    {
      id: 'slider-range-value-bubble',
      title: 'Range Slider with Live Numeric Readout & Direct Input',
      subdomain: 'Form Ergonomics',
      difficulty: 'Intermediate',
      summary: 'Pair `<input type="range">` sliders with a live `tabular-nums` value readout (and optional direct number box for precision values) so users never fight pixel-perfect thumb positioning.',
      standards: ['WAI-ARIA Slider APG', 'HTML Range Input'],
      tags: ['slider', 'range-input', 'precision', 'controls'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/slider/',
      lang: 'tsx',
      code: `<div className="space-y-1.5">
  <div className="flex justify-between text-xs">
    <label htmlFor="temp-slider">Temperature</label>
    <output htmlFor="temp-slider" className="font-mono tabular-nums text-sky-400">{temp.toFixed(2)}</output>
  </div>
  <input id="temp-slider" type="range" min={0} max={2} step={0.05} value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="w-full accent-sky-400" />
</div>`,
      pitfalls: [
        'Forcing users to select an exact integer like `143` out of `0–1000` using a tiny 160px range slider without a numeric input',
        'Displaying value only in a hover tooltip that obscures under a finger on mobile'
      ],
      checklist: [
        'Uses native `<output htmlFor=...>` showing current value with units at all times',
        'Fine-grained ranges pair slider with direct numeric input'
      ]
    },
    {
      id: 'multi-panel-focus-landmarks',
      title: 'Skip-to-Content & Landmark Jump Shortcuts',
      subdomain: 'Keyboard UX',
      difficulty: 'Foundational',
      summary: 'Place a visually hidden "Skip to main content" link as the first focusable element in `<body>` that slides crisply into view on `:focus-visible`.',
      standards: ['WCAG 2.2 SC 2.4.1 Bypass Blocks'],
      tags: ['skip-link', 'keyboard', 'landmarks', 'wcag-2-4-1'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html',
      lang: 'html',
      code: `<a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-white">
  Skip to main content
</a>
<main id="main-content" tabindex="-1">...</main>`,
      pitfalls: [
        'Forgetting `tabindex="-1"` on `<main id="main-content">` prevents older browsers from moving sequential keyboard focus cleanly into the main landmark',
        'Hiding the skip link with `display: none` makes it unreachable by Tab'
      ],
      checklist: [
        'First Tab press on page load reveals a high-contrast Skip to main content button',
        'Pressing Enter jumps focus directly past navigation into `<main>`'
      ]
    },
    {
      id: 'prevent-accidental-form-submit-enter',
      title: 'Explicit `type="button"` Discipline Inside Forms',
      subdomain: 'Form Ergonomics',
      difficulty: 'Foundational',
      summary: 'Always specify `type="button"` on non-submit buttons (Cancel, Clear, Toggle, Add Row) because HTML `<button>` defaults to `type="submit"` inside any `<form>`.',
      standards: ['HTML Living Standard'],
      tags: ['button-type', 'forms', 'bug-prevention', 'html'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button',
      lang: 'html',
      code: `<form>
  <button type="button" id="toggle-pw">Show password</button>
  <button type="button" id="cancel">Cancel</button>
  <button type="submit">Save changes</button>
</form>`,
      pitfalls: [
        'Omitting `type="button"` on a "Show password" or "Remove tag" button causes clicking it—or pressing Enter in an input—to accidentally submit the form',
        'Using `<div>` instead of `<button type="button">` to dodge submit behavior breaks keyboard accessibility'
      ],
      checklist: [
        'Every non-submit `<button>` explicitly declares `type="button"`',
        'Pressing Enter inside a single-line input triggers the intended primary `type="submit"` action'
      ]
    },
    {
      id: 'interactive-search-highlight-scroll',
      title: 'Auto-Scrolling Highlighted Option into View (`scrollIntoView`)',
      subdomain: 'Keyboard UX',
      difficulty: 'Foundational',
      summary: 'Call `activeEl.scrollIntoView({ block: "nearest" })` during ArrowUp/ArrowDown menu navigation so long scrollable command palettes track keyboard selection smoothly.',
      standards: ['CSSOM View Module'],
      tags: ['scroll-into-view', 'block-nearest', 'listbox', 'keyboard'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView',
      lang: 'ts',
      code: `useEffect(() => {
  optionRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
}, [activeIndex]);`,
      pitfalls: [
        'Using `block: "center"` on every arrow press makes the list jump wildly even when the next item was already visible',
        'Calling `scrollIntoView()` without checking container bounds can scroll the outer document on page load'
      ],
      checklist: [
        'Always passes `{ block: "nearest" }` for listbox/command-palette keyboard traversal',
        'Only fires after keyboard navigation, never hijacking initial page load'
      ]
    },
    {
      id: 'destructive-undo-timer-pause',
      title: 'Hover & Focus-Pausing Undo Toast Timer',
      subdomain: 'State & Feedback',
      difficulty: 'Intermediate',
      summary: 'Give users at least 5–7 seconds to click Undo on soft deletions and pause the countdown timer whenever the pointer hovers or keyboard focus enters the toast.',
      standards: ['WCAG 2.2 SC 2.2.1 Timing Adjustable'],
      tags: ['undo-toast', 'timer-pause', 'wcag-2-2-1', 'safety'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html',
      lang: 'ts',
      code: `// Track remaining ms so hovering pauses and mouseleave resumes cleanly
export class PausableTimer {
  private remaining: number;
  private startedAt = 0;
  private id?: ReturnType<typeof setTimeout>;
  constructor(private cb: () => void, ms: number) { this.remaining = ms; this.resume(); }
  pause() { clearTimeout(this.id); this.remaining -= Date.now() - this.startedAt; }
  resume() { this.startedAt = Date.now(); this.id = setTimeout(this.cb, Math.max(0, this.remaining)); }
  clear() { clearTimeout(this.id); }
}`,
      pitfalls: [
        'Vanishing an Undo button after 2 seconds while the user’s cursor is moving toward it causes permanent data loss',
        'Forgetting `onFocus` / `onBlur` pause leaves keyboard users racing against a clock'
      ],
      checklist: [
        'Pauses on both `onMouseEnter`/`onFocus` and resumes cleanly on `onMouseLeave`/`onBlur`',
        'Commits final server delete only after timeout expires or user dismisses'
      ]
    },
    {
      id: 'optimistic-tab-prefetch-hover',
      title: 'Intentional Data Prefetch on Hover/Focus Intent',
      subdomain: 'Search & Navigation',
      difficulty: 'Intermediate',
      summary: 'Warm detail payloads or route chunks cleanly on `pointerenter` (after ~80ms intent) or `focus` so clicking feels instantaneous without wasting bandwidth on drive-by hovers.',
      standards: ['Perceived Performance'],
      tags: ['prefetch', 'hover-intent', 'perceived-speed', 'navigation'],
      reference: 'https://web.dev/articles/speculative-loading',
      lang: 'ts',
      code: `export function createIntentPrefetch(load: () => void, delayMs = 80) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return {
    onPointerEnter: () => { timer = setTimeout(load, delayMs); },
    onPointerLeave: () => { clearTimeout(timer); },
    onFocus: () => { load(); },
  };
}`,
      pitfalls: [
        'Prefetching heavy endpoints unconditionally on every card mouseover during fast scrolling floods the server with 40 wasted requests',
        'Prefetching on `navigator.connection?.saveData === true` wastes metered mobile user bandwidth'
      ],
      checklist: [
        'Respects `navigator.connection?.saveData` and deduplicates already-cached keys',
        'Uses a short 60–100ms dwell delay before firing network prefetch'
      ]
    },
    {
      id: 'touch-callout-selection-hygiene',
      title: 'Interactive Control Selection Hygiene (`user-select`)',
      subdomain: 'Pointer Ergonomics',
      difficulty: 'Foundational',
      summary: 'Apply `user-select: none` selectively to rapid-click controls (stepper `+`/`-`, drag handles, sort headers) while ALWAYS keeping body text, errors, and IDs freely selectable.',
      standards: ['CSS UI Level 4'],
      tags: ['user-select', 'copy-paste', 'ergonomics', 'controls'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/user-select',
      lang: 'css',
      code: `.drag-handle, .stepper-btn, .line-number { user-select: none; -webkit-user-select: none; }
.error-message, .skill-id, .prose-body { user-select: text; }`,
      pitfalls: [
        'Putting `user-select: none` on `body` prevents users from copying error messages, order IDs, or documentation snippets',
        'Leaving line numbers selectable inside code blocks ruins copy-pasted code'
      ],
      checklist: [
        'Body text, error messages, metadata values, and code content are always selectable',
        'Non-text chrome like line numbers and drag handles use `user-select: none`'
      ]
    },
    {
      id: 'smart-form-autofocus-discipline',
      title: 'Contextual `autoFocus` Discipline (Modals vs Page Load)',
      subdomain: 'Overlays & Focus',
      difficulty: 'Foundational',
      summary: 'Auto-focus search inputs when a user explicitly opens a search modal (`Cmd+K`), but avoid hijacking initial focus on general multi-section landing pages.',
      standards: ['WCAG 2.2', 'Mobile Virtual Keyboard UX'],
      tags: ['autofocus', 'focus-management', 'mobile-keyboard', 'modals'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/autofocus',
      lang: 'tsx',
      code: `useEffect(() => {
  if (isOpen) {
    // Wait one frame for dialog visibility before focusing search input
    requestAnimationFrame(() => searchInputRef.current?.focus());
  }
}, [isOpen]);`,
      pitfalls: [
        'Putting `autoFocus` on an input halfway down a page scrolls users past the hero header on load',
        'Auto-focusing inputs on initial mobile page load pops up the OS virtual keyboard, covering half the viewport'
      ],
      checklist: [
        'Focuses input cleanly inside explicitly user-triggered dialogs (`SearchModal`, `CreateModal`)',
        'Never pops up a mobile virtual keyboard unexpectedly on initial landing page load'
      ]
    },
    {
      id: 'disabled-button-explanation-pattern',
      title: 'Explaining Disabled Actions (`aria-disabled` + Inline Reason)',
      subdomain: 'Form Ergonomics',
      difficulty: 'Intermediate',
      summary: 'Instead of muting a Submit button silently with zero clue why it is disabled, display concise helper guidance right beside it or validate inline on click.',
      standards: ['Inclusive Design', 'WAI-ARIA'],
      tags: ['disabled-buttons', 'aria-disabled', 'forms', 'clarity'],
      reference: 'https://www.smashingmagazine.com/2021/08/frustrating-design-patterns-disabled-buttons/',
      lang: 'tsx',
      code: `<div className="space-y-1.5">
  <button type="submit" aria-describedby={!isValid ? 'submit-hint' : undefined}>Save Configuration</button>
  {!isValid && <p id="submit-hint" className="text-xs text-slate-400">Enter a valid HTTPS webhook URL to save.</p>}
</div>`,
      pitfalls: [
        'Disabling a Submit button on a 15-field form with no indication which field is incomplete leaves users hunting blindly',
        'Putting tooltips on `disabled` HTML buttons fails in browsers because disabled buttons suppress pointer events'
      ],
      checklist: [
        'Prefers allowing submit to highlight exact missing fields over silent disabled buttons on long forms',
        'When disabled is genuinely required (e.g., empty selection or typed delete confirmation), states the exact condition nearby'
      ]
    },
    {
      id: 'interactive-filter-badge-removal',
      title: 'One-Click Active Filter Chips with Focus Continuity',
      subdomain: 'Search & Navigation',
      difficulty: 'Foundational',
      summary: 'When a user dismisses an active filter chip via keyboard, shift focus smoothly to the next remaining chip or the search input so focus never drops to `<body>`.',
      standards: ['Keyboard UX'],
      tags: ['filter-chips', 'focus-continuity', 'search', 'keyboard'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/',
      lang: 'ts',
      code: `function removeFilterAt(idx: number) {
  const next = activeFilters.filter((_, i) => i !== idx);
  setActiveFilters(next);
  requestAnimationFrame(() => {
    const target = chipRefs.current[Math.min(idx, next.length - 1)] ?? searchInputRef.current;
    target?.focus();
  });
}`,
      pitfalls: [
        'Deleting the currently focused button from the DOM without relocating focus forces keyboard users to Tab from the top of the page again',
        'Omitting filter dimension names ("Remove Advanced" vs "Remove Difficulty: Advanced") causes ambiguity'
      ],
      checklist: [
        'Removing a filter chip moves focus cleanly to the neighbor chip or search bar',
        'Each dismiss chip has a clear `aria-label="Remove <dimension>: <value>"`'
      ]
    },
    {
      id: 'inline-copy-permalink-heading',
      title: 'Heading Deep-Link Permalink Copy on Hover/Focus',
      subdomain: 'Productivity UX',
      difficulty: 'Foundational',
      summary: 'Attach a subtle `#` link button beside documentation headings that reveals on hover/focus and copies the canonical section URL with confirmation.',
      standards: ['Documentation UX', 'WCAG 2.2'],
      tags: ['permalink', 'headings', 'anchor-links', 'docs'],
      reference: 'https://amberwilson.co.uk/blog/are-your-anchor-links-accessible/',
      lang: 'html',
      code: `<div class="group flex items-center gap-2">
  <h2 id="webhook-signing" class="text-xl font-bold text-white">Webhook Signing</h2>
  <a href="#webhook-signing" aria-label="Link to Webhook Signing section"
    class="opacity-0 group-hover:opacity-100 focus:opacity-100 text-slate-400 hover:text-sky-400">#</a>
</div>`,
      pitfalls: [
        'Nesting an unlabeled `<a href="#...">#</a>` inside `<h2>` causes screen readers to read "Heading level 2 Webhook Signing number sign"',
        'Hiding the `#` anchor permanently from keyboard focus'
      ],
      checklist: [
        'Places permalink anchor cleanly as a sibling or with an explicit `aria-label`',
        'Visible on both `:hover` and `:focus`'
      ]
    },
    {
      id: 'progressive-disclosure-table-columns',
      title: 'Column Visibility Picker for Dense Operational Tables',
      subdomain: 'Productivity UX',
      difficulty: 'Intermediate',
      summary: 'Let users show/hide optional table columns via a compact checkbox popover persisted per table ID, keeping primary identifier columns locked visible.',
      standards: ['Enterprise Table UX'],
      tags: ['column-picker', 'tables', 'customization', 'persistence'],
      reference: 'https://www.nngroup.com/articles/data-tables/',
      lang: 'tsx',
      code: `export function toggleColumn(visible: Set<string>, colId: string, locked: Set<string>): Set<string> {
  if (locked.has(colId)) return visible;
  const next = new Set(visible);
  if (next.has(colId)) next.delete(colId); else next.add(colId);
  return next;
}`,
      pitfalls: [
        'Allowing users to uncheck every single column produces a broken 0-column empty table',
        'Resetting custom column choices every time the user refreshes the page'
      ],
      checklist: [
        'Primary identifying column is locked visible and offers a "Reset to defaults" button',
        'Column preferences persist cleanly in `localStorage`'
      ]
    },
    {
      id: 'error-boundary-recovery-ui',
      title: 'Graceful React Error Boundary Fallback & Recovery Action',
      subdomain: 'State & Feedback',
      difficulty: 'Intermediate',
      summary: 'Isolate widget or route crashes inside granular Error Boundaries that preserve top-level navigation and offer a clean "Retry View" reset action.',
      standards: ['React Error Boundaries', 'Resilient UI'],
      tags: ['error-boundary', 'recovery', 'resilience', 'react'],
      reference: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary',
      lang: 'tsx',
      code: `export class PanelErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return <div role="alert" className="p-6 rounded-xl border border-rose-500/30"><p>This panel encountered an error.</p><button type="button" onClick={() => this.setState({ hasError: false })}>Retry</button></div>;
    }
    return this.props.children;
  }
}`,
      pitfalls: [
        'Letting one malformed chart payload white-screen the entire application including the navigation bar',
        'Showing a broken Retry button that does not actually reset component error state'
      ],
      checklist: [
        'Navbar remains functional even if an inner panel fails',
        'Fallback UI provides a genuine recovery button and plain-language explanation'
      ]
    },
    {
      id: 'keyboard-modal-initial-focus',
      title: 'Safe Initial Focus Placement in Dialogs',
      subdomain: 'Overlays & Focus',
      difficulty: 'Foundational',
      summary: 'Place initial dialog focus thoughtfully: on the primary search input for Search dialogs, on the safe Cancel button for destructive confirmations, or on the dialog heading/container for reading modals.',
      standards: ['WAI-ARIA APG Dialog Modal'],
      tags: ['initial-focus', 'dialog', 'safety', 'keyboard'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/',
      lang: 'ts',
      code: `// Destructive alertdialog: focus the safe Cancel button, NEVER the destructive Delete button
useEffect(() => {
  if (open) cancelButtonRef.current?.focus();
}, [open]);`,
      pitfalls: [
        'Auto-focusing the bottom Close button inside a tall scrollable modal scrolls the entire modal body straight to the bottom on open',
        'Auto-focusing a red Delete button causes accidental Enter-key deletions'
      ],
      checklist: [
        'Tall informational modals focus the top heading (`tabIndex={-1}`) or close button so users start at the top',
        'Destructive dialogs focus Cancel or confirmation input'
      ]
    },
    {
      id: 'graceful-empty-clipboard-paste',
      title: 'Clear Paste & Drop Validation Feedback',
      subdomain: 'Form Ergonomics',
      difficulty: 'Foundational',
      summary: 'Validate pasted tokens, JSON schemas, or dropped files immediately and explain exact format expectations inline when invalid content is supplied.',
      standards: ['Form UX', 'Error Recovery'],
      tags: ['paste-validation', 'json-editor', 'file-validation', 'feedback'],
      reference: 'https://www.nngroup.com/articles/error-message-guidelines/',
      lang: 'ts',
      code: `export function validateDroppedFile(file: File, maxBytes: number, allowedExts: string[]): string | null {
  const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
  if (!allowedExts.includes(ext)) return \`Unsupported file type "\${ext}". Allowed: \${allowedExts.join(', ')}\`;
  if (file.size > maxBytes) return \`File exceeds \${Math.round(maxBytes / 1048576)} MB limit.\`;
  return null;
}`,
      pitfalls: [
        'Silently ignoring a dropped unsupported `.exe` or oversized `.mov` file leaves users thinking drag-and-drop is broken',
        'Showing raw byte counts like `15728640 bytes` instead of human-readable `15.0 MB`'
      ],
      checklist: [
        'Rejects invalid files immediately with human-readable sizes and allowed extensions',
        'Valid files in a mixed batch still proceed while only rejected files flag inline errors'
      ]
    },
    {
      id: 'aria-pressed-toggle-consistency',
      title: 'Stateful Filter & Toolbar Toggle Semantics (`aria-pressed`)',
      subdomain: 'Keyboard UX',
      difficulty: 'Foundational',
      summary: 'Communicate pressed/active state on filter chips, sort buttons, bold/italic toolbar buttons, and bookmark buttons via native `aria-pressed="true|false"` alongside visual contrast.',
      standards: ['WAI-ARIA Button APG'],
      tags: ['aria-pressed', 'toggle-buttons', 'filters', 'a11y'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/button/',
      lang: 'tsx',
      code: `<button type="button" aria-pressed={bookmarked} onClick={toggleBookmark}
  className={\`px-3 py-1.5 rounded-lg border text-xs \${bookmarked ? 'bg-sky-500/20 border-sky-400 text-sky-300' : 'border-slate-800 text-slate-400'}\`}>
  {bookmarked ? 'Saved' : 'Save'}
</button>`,
      pitfalls: [
        'Changing BOTH the button label ("Mute" ↔ "Unmute") AND setting `aria-pressed="true"` creates confusing double negatives ("Unmute, pressed")—pick one: static label + `aria-pressed`, OR dynamic label without `aria-pressed`',
        'Relying only on a color fill change without `aria-pressed` hides state from assistive tech'
      ],
      checklist: [
        'Static-label toggle buttons (e.g., "Bold", "Enhanced Pitfalls") always set `aria-pressed`',
        'Dynamic-verb buttons (e.g., "Play" / "Pause") swap label cleanly without confusing `aria-pressed`'
      ]
    }
  ]
};
