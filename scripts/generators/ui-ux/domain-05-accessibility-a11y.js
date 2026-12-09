// Domain 05: Accessibility (WCAG 2.2 AA/AAA, WAI-ARIA APG, Screen Readers & Inclusive Design)
module.exports = {
  id: '05-accessibility-a11y',
  label: 'Accessibility (a11y)',
  description: 'WCAG 2.2 AA/AAA compliance, WAI-ARIA Authoring Practices Guide (APG) widgets, semantic HTML landmarks, contrast, focus management, screen readers, and automated a11y testing.',
  skills: [
    {
      id: 'semantic-html5-landmarks',
      title: 'Semantic HTML5 Document Landmarks (`header`, `nav`, `main`, `aside`, `footer`)',
      subdomain: 'Semantic HTML',
      difficulty: 'Foundational',
      summary: 'Structure every page with native landmark elements so screen reader users jump instantaneously across navigation, main content, complementary panels, and footer.',
      standards: ['HTML Living Standard', 'WCAG 2.2 SC 1.3.1', 'WAI-ARIA Landmarks'],
      tags: ['landmarks', 'semantic-html', 'main', 'nav'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/',
      lang: 'html',
      code: `<header><nav aria-label="Primary">...</nav></header>
<main id="main-content">
  <article>...</article>
  <aside aria-label="Related guides">...</aside>
</main>
<footer>...</footer>`,
      pitfalls: [
        'Having two `<nav>` landmarks without unique `aria-label` attributes makes screen readers announce two indistinguishable "navigation" regions',
        'Placing multiple visible `<main>` landmarks on a single page breaks landmark navigation'
      ],
      checklist: [
        'Page contains exactly one visible `<main>` landmark',
        'Multiple `<nav>` or `<aside>` regions carry concise unique `aria-label` names (omitting the redundant word "navigation")'
      ]
    },
    {
      id: 'heading-hierarchy-outline',
      title: 'Logical Heading Outline (`h1` → `h6`) Without Skipped Levels',
      subdomain: 'Semantic HTML',
      difficulty: 'Foundational',
      summary: 'Use a single clear `<h1>` for page title and nest `<h2>` → `<h3>` strictly by semantic outline rather than visual font size so assistive tech heading navigation works reliably.',
      standards: ['WCAG 2.2 SC 1.3.1', 'WCAG 2.2 SC 2.4.6'],
      tags: ['headings', 'h1', 'outline', 'screen-readers'],
      reference: 'https://www.w3.org/WAI/tutorials/page-structure/headings/',
      lang: 'html',
      code: `<main>
  <h1 class="text-3xl font-extrabold">UI/UX Skills Directory</h1>
  <section>
    <h2 class="text-xl font-bold">Accessibility</h2>
    <h3 class="text-base font-semibold">WCAG 2.2 Contrast</h3>
  </section>
</main>`,
      pitfalls: [
        'Picking `<h4>` instead of `<h2>` solely because `<h4>` looks smaller in default styling—control visual size with utility classes, not heading level',
        'Using `<h1>` for the tiny navbar brand logo on every sub-page instead of the actual page heading'
      ],
      checklist: [
        'One primary `<h1>` names the current view/page cleanly',
        'No heading levels are skipped (`h1` directly to `h4`)'
      ]
    },
    {
      id: 'wcag-text-contrast-aa-aaa',
      title: 'WCAG 2.2 Text Contrast (4.5:1 AA / 3:1 Large / 7:1 AAA)',
      subdomain: 'Visual Accessibility',
      difficulty: 'Foundational',
      summary: 'Verify foreground/background luminance contrast reaches >= 4.5:1 for normal body text (<24px or <18.66px bold) and >= 3:1 for large display headings.',
      standards: ['WCAG 2.2 SC 1.4.3 Contrast (Minimum)', 'WCAG 2.2 SC 1.4.6'],
      tags: ['contrast', 'wcag-1-4-3', 'color', 'readability'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
      lang: 'css',
      code: `/* On #090d16 dark canvas: #94a3b8 (slate-400) = ~7.4:1; #f8fafc = ~18.5:1 */
:root {
  --bg-page: #090d16;
  --text-primary: #f8fafc;
  --text-muted: #94a3b8; /* Avoid #475569 (slate-600) for readable body text */
}`,
      pitfalls: [
        'Using low-contrast `text-slate-500` or light gray placeholder text on dark or white surfaces fails 4.5:1',
        'Forgetting to check contrast of colored text inside tinted alert pills (e.g., bright yellow text on white or dark blue text on dark slate)'
      ],
      checklist: [
        'All normal copy, labels, and links pass >= 4.5:1 against their immediate surface',
        'Placeholder hints, timestamps, and disabled-exempt labels are audited cleanly'
      ]
    },
    {
      id: 'wcag-non-text-contrast',
      title: 'WCAG 2.2 Non-Text Contrast (3:1 for UI Controls & Charts)',
      subdomain: 'Visual Accessibility',
      difficulty: 'Intermediate',
      summary: 'Ensure input borders, toggle tracks, checkboxes, focus rings, standalone icons, and meaningful chart graphics maintain >= 3:1 contrast against adjacent backgrounds.',
      standards: ['WCAG 2.2 SC 1.4.11 Non-text Contrast'],
      tags: ['non-text-contrast', 'wcag-1-4-11', 'inputs', 'borders'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html',
      lang: 'css',
      code: `input, select, textarea {
  background: #0f172a;
  border: 1px solid #475569; /* Strong enough boundary contrast against #090d16 / #0f172a */
}
input:focus-visible { border-color: #38bdf8; outline: 2px solid #38bdf8; outline-offset: 2px; }`,
      pitfalls: [
        'Drawing ultra-faint `#e5e7eb` input borders on `#ffffff` backgrounds makes text fields nearly invisible to low-vision users (~1.2:1 contrast)',
        'Making inactive checkbox borders blend invisibly into dark card surfaces'
      ],
      checklist: [
        'Interactive form boundaries (inputs, checkboxes, switches, focus rings) pass >= 3:1 contrast',
        'Active tab underlines and selected indicator dots clearly stand out at >= 3:1'
      ]
    },
    {
      id: 'wcag-22-target-size-minimum',
      title: 'WCAG 2.2 Target Size Minimum (24×24px AA / 44×44px AAA)',
      subdomain: 'Motor Accessibility',
      difficulty: 'Foundational',
      summary: 'Ensure interactive buttons, icons, checkboxes, and tabs provide at least 24×24 CSS px hit area (44×44px recommended for touch) or equivalent spacing clearance.',
      standards: ['WCAG 2.2 SC 2.5.8 Target Size (Minimum)'],
      tags: ['target-size', 'wcag-2-5-8', 'touch', 'motor'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html',
      lang: 'css',
      code: `.icon-btn {
  min-width: 36px;
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
@media (pointer: coarse) {
  .icon-btn { min-width: 44px; min-height: 44px; }
}`,
      pitfalls: [
        'Clustering 14×14px edit/delete/copy icon buttons 2px apart in table rows causes constant mis-clicks for motor-impaired and touch users',
        'Rendering tiny 12px pagination page-number links with zero padding'
      ],
      checklist: [
        'All standalone controls meet >= 24×24px on desktop and >= 44×44px on coarse touch pointers',
        'Close (`×`) buttons inside modals and banners have generous clickable padding'
      ]
    },
    {
      id: 'wcag-22-focus-not-obscured',
      title: 'WCAG 2.2 Focus Not Obscured (`scroll-padding` & Sticky Layers)',
      subdomain: 'Keyboard & Focus',
      difficulty: 'Intermediate',
      summary: 'Guarantee keyboard-focused elements are never hidden behind sticky headers, floating cookie banners, or fixed chat/action bars.',
      standards: ['WCAG 2.2 SC 2.4.11 Focus Not Obscured (Minimum)'],
      tags: ['focus-not-obscured', 'wcag-2-4-11', 'sticky-header', 'scroll-padding'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html',
      lang: 'css',
      code: `html {
  scroll-padding-top: 5.5rem;    /* Clears sticky header */
  scroll-padding-bottom: 5rem;   /* Clears sticky action bars or mobile bottom nav */
}`,
      pitfalls: [
        'Tabbing backward (`Shift+Tab`) scrolls the focused link right underneath a fixed 64px top navbar',
        'Floating bottom-right help bubbles covering the final Save button in forms'
      ],
      checklist: [
        'Tabbing forward and backward across the entire page keeps every focus ring 100% visible',
        'Sticky bars and floating docks reserve matching `scroll-padding` clearance'
      ]
    },
    {
      id: 'wcag-22-focus-appearance',
      title: 'WCAG 2.2 High-Visibility Focus Ring (`:focus-visible`)',
      subdomain: 'Keyboard & Focus',
      difficulty: 'Foundational',
      summary: 'Style `:focus-visible` with a solid >= 2px high-contrast ring offset cleanly outside the control—never `outline: none` without a stronger visible replacement.',
      standards: ['WCAG 2.2 SC 2.4.7', 'WCAG 2.2 SC 2.4.13 Focus Appearance'],
      tags: ['focus-visible', 'focus-ring', 'wcag-2-4-7', 'wcag-2-4-13'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html',
      lang: 'css',
      code: `button:focus-visible, a:focus-visible, input:focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: 2px;
}
/* Dual-ring technique guarantees contrast over BOTH dark and bright backgrounds */
.dual-focus:focus-visible {
  outline: 2px solid #38bdf8;
  box-shadow: 0 0 0 4px #090d16;
}`,
      pitfalls: [
        'Applying `outline-none` across Tailwind buttons without adding `focus-visible:ring-2` destroys keyboard usability',
        'Clipping focus outlines inside `overflow: hidden` parent wrappers'
      ],
      checklist: [
        'Every focusable element renders an unmistakable >= 2px ring when reached via Tab',
        'Focus rings are never clipped by `overflow: hidden` ancestors'
      ]
    },
    {
      id: 'wcag-22-accessible-authentication',
      title: 'WCAG 2.2 Accessible Authentication (Password Managers & Passkeys)',
      subdomain: 'Cognitive Accessibility',
      difficulty: 'Intermediate',
      summary: 'Allow password manager autofill, paste into credential/OTP fields, and passkey/magic-link sign-in without cognitive puzzle CAPTCHAs or character-slot memory tests.',
      standards: ['WCAG 2.2 SC 3.3.8 Accessible Authentication (Minimum)'],
      tags: ['accessible-auth', 'wcag-3-3-8', 'passkeys', 'paste'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html',
      lang: 'html',
      code: `<form autocomplete="on">
  <label for="login-email">Email</label>
  <input id="login-email" name="username" type="email" autocomplete="username webauthn" required />
  <label for="login-pw">Password</label>
  <input id="login-pw" name="password" type="password" autocomplete="current-password" required />
</form>`,
      pitfalls: [
        'Adding `onPaste={(e) => e.preventDefault()}` on password or 2FA code inputs directly violates WCAG 2.2 SC 3.3.8',
        'Using distorted-text or math-puzzle CAPTCHAs without an accessible alternative'
      ],
      checklist: [
        'Paste and password manager autofill work across email, password, and OTP inputs',
        'Supports standard `autocomplete="username"` and `current-password` attributes'
      ]
    },
    {
      id: 'wcag-22-redundant-entry',
      title: 'WCAG 2.2 Redundant Entry Prevention',
      subdomain: 'Cognitive Accessibility',
      difficulty: 'Foundational',
      summary: 'Auto-populate or allow one-click reuse of data already entered earlier in the same workflow (e.g., "Billing address same as shipping") instead of asking twice.',
      standards: ['WCAG 2.2 SC 3.3.7 Redundant Entry'],
      tags: ['redundant-entry', 'wcag-3-3-7', 'forms', 'checkout'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html',
      lang: 'tsx',
      code: `<label className="flex items-center gap-2 text-sm text-slate-200">
  <input type="checkbox" checked={sameAsShipping} onChange={(e) => setSameAsShipping(e.target.checked)} />
  <span>Billing address is the same as shipping address</span>
</label>`,
      pitfalls: [
        'Forcing users to re-type their email, name, or address across step 1 and step 3 of the same checkout',
        'Wiping form fields when a validation error returns from the server'
      ],
      checklist: [
        'Previously entered session fields auto-populate or offer single-click selection',
        'Server validation failures never clear already-filled valid fields'
      ]
    },
    {
      id: 'wcag-22-reflow-400-zoom',
      title: 'WCAG 2.2 Reflow at 400% Zoom (320 CSS px Width)',
      subdomain: 'Responsive Accessibility',
      difficulty: 'Intermediate',
      summary: 'Verify the entire app reflows cleanly down to 320px CSS viewport width (1280px at 400% zoom) with zero horizontal scrolling or clipped controls.',
      standards: ['WCAG 2.2 SC 1.4.10 Reflow'],
      tags: ['reflow', 'wcag-1-4-10', 'zoom', '320px'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html',
      lang: 'css',
      code: `/* Fluid grid prevents forced horizontal overflow even at 320px */
.responsive-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(260px, 100%), 1fr));
  gap: 1rem;
}`,
      pitfalls: [
        'Writing `minmax(340px, 1fr)` without `min(340px, 100%)` overflows a 320px screen horizontally',
        'Setting fixed pixel widths (`width: 500px`) on modals or search inputs clips off-screen at 400% zoom'
      ],
      checklist: [
        'Zero unintended horizontal scrollbar at 320px width / 400% browser zoom',
        'Code blocks and wide data tables scroll horizontally within their own container without pushing page width'
      ]
    },
    {
      id: 'wcag-200-text-resize',
      title: '200% Text Resize Resilience (`rem` Typography & Flexible Containers)',
      subdomain: 'Responsive Accessibility',
      difficulty: 'Foundational',
      summary: 'Author typography in `rem` units and avoid rigid fixed-height text boxes so increasing browser font size to 200% never clips or overlaps labels.',
      standards: ['WCAG 2.2 SC 1.4.4 Resize Text', 'WCAG 2.2 SC 1.4.12 Text Spacing'],
      tags: ['text-resize', 'rem', 'wcag-1-4-4', 'typography'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html',
      lang: 'css',
      code: `/* Prefer min-height over fixed height on cards, headers, and buttons */
.action-pill { min-height: 2.5rem; padding: 0.5rem 1rem; font-size: 0.875rem; line-height: 1.3; }`,
      pitfalls: [
        'Setting `height: 36px; overflow: hidden;` on buttons or nav items chops text vertically at 200% text size',
        'Setting `html { font-size: 16px; }` in pixels overrides the user’s OS/browser default font-size preference (keep root unset or percentage)'
      ],
      checklist: [
        'Font sizes use `rem` rather than hard `px` overrides on root',
        'Buttons and cards use `min-height` so scaled text expands gracefully'
      ]
    },
    {
      id: 'aria-apg-dialog-modal',
      title: 'WAI-ARIA APG Accessible Modal Dialog Pattern',
      subdomain: 'WAI-ARIA Widgets',
      difficulty: 'Intermediate',
      summary: 'Implement dialogs with `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus containment, Escape dismissal, and trigger focus restoration—or native `<dialog>`.',
      standards: ['WAI-ARIA APG Dialog Modal', 'HTML Dialog'],
      tags: ['aria-dialog', 'modal', 'aria-modal', 'apg'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/',
      lang: 'html',
      code: `<div role="dialog" aria-modal="true" aria-labelledby="dlg-title" aria-describedby="dlg-desc">
  <h2 id="dlg-title">Inspect Skill</h2>
  <p id="dlg-desc">Review integration steps, pitfalls, and checklist.</p>
  <button type="button" aria-label="Close dialog">×</button>
</div>`,
      pitfalls: [
        'Omitting `aria-labelledby` causes screen readers to announce simply "dialog" with no title context',
        'Leaving background content reachable via screen reader virtual cursor (apply `inert` to app root or use native `<dialog>.showModal()`)'
      ],
      checklist: [
        'Has `role="dialog"`, `aria-modal="true"`, and `aria-labelledby` pointing to visible heading',
        'Escape closes modal and returns focus to invoking trigger'
      ]
    },
    {
      id: 'aria-apg-tabs-widget',
      title: 'WAI-ARIA APG Tabs Pattern (`tablist`, `tab`, `tabpanel`)',
      subdomain: 'WAI-ARIA Widgets',
      difficulty: 'Intermediate',
      summary: 'Wire tab bars with `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, and matching `role="tabpanel"` with `aria-labelledby` plus ArrowLeft/ArrowRight navigation.',
      standards: ['WAI-ARIA APG Tabs'],
      tags: ['aria-tabs', 'tablist', 'tabpanel', 'apg'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/tabs/',
      lang: 'html',
      code: `<div role="tablist" aria-label="Skill sections">
  <button role="tab" id="tab-guide" aria-selected="true" aria-controls="panel-guide" tabindex="0">Guide</button>
  <button role="tab" id="tab-raw" aria-selected="false" aria-controls="panel-raw" tabindex="-1">Raw</button>
</div>
<div role="tabpanel" id="panel-guide" aria-labelledby="tab-guide">...</div>`,
      pitfalls: [
        'Using `role="tab"` for primary site navigation links instead of `<nav><a href>`—tabs switch views within the same panel, links navigate routes',
        'Forgetting `aria-selected` or leaving inactive tabs in the main Tab order'
      ],
      checklist: [
        'Each `tab` links to its `tabpanel` via `aria-controls` / `aria-labelledby`',
        'ArrowLeft, ArrowRight, Home, and End switch tabs cleanly'
      ]
    },
    {
      id: 'aria-apg-accordion-pattern',
      title: 'WAI-ARIA APG Accordion Pattern',
      subdomain: 'WAI-ARIA Widgets',
      difficulty: 'Foundational',
      summary: 'Wrap accordion toggle `<button aria-expanded aria-controls>` inside appropriate heading levels (`<h3><button>...</button></h3>`) so screen readers discover sections in heading lists.',
      standards: ['WAI-ARIA APG Accordion'],
      tags: ['aria-accordion', 'aria-expanded', 'headings', 'apg'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/accordion/',
      lang: 'html',
      code: `<h3>
  <button type="button" aria-expanded="false" aria-controls="acc-1" id="acc-btn-1">
    Security &amp; Hygiene Rules
  </button>
</h3>
<div id="acc-1" role="region" aria-labelledby="acc-btn-1" hidden>...</div>`,
      pitfalls: [
        'Nesting `<h3>` inside `<button>` is invalid HTML—ALWAYS put `<button>` inside `<h3>`',
        'Forgetting `hidden` on collapsed panels leaves hidden links tabbable'
      ],
      checklist: [
        'Heading wraps `<button type="button" aria-expanded=... aria-controls=...>`',
        'Collapsed panels use `hidden` or `inert` so focus never enters hidden content'
      ]
    },
    {
      id: 'aria-apg-switch-vs-checkbox',
      title: 'WAI-ARIA Switch (`role="switch"`) vs Checkbox Semantics',
      subdomain: 'WAI-ARIA Widgets',
      difficulty: 'Foundational',
      summary: 'Use `role="switch"` with `aria-checked="true|false"` for immediate on/off binary settings, and reserve `<input type="checkbox">` for multi-selection or form-submitted options.',
      standards: ['WAI-ARIA APG Switch'],
      tags: ['aria-switch', 'checkbox', 'aria-checked', 'apg'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/switch/',
      lang: 'html',
      code: `<button type="button" role="switch" aria-checked="true" aria-labelledby="auto-label">
  <span class="sr-only">On</span>
</button>
<span id="auto-label">Auto-validate schema on edit</span>`,
      pitfalls: [
        'Never include `aria-checked="mixed"` on `role="switch"` (switches are strictly binary `true`/`false`)',
        'Using `<div>` without Space/Enter keydown support instead of native `<button role="switch">`'
      ],
      checklist: [
        'Toggle operates via both Space and Enter keys',
        'State is clearly conveyed via `aria-checked` and visual track/thumb contrast'
      ]
    },
    {
      id: 'aria-live-polite-vs-assertive',
      title: 'WAI-ARIA Live Regions (`polite` vs `assertive` / `role="status"` vs `role="alert"`)',
      subdomain: 'Screen Readers',
      difficulty: 'Intermediate',
      summary: 'Mount live region containers early in the DOM and inject updates using `aria-live="polite"` (`role="status"`) for routine updates and `role="alert"` strictly for urgent errors.',
      standards: ['WAI-ARIA 1.2 Live Regions'],
      tags: ['aria-live', 'role-status', 'role-alert', 'screen-readers'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions',
      lang: 'tsx',
      code: `{/* Keep the live container mounted continuously; update inner text when state changes */}
<div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
  {announcement}
</div>`,
      pitfalls: [
        'Conditionally mounting `<div aria-live="polite">Saved!</div>` at the exact same tick as the text fails to announce in several screen reader / browser combinations—keep the region mounted beforehand',
        'Overusing `aria-live="assertive"` interrupts the screen reader mid-sentence for trivial notices'
      ],
      checklist: [
        'Live region node stays mounted in DOM before dynamic messages populate it',
        'Uses `polite` for search counts and save confirmations; reserves `alert` for critical errors'
      ]
    },
    {
      id: 'aria-describedby-vs-errormessage',
      title: 'Linking Form Hints & Errors (`aria-describedby` & `aria-invalid`)',
      subdomain: 'Accessible Forms',
      difficulty: 'Foundational',
      summary: 'Connect persistent help text and inline validation errors directly to form controls using space-separated `aria-describedby` IDs plus `aria-invalid="true"` when invalid.',
      standards: ['WCAG 2.2 SC 3.3.1', 'WAI-ARIA 1.2'],
      tags: ['aria-describedby', 'aria-invalid', 'forms', 'errors'],
      reference: 'https://www.w3.org/WAI/tutorials/forms/validation/',
      lang: 'html',
      code: `<label for="webhook-url">Webhook URL</label>
<input id="webhook-url" type="url" aria-invalid="true" aria-describedby="webhook-err webhook-hint" />
<p id="webhook-err" class="text-rose-400 text-xs">Must start with https://</p>
<p id="webhook-hint" class="text-slate-400 text-xs">Endpoint must respond 200 OK within 5s.</p>`,
      pitfalls: [
        'Relying exclusively on `aria-errormessage` without `aria-describedby` currently has uneven screen reader support—always include the error ID in `aria-describedby`',
        'Setting `aria-invalid="true"` on untouched empty required fields before user interaction'
      ],
      checklist: [
        'Every field error ID is referenced in `aria-describedby` (error ID first so screen readers read the error before the hint)',
        '`aria-invalid="true"` toggles on only when an actual validation error is displayed'
      ]
    },
    {
      id: 'aria-current-navigation-state',
      title: 'Communicating Active Location with `aria-current`',
      subdomain: 'WAI-ARIA Widgets',
      difficulty: 'Foundational',
      summary: 'Mark active navigation items with `aria-current="page"`, wizard steps with `aria-current="step"`, and TOC headings with `aria-current="location"`.',
      standards: ['WAI-ARIA 1.2 aria-current'],
      tags: ['aria-current', 'navigation', 'stepper', 'breadcrumbs'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-current',
      lang: 'html',
      code: `<nav aria-label="Primary">
  <a href="/catalog" aria-current="page" class="text-sky-400 font-semibold">API Skills</a>
  <a href="/ui-ux" class="text-slate-300">UI/UX Skills</a>
</nav>`,
      pitfalls: [
        'Indicating the active tab solely through a blue CSS class gives screen reader users zero indication which page they are currently viewing',
        'Confusing `aria-selected` (for tabs/listbox options) with `aria-current="page"` (for navigation items)'
      ],
      checklist: [
        'Active navbar item sets `aria-current="page"`',
        'Active wizard step sets `aria-current="step"`'
      ]
    },
    {
      id: 'html-inert-attribute-isolation',
      title: 'Background Isolation with Native `inert` Attribute',
      subdomain: 'Keyboard & Focus',
      difficulty: 'Foundational',
      summary: 'Apply the native HTML `inert` attribute to background app roots or closed off-canvas drawers to simultaneously block pointer events, keyboard Tab focus, and screen reader browsing.',
      standards: ['HTML Living Standard inert'],
      tags: ['inert', 'modals', 'drawers', 'focus-isolation'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert',
      lang: 'tsx',
      code: `<div inert={isModalOpen || undefined}>
  <Navbar />
  <main>...</main>
</div>
{isModalOpen && <Modal onClose={() => setIsModalOpen(false)} />}`,
      pitfalls: [
        'Setting `inert={false}` in older React versions could serialize `"false"` string unless using `inert={isOpen || undefined}` or React 19 boolean support',
        'Applying `inert` to an ancestor that ALSO contains the open modal locks out the modal itself!'
      ],
      checklist: [
        'Modal/drawer renders as a sibling outside the `inert` app container',
        'Off-screen closed mobile drawers receive `inert` so hidden links cannot be Tabbed'
      ]
    },
    {
      id: 'sr-only-visually-hidden-utility',
      title: 'Accessible Visually Hidden (`.sr-only`) Utility Pattern',
      subdomain: 'Screen Readers',
      difficulty: 'Foundational',
      summary: 'Hide text visually while keeping it fully accessible to screen readers using clip-path/1px clipping rather than `display: none` or `visibility: hidden`.',
      standards: ['WCAG 2.2', 'Screen Reader Engineering'],
      tags: ['sr-only', 'visually-hidden', 'screen-readers', 'css'],
      reference: 'https://www.a11yproject.com/posts/how-to-hide-content/',
      lang: 'css',
      code: `.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
}`,
      pitfalls: [
        'Using `display: none`, `visibility: hidden`, or `aria-hidden="true"` hides the label from screen readers too',
        'Using `position: fixed` or leaving `white-space: normal` can cause single-character line breaks that screen readers spell awkwardly'
      ],
      checklist: [
        'Uses `.sr-only` for screen-reader-only headings, skip links, and icon context',
        'Never puts `.sr-only` on interactive buttons without revealing them on `:focus` (`.focus:not-sr-only`)'
      ]
    },
    {
      id: 'accessible-svg-icons-graphics',
      title: 'Accessible SVG Discipline (`aria-hidden` vs `role="img"`)',
      subdomain: 'Media & Graphics',
      difficulty: 'Foundational',
      summary: 'Mark decorative or label-accompanied SVG icons `aria-hidden="true" focusable="false"`, and give standalone meaningful SVGs `role="img"` + `aria-label` (or `<title>`).',
      standards: ['SVG Accessibility API Mappings'],
      tags: ['svg-a11y', 'aria-hidden', 'role-img', 'icons'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/img_role',
      lang: 'html',
      code: `<!-- Decorative icon inside a labeled button -->
<button type="button"><svg aria-hidden="true" focusable="false">...</svg><span>Search</span></button>
<!-- Meaningful standalone graphic -->
<svg role="img" aria-label="Awesome API Skills logo" viewBox="0 0 24 24">...</svg>`,
      pitfalls: [
        'Leaving decorative SVGs without `aria-hidden="true"` causes some screen readers to announce "graphic" or inner `<title>` clutter alongside button text',
        'Putting `aria-label` on an `<svg>` without `role="img"` is ignored by several browser/screen-reader combinations'
      ],
      checklist: [
        'All decorative icons carry `aria-hidden="true"`',
        'Standalone semantic icons/logos declare `role="img"` and concise `aria-label`'
      ]
    },
    {
      id: 'accessible-data-tables-scope',
      title: 'Accessible HTML Data Tables (`<caption>`, `<th scope>`)',
      subdomain: 'Semantic HTML',
      difficulty: 'Foundational',
      summary: 'Use native `<table>`, `<caption>`, `<thead>`, `<tbody>`, and `<th scope="col|row">` so screen reader table mode announces column and row headers automatically on every cell.',
      standards: ['WCAG 2.2 SC 1.3.1', 'HTML Tables'],
      tags: ['tables-a11y', 'th-scope', 'caption', 'screen-readers'],
      reference: 'https://www.w3.org/WAI/tutorials/tables/',
      lang: 'html',
      code: `<div role="region" aria-labelledby="tbl-cap" tabindex="0" class="overflow-x-auto">
  <table>
    <caption id="tbl-cap" class="sr-only">API verification tiers summary</caption>
    <thead><tr><th scope="col">Skill</th><th scope="col">Tier</th><th scope="col">P50</th></tr></thead>
    <tbody><tr><th scope="row">stripe</th><td>code_example_tested</td><td>85ms</td></tr></tbody>
  </table>
</div>`,
      pitfalls: [
        'Building tabular data grids out of nested `<div>` flexboxes strips away native Ctrl+Alt+Arrow screen reader cell navigation',
        'Wrapping wide tables in `overflow-x-auto` without `tabindex="0"` prevents keyboard-only users from scrolling the table horizontally'
      ],
      checklist: [
        'All column headers use `<th scope="col">` and identifying row headers use `<th scope="row">`',
        'Scrollable table wrappers are keyboard-focusable (`tabindex="0"`) with an accessible name'
      ]
    },
    {
      id: 'accessible-form-fieldset-legend',
      title: 'Grouping Radio, Checkbox & Address Sets (`<fieldset>` & `<legend>`)',
      subdomain: 'Accessible Forms',
      difficulty: 'Foundational',
      summary: 'Wrap related radio buttons, multi-checkbox questions, and composite date/address fields in `<fieldset>` with a concise `<legend>` so screen readers announce the question context on every option.',
      standards: ['WCAG 2.2 SC 1.3.1', 'HTML Forms'],
      tags: ['fieldset', 'legend', 'radios', 'checkboxes'],
      reference: 'https://www.w3.org/WAI/tutorials/forms/grouping/',
      lang: 'html',
      code: `<fieldset class="space-y-2">
  <legend class="text-sm font-semibold text-white mb-2">Skill Difficulty</legend>
  <label class="flex items-center gap-2"><input type="radio" name="diff" value="Foundational" /> Foundational</label>
  <label class="flex items-center gap-2"><input type="radio" name="diff" value="Advanced" /> Advanced</label>
</fieldset>`,
      pitfalls: [
        'Rendering 3 radio buttons beneath an unassociated `<p>Select plan</p>` leaves screen reader users hearing only "Pro, radio button 2 of 3" with no question context',
        'Forgetting `<label for="...">` or wrapping `<input>` cleanly inside `<label>` shrinks clickable hit area to a tiny 13px dot'
      ],
      checklist: [
        'Every radio/checkbox group uses `<fieldset>` + `<legend>` (or `role="radiogroup"` + `aria-labelledby`)',
        'Clicking the label text toggles its associated checkbox or radio button'
      ]
    },
    {
      id: 'forced-colors-high-contrast-mode',
      title: 'Windows High Contrast & `forced-colors: active` Support',
      subdomain: 'Visual Accessibility',
      difficulty: 'Intermediate',
      summary: 'Preserve borders, focus outlines, active states, and icons when OS Forced Colors Mode strips background fills and box shadows by using transparent borders and `currentColor`.',
      standards: ['CSS Color Adjustment Module Level 1'],
      tags: ['forced-colors', 'high-contrast', 'whcm', 'system-colors'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors',
      lang: 'css',
      code: `/* Transparent border stays invisible normally, becomes crisp CanvasText in Forced Colors */
.card, .btn { border: 1px solid transparent; }
.btn:focus-visible { outline: 2px solid transparent; outline-offset: 2px; }
@media (forced-colors: active) {
  .tab[aria-selected="true"] { border-bottom: 3px solid Highlight; }
  svg { forced-color-adjust: auto; }
}`,
      pitfalls: [
        'Building buttons and focus indicators purely with `box-shadow` and `background-color` (no `border` or `outline`) makes them completely invisible in Windows High Contrast Mode',
        'Hardcoding `fill="#ffffff"` on SVG icons instead of `currentColor` makes icons disappear on light high-contrast themes'
      ],
      checklist: [
        'Buttons, cards, and focus rings use real CSS `border`/`outline` rather than shadow-only styling',
        'Icons inherit `currentColor` so they adapt automatically in `forced-colors: active`'
      ]
    },
    {
      id: 'prefers-contrast-more',
      title: 'Enhanced Contrast Mode (`@media (prefers-contrast: more)`)',
      subdomain: 'Visual Accessibility',
      difficulty: 'Intermediate',
      summary: 'Boost border visibility, muted ink lightness, and link underlines automatically for users who enable OS Increase Contrast.',
      standards: ['CSS Media Queries Level 5'],
      tags: ['prefers-contrast', 'high-contrast', 'tokens', 'a11y'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast',
      lang: 'css',
      code: `@media (prefers-contrast: more) {
  :root {
    --text-muted: #e2e8f0;
    --border-subtle: #64748b;
  }
  a { text-decoration: underline; }
}`,
      pitfalls: [
        'Relying on `prefers-contrast: more` as an excuse to ship unreadable <4.5:1 muted text in the default theme',
        'Ignoring muted placeholder and secondary caption colors in high-contrast overrides'
      ],
      checklist: [
        'Default theme already passes WCAG 2.2 AA; `prefers-contrast: more` elevates toward AAA clarity',
        'Subtle hairline borders strengthen clearly when higher contrast is requested'
      ]
    },
    {
      id: 'accessible-charts-data-alternatives',
      title: 'Accessible Charts & Data Visualization Alternatives',
      subdomain: 'Media & Graphics',
      difficulty: 'Intermediate',
      summary: 'Provide a concise summary caption (`aria-label`), keyboard-navigable data points or toggleable HTML `<table>` view, and color-blind safe patterns for every chart.',
      standards: ['WCAG 2.2 SC 1.1.1', 'WCAG 2.2 SC 1.4.1'],
      tags: ['charts-a11y', 'data-viz', 'alt-text', 'table-toggle'],
      reference: 'https://www.w3.org/WAI/tutorials/images/complex/',
      lang: 'tsx',
      code: `<figure>
  <figcaption className="flex items-center justify-between text-sm font-semibold">
    <span>Skills by Domain (466 total)</span>
    <button type="button" onClick={() => setShowTable((v) => !v)} className="text-xs text-sky-400">
      {showTable ? 'Show chart' : 'View data table'}
    </button>
  </figcaption>
  {showTable ? <DomainDataTable data={data} /> : <DomainBarChart data={data} />}
</figure>`,
      pitfalls: [
        'Rendering a `<canvas>` or `<svg>` chart with zero text summary or underlying data table makes trends invisible to blind users',
        'Hover-only chart tooltips cannot be inspected by keyboard or screen-reader users'
      ],
      checklist: [
        'Every complex chart states key takeaway in caption and offers an accessible data table view',
        'Series are distinguishable by label/pattern/shape as well as color'
      ]
    },
    {
      id: 'alt-text-decision-tree',
      title: 'Image `alt` Text Decision Tree (Informative, Functional, Decorative)',
      subdomain: 'Media & Graphics',
      difficulty: 'Foundational',
      summary: 'Write concise content-describing `alt` for informative images, destination-describing `alt` for linked images, and empty `alt=""` for purely decorative imagery.',
      standards: ['WCAG 2.2 SC 1.1.1 Non-text Content'],
      tags: ['alt-text', 'images', 'wcag-1-1-1', 'decorative'],
      reference: 'https://www.w3.org/WAI/tutorials/images/decision-tree/',
      lang: 'html',
      code: `<!-- Decorative background texture: empty alt so screen readers skip cleanly -->
<img src="/grid-glow.svg" alt="" aria-hidden="true" />
<!-- Functional logo link: describe destination, not "blue cubes graphic" -->
<a href="/"><img src="/logo.svg" alt="Awesome API Skills home" /></a>`,
      pitfalls: [
        'Omitting the `alt` attribute completely causes screen readers to read raw ugly filenames like `"hero_banner_v3_final.png"`',
        'Starting alt text with redundant phrases like `"Image of..."` or `"Picture of..."`'
      ],
      checklist: [
        'Every `<img>` has an explicit `alt` attribute (never missing)',
        'Purely decorative images use `alt=""` while informative graphics describe the essential meaning'
      ]
    },
    {
      id: 'dyslexia-cognitive-readability',
      title: 'Cognitive & Dyslexia-Friendly Typography Hygiene',
      subdomain: 'Cognitive Accessibility',
      difficulty: 'Foundational',
      summary: 'Left-align multi-line body copy (never full `text-align: justify`), avoid long blocks of all-caps or italics, keep paragraphs short, and ensure generous letter/line spacing.',
      standards: ['WCAG 2.2 SC 1.4.8', 'WCAG 2.2 SC 1.4.12'],
      tags: ['dyslexia', 'cognitive', 'readability', 'typography'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html',
      lang: 'css',
      code: `.readable-prose {
  text-align: start; /* Never justify body prose — avoids visual "rivers of white" */
  line-height: 1.65;
  max-width: 65ch;
}`,
      pitfalls: [
        'Using `text-align: justify` on web copy creates uneven word spacing rivers that hinder dyslexic and low-vision readers',
        'Setting entire warning paragraphs in ALL CAPS and italics slows reading speed dramatically'
      ],
      checklist: [
        'Multi-line prose is start-aligned with >= 1.5 line height and <= 75ch measure',
        'Layout survives WCAG 1.4.12 text-spacing bookmarklet overrides without clipping'
      ]
    },
    {
      id: 'wcag-audio-video-captions',
      title: 'Accessible Media Players (Captions, Transcripts & Audio Controls)',
      subdomain: 'Media & Graphics',
      difficulty: 'Foundational',
      summary: 'Attach WebVTT `<track kind="captions">` to every video with speech, provide text transcripts for audio, and never auto-play audio unmuted.',
      standards: ['WCAG 2.2 SC 1.2.2 Captions', 'WCAG 2.2 SC 1.4.2 Audio Control'],
      tags: ['captions', 'webvtt', 'video', 'transcripts'],
      reference: 'https://www.w3.org/WAI/media/av/captions/',
      lang: 'html',
      code: `<video controls preload="metadata" poster="/demo-poster.webp">
  <source src="/demo.mp4" type="video/mp4" />
  <track kind="captions" src="/demo.en.vtt" srclang="en" label="English" default />
</video>`,
      pitfalls: [
        'Auto-playing video with sound drowns out screen reader speech immediately on page load',
        'Using silent animated demo videos without a brief text summary or pause button'
      ],
      checklist: [
        'Spoken media includes accurate WebVTT captions and accessible transcript',
        'Auto-playing decorative loops are muted, paused under reduced motion, and expose a Pause button'
      ]
    },
    {
      id: 'aria-apg-menu-menubar',
      title: 'WAI-ARIA APG Action Menu Button Pattern',
      subdomain: 'WAI-ARIA Widgets',
      difficulty: 'Intermediate',
      summary: 'Use `role="menu"` and `role="menuitem"` strictly for desktop-style action menus (Copy, Duplicate, Delete)—never for site navigation links—with ArrowUp/ArrowDown focus cycling.',
      standards: ['WAI-ARIA APG Menu Button'],
      tags: ['aria-menu', 'menuitem', 'dropdown', 'apg'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/',
      lang: 'html',
      code: `<button type="button" id="act-btn" aria-haspopup="menu" aria-expanded="true" aria-controls="act-menu">Actions</button>
<ul id="act-menu" role="menu" aria-labelledby="act-btn">
  <li role="none"><button role="menuitem" type="button">Duplicate</button></li>
  <li role="none"><button role="menuitem" type="button">Archive</button></li>
</ul>`,
      pitfalls: [
        'Putting `role="menu"` on a website’s main `<nav>` breaks standard screen reader link lists and expects complex arrow-key traversal',
        'Forgetting `role="none"` on `<li>` wrappers around `<button role="menuitem">` causes invalid ARIA parent-child ownership'
      ],
      checklist: [
        'Uses `role="menu"` strictly for action lists; uses disclosure links for site navigation',
        'ArrowDown/ArrowUp/Home/End/Escape work seamlessly and Tab closes the menu'
      ]
    },
    {
      id: 'aria-apg-disclosure-button',
      title: 'Simple Accessible Disclosure (`aria-expanded` & `aria-controls`)',
      subdomain: 'WAI-ARIA Widgets',
      difficulty: 'Foundational',
      summary: 'Prefer the lightweight Disclosure pattern (`<button aria-expanded="false" aria-controls="id">`) for dropdown navs, filter drawers, and expandable help over heavy ARIA menus.',
      standards: ['WAI-ARIA APG Disclosure'],
      tags: ['disclosure', 'aria-expanded', 'aria-controls', 'simple-a11y'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/',
      lang: 'tsx',
      code: `<button type="button" aria-expanded={open} aria-controls="more-filters" onClick={() => setOpen((v) => !v)}>
  More filters
</button>
<div id="more-filters" hidden={!open}>...</div>`,
      pitfalls: [
        'Applying complex `role="menu"` semantics to a filter popover containing checkboxes and search inputs',
        'Changing `aria-expanded` on an outer `<div>` instead of the `<button>` itself'
      ],
      checklist: [
        '`aria-expanded` sits directly on the `<button>` and matches visible panel state',
        'Closed panel uses `hidden` so Tab skips smoothly past hidden controls'
      ]
    },
    {
      id: 'first-rule-of-aria',
      title: 'First Rule of ARIA: Native HTML Before Custom Roles',
      subdomain: 'Semantic HTML',
      difficulty: 'Foundational',
      summary: 'Always use native `<button>`, `<a href>`, `<input>`, `<select>`, and `<dialog>` instead of `<div role="button">`—native elements provide free keyboard, focus, form, and accessibility semantics.',
      standards: ['W3C Using ARIA — Rule 1'],
      tags: ['first-rule-aria', 'native-html', 'buttons', 'semantics'],
      reference: 'https://www.w3.org/TR/using-aria/#rule1',
      lang: 'html',
      code: `<!-- Good: native button has focus, Enter/Space activation, disabled, and role built in -->
<button type="button">Inspect Skill</button>
<!-- Bad: <div role="button" onclick="..."> misses keyboard, focus, and Space scroll prevention -->`,
      pitfalls: [
        'Using `<a href="#">` or `<div onClick>` for in-page actions instead of `<button type="button">`',
        'Putting redundant roles like `<button role="button">` or `<nav role="navigation">` clutters markup unnecessarily'
      ],
      checklist: [
        'Zero clickable `<div>` or `<span>` controls exist in interactive components',
        'Links (`<a href>`) navigate URLs; buttons (`<button>`) trigger actions or open overlays'
      ]
    },
    {
      id: 'accessible-name-computation',
      title: 'Accessible Name Computation & Visible-Label Match',
      subdomain: 'Screen Readers',
      difficulty: 'Intermediate',
      summary: 'Ensure every control’s programmatic accessible name contains its visible text label (`WCAG 2.5.3 Label in Name`) so voice-control users (Dragon, Voice Control) can activate buttons by speaking what they see.',
      standards: ['WCAG 2.2 SC 2.5.3 Label in Name', 'AccName 1.2'],
      tags: ['label-in-name', 'voice-control', 'aria-label', 'accname'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html',
      lang: 'html',
      code: `<!-- Accessible name starts with the exact visible label -->
<button type="button" aria-label="Inspect Stripe skill">Inspect</button>
<!-- Avoid mismatched aria-label="View details" on a button displaying "Inspect" -->`,
      pitfalls: [
        'Putting `aria-label="Open settings modal"` on a button whose visible text says `"Preferences"` breaks voice commands ("Click Preferences")',
        'Forgetting that `aria-label` completely overwrites visible button text in the accessibility tree'
      ],
      checklist: [
        'Whenever `aria-label` expands a short visible label, it begins with the exact visible text string',
        'Verified in Chrome DevTools Accessibility Inspector ("Computed Properties → Name")'
      ]
    },
    {
      id: 'lang-attribute-multilingual',
      title: 'Document & Inline Language Declarations (`lang` Attribute)',
      subdomain: 'Screen Readers',
      difficulty: 'Foundational',
      summary: 'Declare `<html lang="en">` on the document root and tag foreign-language phrases inline with `lang="fr"`/`lang="ja"` so screen readers switch pronunciation engines accurately.',
      standards: ['WCAG 2.2 SC 3.1.1', 'WCAG 2.2 SC 3.1.2'],
      tags: ['lang', 'i18n', 'pronunciation', 'screen-readers'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html',
      lang: 'html',
      code: `<!doctype html>
<html lang="en">
  <body>
    <p>Follow the Gestalt Law of <span lang="de">Prägnanz</span> for visual simplicity.</p>
  </body>
</html>`,
      pitfalls: [
        'Omitting `<html lang="...">` causes screen readers to read English pages using the user’s non-English OS default voice',
        'Leaving invalid language codes instead of standard BCP 47 tags (`en`, `es`, `zh-Hans`)'
      ],
      checklist: [
        'Root `<html>` carries a valid BCP 47 `lang` attribute',
        'Language switchers update `document.documentElement.lang` dynamically'
      ]
    },
    {
      id: 'page-title-spa-announcements',
      title: 'Dynamic Document `<title>` & SPA Route Change Announcements',
      subdomain: 'Screen Readers',
      difficulty: 'Intermediate',
      summary: 'Update `document.title` accurately on every SPA view switch ("UI/UX Skills — Awesome API Skills") and shift focus or announce view changes cleanly for screen reader users.',
      standards: ['WCAG 2.2 SC 2.4.2 Page Titled'],
      tags: ['document-title', 'spa-a11y', 'route-change', 'screen-readers'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html',
      lang: 'ts',
      code: `useEffect(() => {
  const labels: Record<string, string> = {
    home: 'Awesome API Skills',
    catalog: 'API Skills Catalog — Awesome API Skills',
    uiux: 'UI/UX Skills Library — Awesome API Skills',
    graph: 'Knowledge Graph — Awesome API Skills',
  };
  document.title = labels[activeTab] ?? 'Awesome API Skills';
}, [activeTab]);`,
      pitfalls: [
        'Keeping a static `document.title` across every view makes browser tabs, history, and screen reader window titles indistinguishable',
        'Putting the brand name first on every tab ("Awesome API Skills — ...") hides the unique view name in narrow browser tabs'
      ],
      checklist: [
        'Specific view name comes first, followed by app name',
        'Route/tab switches update `document.title` synchronously'
      ]
    },
    {
      id: 'automated-axe-playwright-a11y',
      title: 'Automated Accessibility Testing with `axe-core` & Playwright',
      subdomain: 'Accessibility Testing',
      difficulty: 'Intermediate',
      summary: 'Integrate `@axe-core/playwright` checks across key routes and open modal states in CI to catch missing labels, contrast regressions, and invalid ARIA automatically.',
      standards: ['WCAG 2.2 AA', 'Deque axe-core'],
      tags: ['axe-core', 'playwright', 'automated-testing', 'ci'],
      reference: 'https://playwright.dev/docs/accessibility-testing',
      lang: 'ts',
      code: `import AxeBuilder from '@axe-core/playwright';
// Inside Playwright test:
const results = await new AxeBuilder({ page })
  .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
  .analyze();
expect(results.violations).toEqual([]);`,
      pitfalls: [
        'Assuming 0 `axe-core` violations equals 100% WCAG compliance—automated tools catch ~30–50% of issues; manual keyboard and screen reader testing is still essential',
        'Testing only the initial home screen while never opening modals, dropdowns, or error states'
      ],
      checklist: [
        'Runs axe checks against all major tabs, open dialogs, and form error states',
        'Pairs automated CI checks with manual Tab/Shift+Tab/Escape walkthroughs'
      ]
    },
    {
      id: 'keyboard-only-qa-audit-protocol',
      title: 'Manual Keyboard-Only QA Audit Protocol',
      subdomain: 'Accessibility Testing',
      difficulty: 'Foundational',
      summary: 'Unplug the mouse and complete every core user journey using only Tab, Shift+Tab, Enter, Space, Arrow keys, and Escape to expose traps, missing focus rings, and dead controls.',
      standards: ['WCAG 2.2 SC 2.1.1 Keyboard', 'WCAG 2.2 SC 2.1.2 No Keyboard Trap'],
      tags: ['keyboard-testing', 'qa', 'no-keyboard-trap', 'audit'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html',
      lang: 'md',
      code: `1. Press Tab from URL bar → verify Skip Link or first nav control shows clear focus ring.
2. Open Search (Cmd+K) → ArrowDown/ArrowUp → Enter opens modal → Escape closes cleanly.
3. Verify focus returns to opener and never gets trapped inside any widget.`,
      pitfalls: [
        'Testing only mouse hover/click hides completely broken clickable `<div>` cards and missing Escape handlers',
        'Forgetting to test `Shift+Tab` backward navigation exposes focus-obscured sticky header bugs'
      ],
      checklist: [
        '100% of interactive controls are reachable and operable via keyboard alone',
        'Zero keyboard traps exist across modals, editors, and embedded widgets'
      ]
    },
    {
      id: 'screen-reader-testing-matrix',
      title: 'Screen Reader Smoke Testing (VoiceOver, NVDA, TalkBack)',
      subdomain: 'Accessibility Testing',
      difficulty: 'Intermediate',
      summary: 'Verify real assistive-technology output using macOS VoiceOver + Safari, Windows NVDA + Firefox/Chrome, and mobile VoiceOver/TalkBack to catch awkward announcements.',
      standards: ['WebAIM Screen Reader Standards'],
      tags: ['voiceover', 'nvda', 'talkback', 'screen-reader-testing'],
      reference: 'https://webaim.org/articles/screenreader_testing/',
      lang: 'md',
      code: `- macOS VoiceOver (Cmd+F5): Open Rotor (Ctrl+Option+U) to inspect Landmarks, Headings, and Links.
- Windows NVDA: Browse Mode (H for headings, D for landmarks, K for links) + Forms Mode verification.`,
      pitfalls: [
        'Testing VoiceOver exclusively in Chrome instead of Safari (its primary supported pair) can report misleading behavior',
        'Checking raw ARIA attributes visually without listening to how concatenated labels actually sound aloud'
      ],
      checklist: [
        'Headings rotor presents a clean, non-redundant document outline',
        'Icon buttons, modals, live notifications, and form errors announce clearly and concisely'
      ]
    },
    {
      id: 'wcag-22-consistent-help',
      title: 'WCAG 2.2 Consistent Help Location',
      subdomain: 'Cognitive Accessibility',
      difficulty: 'Foundational',
      summary: 'Keep Documentation, Support, and Help mechanisms in the same relative order and location across every page so users needing assistance always find them predictably.',
      standards: ['WCAG 2.2 SC 3.2.6 Consistent Help'],
      tags: ['consistent-help', 'wcag-3-2-6', 'navigation', 'docs'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html',
      lang: 'html',
      code: `<footer>
  <a href="/docs">Documentation</a>
  <a href="https://github.com/org/repo/issues">Report an issue</a>
</footer>`,
      pitfalls: [
        'Moving Docs or Support links to totally different slots in header/footer across sub-views',
        'Hiding help links on mobile breakpoints where users often need them most'
      ],
      checklist: [
        'Docs/Help links appear in identical relative order across desktop and mobile navigation',
        'Accessible from every view including error states'
      ]
    },
    {
      id: 'aria-apg-slider-spinbutton',
      title: 'WAI-ARIA Slider & Spinbutton Keyboard Precision',
      subdomain: 'WAI-ARIA Widgets',
      difficulty: 'Intermediate',
      summary: 'Implement range sliders with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, human-readable `aria-valuetext` (e.g., "120 milliseconds"), plus Arrow/PageUp/Home/End keys.',
      standards: ['WAI-ARIA APG Slider'],
      tags: ['aria-slider', 'aria-valuetext', 'range', 'apg'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/slider/',
      lang: 'html',
      code: `<input type="range" id="timeout" min="1" max="30" value="5"
  aria-valuetext="5 seconds" aria-label="Request timeout" />`,
      pitfalls: [
        'Omitting `aria-valuetext` on unit-based sliders (e.g., "$500", "5 seconds", "High") forces screen readers to announce bare meaningless numbers',
        'Building a custom `<div>` slider without PageUp/PageDown/Home/End support when native `<input type="range">` gives it free'
      ],
      checklist: [
        'Uses native `<input type="range">` styled via CSS whenever single-thumb is sufficient',
        'Provides meaningful `aria-valuetext` including units'
      ]
    },
    {
      id: 'accessible-toast-no-focus-steal',
      title: 'Non-Intrusive Status Toasts (Never Steal Keyboard Focus)',
      subdomain: 'Screen Readers',
      difficulty: 'Foundational',
      summary: 'Announce transient status toasts via `aria-live="polite"` without yanking keyboard focus away from the form or table the user is actively operating.',
      standards: ['WAI-ARIA Live Regions', 'WCAG 2.2 SC 3.2.2'],
      tags: ['toast-a11y', 'focus-steal', 'aria-live', 'notifications'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/alert/',
      lang: 'tsx',
      code: `// Announce copy confirmation politely without shifting focus away from the clicked button
<div aria-live="polite" className="sr-only">{copied ? 'Copied SKILL.md to clipboard' : ''}</div>`,
      pitfalls: [
        'Calling `.focus()` on a toast popup rips keyboard focus out of the user’s active form field',
        'Using `role="alert"` for non-urgent success messages interrupts screen readers aggressively'
      ],
      checklist: [
        'Toasts never steal focus on appear',
        'Actionable toasts (Undo) provide a dedicated keyboard shortcut or generous hover/focus-paused duration'
      ]
    },
    {
      id: 'accessible-code-snippets-scroll',
      title: 'Keyboard-Scrollable Code Blocks & Copy Context',
      subdomain: 'Accessible Forms',
      difficulty: 'Foundational',
      summary: 'Make horizontally scrollable `<pre>` code blocks keyboard-focusable (`tabIndex={0}`) with a concise `aria-label` so keyboard users can scroll long lines via Left/Right arrows.',
      standards: ['WCAG 2.2 SC 2.1.1 Keyboard'],
      tags: ['code-blocks', 'scroll-region', 'keyboard', 'a11y'],
      reference: 'https://dequeuniversity.com/rules/axe/4.10/scrollable-region-focusable',
      lang: 'html',
      code: `<pre tabindex="0" role="region" aria-label="TypeScript example code" class="overflow-x-auto p-4 font-mono text-xs">
  <code>const client = new Stripe(process.env.STRIPE_SECRET_KEY!);</code>
</pre>`,
      pitfalls: [
        'Overflowing `<pre>` boxes without `tabindex="0"` trigger `scrollable-region-focusable` violations in axe-core',
        'Putting 10 identical buttons labeled simply `"Copy"` on one page without context (`aria-label="Copy example.ts"`)'
      ],
      checklist: [
        'Scrollable `<pre>` blocks accept focus via `tabIndex={0}` with a clear focus ring',
        'Multiple Copy buttons on one screen include distinct `aria-label` identifying what they copy'
      ]
    },
    {
      id: 'accessible-pagination-landmarks',
      title: 'Accessible Pagination Landmark (`<nav aria-label="Pagination">`)',
      subdomain: 'Semantic HTML',
      difficulty: 'Foundational',
      summary: 'Wrap pagination controls in `<nav aria-label="Pagination">`, mark the active page with `aria-current="page"`, and give Prev/Next buttons explicit text or `aria-label`.',
      standards: ['WAI-ARIA Landmarks', 'a11y-style-guide'],
      tags: ['pagination-a11y', 'aria-current', 'navigation'],
      reference: 'https://www.a11ymatters.com/pattern/pagination/',
      lang: 'html',
      code: `<nav aria-label="Pagination" class="flex items-center gap-1">
  <button type="button" aria-label="Previous page" disabled>← Prev</button>
  <button type="button" aria-current="page" aria-label="Page 1, current page">1</button>
  <button type="button" aria-label="Go to page 2">2</button>
  <button type="button" aria-label="Next page">Next →</button>
</nav>`,
      pitfalls: [
        'Rendering bare `‹` and `›` chevron buttons with no `aria-label` makes them read as "single left-pointing angle quotation mark"',
        'Using `aria-label="1"` instead of `"Page 1"` gives ambiguous context in screen reader button lists'
      ],
      checklist: [
        'Active page button sets `aria-current="page"`',
        'Disabled Prev/Next controls cleanly indicate boundary state'
      ]
    },
    {
      id: 'accessible-loading-aria-busy',
      title: 'Communicating Async Loading (`aria-busy` & Status Announcements)',
      subdomain: 'Screen Readers',
      difficulty: 'Foundational',
      summary: 'Set `aria-busy="true"` on updating sections while skeletons load and announce completion count once results populate so screen reader users aren’t left in silence.',
      standards: ['WAI-ARIA 1.2 aria-busy'],
      tags: ['aria-busy', 'loading-a11y', 'skeletons', 'status'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-busy',
      lang: 'tsx',
      code: `<section aria-busy={isLoading} aria-label="Search results">
  <div role="status" className="sr-only">
    {isLoading ? 'Loading skills...' : \`Showing \${results.length} matching skills\`}
  </div>
  {isLoading ? <SkeletonGrid /> : <ResultsGrid items={results} />}
</section>`,
      pitfalls: [
        'Rendering 12 identical `role="status"` skeleton cards causes screen readers to announce "Loading" 12 times in a row',
        'Forgetting to set `aria-busy="false"` once loading resolves keeps assistive tech ignoring the updated section'
      ],
      checklist: [
        'Single `role="status"` summarizes loading and resolved result count cleanly',
        'Skeleton decorative blocks carry `aria-hidden="true"`'
      ]
    },
    {
      id: 'wcag-22-motion-flashing-safety',
      title: 'Seizure-Safe Motion & Three-Flashes Guard',
      subdomain: 'Visual Accessibility',
      difficulty: 'Foundational',
      summary: 'Ensure no animation, loading shimmer, or WebGL canvas flashes more than 3 times per second across bright/dark or red luminance boundaries.',
      standards: ['WCAG 2.2 SC 2.3.1 Three Flashes or Below Threshold'],
      tags: ['seizure-safety', 'wcag-2-3-1', 'flashing', 'motion-a11y'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html',
      lang: 'css',
      code: `/* Calm pulse >= 1.8s cycle with subtle opacity range (0.55..1) avoids harsh flashing */
@keyframes calm-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.55; } }
.subtle-skeleton { animation: calm-pulse 2s ease-in-out infinite; }`,
      pitfalls: [
        'Rapid strobe-like skeleton flashes (`200ms` cycles) or frantic red alarm blinking can trigger photosensitive seizures',
        'Uncontrolled high-contrast shader loops on landing heroes'
      ],
      checklist: [
        'All pulsing animations stay slow (>= 1.5s cycle) with gentle luminance delta',
        'Zero rapid flashing effects exist anywhere in UI or canvas backgrounds'
      ]
    },
    {
      id: 'accessible-external-links-cue',
      title: 'Clear New-Tab External Link Security & Screen-Reader Cues',
      subdomain: 'Semantic HTML',
      difficulty: 'Foundational',
      summary: 'Always pair `target="_blank"` with `rel="noopener noreferrer"` and include a subtle external-link icon plus `(opens in a new tab)` screen-reader context.',
      standards: ['WCAG 2.2 SC 3.2.5', 'Web Security'],
      tags: ['external-links', 'noopener', 'target-blank', 'a11y'],
      reference: 'https://www.w3.org/WAI/WCAG22/Techniques/general/G200',
      lang: 'html',
      code: `<a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1">
  <span>WCAG 2.2 Specification</span>
  <span class="sr-only">(opens in a new tab)</span>
  <svg aria-hidden="true" width="12" height="12">...</svg>
</a>`,
      pitfalls: [
        'Opening internal navigation links in new tabs unexpectedly breaks the browser Back button',
        'Using `target="_blank"` without notifying screen reader users that context is switching to a new tab'
      ],
      checklist: [
        'External `target="_blank"` links include `rel="noopener noreferrer"`',
        'Provides both visual external-arrow icon and `.sr-only` new-tab hint'
      ]
    },
    {
      id: 'accessible-required-field-markers',
      title: 'Unambiguous Required vs Optional Form Field Indicators',
      subdomain: 'Accessible Forms',
      difficulty: 'Foundational',
      summary: 'Mark optional fields clearly with `(optional)` when most fields are required—or pair `required` / `aria-required="true"` with a clear legend explaining `*` indicators.',
      standards: ['WCAG 2.2 SC 3.3.2 Labels or Instructions'],
      tags: ['required-fields', 'aria-required', 'forms', 'labels'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html',
      lang: 'html',
      code: `<label for="org-name" class="block text-sm font-medium">
  Organization name <span aria-hidden="true" class="text-rose-400">*</span>
</label>
<input id="org-name" required aria-required="true" />`,
      pitfalls: [
        'Using a bare red `*` with no explanation and no `required` attribute leaves screen readers reading "star" with no semantic required state',
        'Indicating required fields solely via a red label color without text or asterisk'
      ],
      checklist: [
        'Decorative `*` marks carry `aria-hidden="true"` while `<input>` carries native `required`',
        'If 80%+ fields are required, mark the few optional ones explicitly as `(optional)`'
      ]
    },
    {
      id: 'aria-apg-checkbox-tri-state',
      title: 'Accessible Group Select-All (`aria-checked="mixed"`)',
      subdomain: 'WAI-ARIA Widgets',
      difficulty: 'Intermediate',
      summary: 'Expose partial child selection accurately on parent checkboxes using DOM `.indeterminate = true` (native) or `aria-checked="mixed"` (custom) with clear group labeling.',
      standards: ['WAI-ARIA APG Checkbox (Mixed-State)'],
      tags: ['mixed-checkbox', 'aria-checked', 'select-all', 'apg'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/examples/checkbox-mixed/',
      lang: 'html',
      code: `<label class="inline-flex items-center gap-2 text-xs">
  <input type="checkbox" id="select-all" aria-label="Select all visible skills" />
  <span>Select all (3 of 24 selected)</span>
</label>`,
      pitfalls: [
        'Forgetting `aria-label` on header-row table checkboxes leaves them completely unlabeled',
        'Showing a solid checkmark instead of a dash icon for partial selection'
      ],
      checklist: [
        'Every table row checkbox has a unique `aria-label="Select <item name>"`',
        'Parent checkbox visually renders dash (`—`) and sets `.indeterminate = true` for partial state'
      ]
    },
    {
      id: 'accessible-color-swatch-picker',
      title: 'Accessible Color Swatch Picker (`radiogroup` + Color Names)',
      subdomain: 'Accessible Forms',
      difficulty: 'Intermediate',
      summary: 'Give every color swatch a human-readable color name ("Sky Blue", "Violet") via `aria-label`, clear selected checkmark/ring contrast, and Arrow-key `radiogroup` traversal.',
      standards: ['WCAG 2.2 SC 1.4.1', 'WAI-ARIA Radiogroup'],
      tags: ['color-picker', 'swatches', 'radiogroup', 'a11y'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/radio/',
      lang: 'tsx',
      code: `<div role="radiogroup" aria-label="Accent color" className="flex gap-2">
  {SWATCHES.map((s) => (
    <button key={s.hex} type="button" role="radio" aria-checked={value === s.hex} aria-label={s.name}
      onClick={() => onChange(s.hex)} style={{ backgroundColor: s.hex }}
      className="h-8 w-8 rounded-full flex items-center justify-center ring-offset-2 ring-offset-slate-950 focus-visible:ring-2" />
  ))}
</div>`,
      pitfalls: [
        'Rendering unlabeled colored circles forces blind and color-blind users to guess between hex codes',
        'Showing selection only via a subtle color border that fails 3:1 contrast against the swatch fill'
      ],
      checklist: [
        'Every swatch has a plain-English color name (`aria-label`)',
        'Selected swatch displays a high-contrast inner checkmark or separated outer ring'
      ]
    },
    {
      id: 'accessible-star-rating-input',
      title: 'Accessible Star Rating Input (`radiogroup` + Native Radios)',
      subdomain: 'Accessible Forms',
      difficulty: 'Foundational',
      summary: 'Build interactive ratings using a `<fieldset>` of native radio inputs ("1 star" through "5 stars") so keyboard arrows, screen readers, and form submission work natively.',
      standards: ['HTML Radio Inputs', 'WCAG 2.2'],
      tags: ['rating', 'stars', 'radiogroup', 'forms'],
      reference: 'https://www.w3.org/WAI/tutorials/forms/grouping/',
      lang: 'html',
      code: `<fieldset class="flex items-center gap-1">
  <legend class="sr-only">Rate this skill</legend>
  <label><input type="radio" name="rating" value="1" class="sr-only" /><span aria-hidden="true">★</span><span class="sr-only">1 star</span></label>
  <label><input type="radio" name="rating" value="5" class="sr-only" /><span aria-hidden="true">★</span><span class="sr-only">5 stars</span></label>
</fieldset>`,
      pitfalls: [
        'Building star ratings out of 5 `<svg onClick>` icons completely locks out keyboard and screen reader users',
        'Displaying read-only star glyphs `"★★★★☆"` without `aria-label="Rated 4 out of 5 stars"` makes screen readers read "black star black star black star black star white star"'
      ],
      checklist: [
        'Read-only ratings hide star glyphs (`aria-hidden="true"`) behind a clean `aria-label="4.5 out of 5 stars"`',
        'Interactive ratings use native radio inputs with `:focus-within` visible ring'
      ]
    },
    {
      id: 'accessible-drag-handle-instructions',
      title: 'Accessible Sortable List Instructions & Live Reorder Feedback',
      subdomain: 'WAI-ARIA Widgets',
      difficulty: 'Advanced',
      summary: 'Pair drag handles with `aria-roledescription="sortable"`, concise keyboard usage instructions via `aria-describedby`, and `aria-live="assertive"` move announcements.',
      standards: ['WCAG 2.2 SC 2.5.7', 'WAI-ARIA'],
      tags: ['sortable', 'drag-a11y', 'aria-roledescription', 'live-region'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html',
      lang: 'tsx',
      code: `<button type="button" aria-roledescription="sortable" aria-describedby="sort-instructions"
  onKeyDown={handleReorderKey}>
  Reorder {item.title}
</button>
<p id="sort-instructions" className="sr-only">Press Space to pick up, Arrow keys to move, Space to drop.</p>`,
      pitfalls: [
        'Overusing `aria-roledescription` on standard buttons confuses users—reserve it strictly for genuine custom sortable handles',
        'Moving an item in DOM order without announcing its new 1-based index ("Moved to position 3 of 8")'
      ],
      checklist: [
        'Provides single-click Move Up/Down controls alongside Space+Arrow keyboard drag',
        'Announces pick-up, move position, drop, and Escape cancel cleanly'
      ]
    },
    {
      id: 'aria-hidden-focusable-guard',
      title: 'Preventing Focusable Descendants Inside `aria-hidden="true"`',
      subdomain: 'Keyboard & Focus',
      difficulty: 'Foundational',
      summary: 'Never place focusable buttons, links, or inputs inside an `aria-hidden="true"` container—use `inert` or `hidden` whenever hiding interactive subtrees.',
      standards: ['WAI-ARIA 1.2', 'axe aria-hidden-focus'],
      tags: ['aria-hidden', 'focus-bug', 'inert', 'axe'],
      reference: 'https://dequeuniversity.com/rules/axe/4.10/aria-hidden-focus',
      lang: 'html',
      code: `<!-- Correct: inert hides from BOTH assistive tech AND keyboard focus -->
<aside id="closed-drawer" inert>
  <a href="/settings">Settings</a>
</aside>`,
      pitfalls: [
        'Setting `aria-hidden="true"` on a closed slide-out menu leaves all its `<a>` links focusable via Tab, causing invisible silent focus stops',
        'Putting `aria-hidden="true"` on a wrapper while forgetting a nested `tabIndex={0}` SVG or button inside it'
      ],
      checklist: [
        'Hidden interactive panels always use `hidden` or `inert`, never bare `aria-hidden="true"`',
        'Zero `aria-hidden-focus` violations in automated axe scans'
      ]
    },
    {
      id: 'accessible-modal-scroll-keyboard',
      title: 'Keyboard Scrollable Modal Content Regions',
      subdomain: 'Keyboard & Focus',
      difficulty: 'Foundational',
      summary: 'Give long scrollable modal bodies `tabIndex={0}` or ensure focus starts inside the scrollable region so keyboard users can scroll long guides with ArrowDown/PageDown.',
      standards: ['WCAG 2.2 SC 2.1.1'],
      tags: ['modal-scroll', 'keyboard', 'scrollable-region', 'a11y'],
      reference: 'https://dequeuniversity.com/rules/axe/4.10/scrollable-region-focusable',
      lang: 'html',
      code: `<div role="dialog" aria-modal="true" aria-labelledby="doc-title" class="max-h-[90vh] flex flex-col">
  <h2 id="doc-title">Specification</h2>
  <div tabindex="0" class="flex-1 overflow-y-auto p-6 focus-visible:outline-sky-400">...</div>
</div>`,
      pitfalls: [
        'A long read-only Terms or SKILL.md modal with no focusable elements inside the body makes it impossible for keyboard users to scroll down',
        'Setting `overflow: hidden` on the modal container without `flex-1 min-h-0` on the inner body cuts off content permanently on small laptop screens'
      ],
      checklist: [
        'Long scrollable modal body scrolls smoothly with ArrowDown/PageDown via keyboard',
        'Footer Close button stays anchored and reachable without scrolling 10 screens'
      ]
    },
    {
      id: 'accessible-icon-only-button-audit',
      title: 'Icon-Only Button Labeling & Tooltip Synchronization',
      subdomain: 'Screen Readers',
      difficulty: 'Foundational',
      summary: 'Audit every icon-only button (`×`, search, GitHub, copy, edit, delete) to guarantee an explicit, action-oriented `aria-label` and `aria-hidden="true"` on its inner `<svg>`.',
      standards: ['WCAG 2.2 SC 4.1.2 Name, Role, Value'],
      tags: ['icon-buttons', 'aria-label', 'wcag-4-1-2', 'audit'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html',
      lang: 'html',
      code: `<button type="button" aria-label="Close search modal" class="p-2 rounded-lg text-slate-400 hover:text-white">
  <svg aria-hidden="true" width="18" height="18">...</svg>
</button>`,
      pitfalls: [
        'Leaving `<button onClick={onClose}><X /></button>` with no `aria-label` fails WCAG 4.1.2 immediately ("button" with no name)',
        'Relying only on the `title` attribute provides poor mobile and inconsistent screen reader support compared to `aria-label`'
      ],
      checklist: [
        'Zero unlabeled `<button>` or `<a>` elements exist anywhere in the DOM',
        'Every icon `<svg>` inside a button carries `aria-hidden="true"`'
      ]
    },
    {
      id: 'wcag-22-pointer-cancellation',
      title: 'WCAG 2.2 Pointer Cancellation (Trigger on Up-Event, Not Down)',
      subdomain: 'Motor Accessibility',
      difficulty: 'Foundational',
      summary: 'Fire button and menu activations on `click` / `pointerup` rather than `mousedown` / `pointerdown` so users who press the wrong control can drag off and cancel safely.',
      standards: ['WCAG 2.2 SC 2.5.2 Pointer Cancellation'],
      tags: ['pointer-cancellation', 'wcag-2-5-2', 'click', 'motor'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html',
      lang: 'tsx',
      code: `// Use standard onClick (up-event) so users can abort accidental presses by sliding off the button
<button type="button" onClick={handleDelete}>Delete item</button>`,
      pitfalls: [
        'Binding destructive or navigation actions to `onMouseDown` / `onTouchStart` prevents users with tremors from sliding off to cancel an accidental press',
        'Only use down-event activation where essential (e.g., virtual piano keys or drawing canvas brush strokes)'
      ],
      checklist: [
        'All standard buttons, links, tabs, and menu items activate on `onClick` (up-event)',
        'Drag handles abort cleanly when released outside drop zones or on Escape'
      ]
    },
    {
      id: 'accessible-autocomplete-live-count',
      title: 'Announcing Filtered Search & Autocomplete Result Counts',
      subdomain: 'Screen Readers',
      difficulty: 'Intermediate',
      summary: 'Pair live filter bars and comboboxes with a debounced polite status announcement ("14 skills found" / "No matching skills") so blind users hear filter feedback immediately.',
      standards: ['WAI-ARIA Combobox APG', 'WCAG 2.2 SC 4.1.3 Status Messages'],
      tags: ['status-messages', 'wcag-4-1-3', 'search-a11y', 'aria-live'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html',
      lang: 'tsx',
      code: `<output aria-live="polite" aria-atomic="true" className="text-xs font-mono text-slate-400">
  Showing {filtered.length} of {total} skills
</output>`,
      pitfalls: [
        'Updating search result grids silently without a live `<output>` leaves blind users thinking typing did nothing',
        'Announcing every character immediately while the user is still typing fast—debounce announcements slightly (~300ms) for remote searches'
      ],
      checklist: [
        'Visible result count lives inside `<output aria-live="polite">`',
        'Zero-result states clearly announce that 0 items matched'
      ]
    }
  ]
};
