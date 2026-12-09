// Domain 01: Design Principles, Visual Hierarchy, Laws of UX, Color & Typography (60 authentic skills)
module.exports = {
  id: '01-design-principles',
  label: 'Design Principles',
  description: 'Visual hierarchy, Gestalt psychology, Laws of UX, typography systems, color science, spatial grids, and usability heuristics.',
  skills: [
    {
      id: 'visual-hierarchy-scale',
      title: 'Visual Hierarchy & Typographic Scale',
      subdomain: 'Visual Hierarchy',
      difficulty: 'Foundational',
      summary: 'Establish clear primary, secondary, and tertiary scanning order using size ratio, weight contrast, and color luminance rather than borders.',
      standards: ['Typography', 'Material Design 3', 'CSS'],
      tags: ['hierarchy', 'typography', 'scannability', 'scale'],
      reference: 'https://m3.material.io/styles/typography/overview',
      lang: 'css',
      code: `:root {
  --text-display: clamp(2rem, 1.4rem + 2.4vw, 3.25rem);
  --text-h2: clamp(1.375rem, 1.15rem + 0.9vw, 1.875rem);
  --text-body: 1rem;
  --text-meta: 0.8125rem;
}
.hero-title { font-size: var(--text-display); font-weight: 800; letter-spacing: -0.025em; line-height: 1.1; }
.meta-caption { font-size: var(--text-meta); color: var(--fg-muted); line-height: 1.4; }`,
      pitfalls: [
        'Using more than 4 competing type sizes on a single viewport flattens visual hierarchy',
        'Relying solely on color hue without weight or scale contrast fails in monochrome and low-vision viewing'
      ],
      checklist: [
        'Primary heading is at least 1.75x the body font size on desktop viewports',
        'Distinct foreground luminance steps separate headings, body copy, and secondary metadata'
      ]
    },
    {
      id: 'gestalt-proximity',
      title: 'Gestalt Law of Proximity',
      subdomain: 'Gestalt Psychology',
      difficulty: 'Foundational',
      summary: 'Group related controls and labels closer together than unrelated sections so users infer structure without extra divider lines.',
      standards: ['Gestalt Principles', 'NN/g'],
      tags: ['gestalt', 'proximity', 'spacing', 'grouping'],
      reference: 'https://www.nngroup.com/articles/gestalt-proximity/',
      lang: 'css',
      code: `.form-group { display: grid; gap: 0.375rem; } /* Tight label-to-input bond (6px) */
.form-stack { display: grid; gap: 1.25rem; }  /* Clear separation between fields (20px) */
.form-section + .form-section { margin-top: 2.5rem; } /* Distinct section boundary (40px) */`,
      pitfalls: [
        'Equal margins above and below a heading detach it from the content it introduces',
        'Wrapping every minor field group in boxes adds visual noise instead of relying on spacing ratios'
      ],
      checklist: [
        'Outer spacing between groups is at least 2x the inner spacing between related elements',
        'Form labels sit measurably closer to their own input than to the preceding input'
      ]
    },
    {
      id: 'gestalt-similarity',
      title: 'Gestalt Law of Similarity',
      subdomain: 'Gestalt Psychology',
      difficulty: 'Foundational',
      summary: 'Signal shared function and hierarchy by giving equivalent interactive elements consistent shape, color, typography, and elevation.',
      standards: ['Gestalt Principles', 'NN/g'],
      tags: ['gestalt', 'similarity', 'consistency', 'affordance'],
      reference: 'https://www.nngroup.com/articles/gestalt-similarity/',
      lang: 'css',
      code: `.btn-primary { background: var(--accent); color: #fff; border-radius: 0.5rem; font-weight: 600; }
.btn-secondary { background: transparent; color: var(--fg); border: 1px solid var(--border); border-radius: 0.5rem; }
.tag-static { border-radius: 0.25rem; font-size: 0.75rem; cursor: default; } /* Visually distinct from buttons */`,
      pitfalls: [
        'Styling non-clickable status labels identically to interactive buttons causes false affordances',
        'Using the primary brand color for both primary CTAs and static decorative icons dilutes action recognition'
      ],
      checklist: [
        'All interactive links and buttons share a consistent visual treatment across views',
        'Non-interactive metadata labels are clearly distinct from clickable controls'
      ]
    },
    {
      id: 'gestalt-common-region',
      title: 'Gestalt Law of Common Region',
      subdomain: 'Gestalt Psychology',
      difficulty: 'Foundational',
      summary: 'Enclose distinct multi-part units inside a subtle shared surface or hairline border when proximity alone cannot disambiguate membership.',
      standards: ['Gestalt Principles', 'Laws of UX'],
      tags: ['gestalt', 'common-region', 'cards', 'surfaces'],
      reference: 'https://lawsofux.com/law-of-common-region/',
      lang: 'css',
      code: `.card-region {
  background: var(--surface-raised);
  border: 1px solid var(--border-subtle);
  border-radius: 0.75rem;
  padding: 1.25rem;
}
.card-region-footer { margin-top: 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border-subtle); }`,
      pitfalls: [
        'Nesting more than two bordered containers inside one another creates claustrophobic "card-in-a-card" clutter',
        'High-contrast borders around every cell compete with the content inside'
      ],
      checklist: [
        'Surface contrast between page canvas and card region is subtle (3-6% lightness shift)',
        'Cards are used only when items contain multiple heterogeneous data points or actions'
      ]
    },
    {
      id: 'gestalt-figure-ground',
      title: 'Gestalt Figure-Ground Separation',
      subdomain: 'Gestalt Psychology',
      difficulty: 'Foundational',
      summary: 'Separate foreground focal content and overlays from background canvas using luminance, elevation shadows, and backdrop scrims.',
      standards: ['Gestalt Principles', 'CSS'],
      tags: ['figure-ground', 'overlays', 'scrim', 'depth'],
      reference: 'https://www.interaction-design.org/literature/topics/gestalt-principles',
      lang: 'css',
      code: `.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgb(9 13 22 / 72%);
  backdrop-filter: blur(4px);
}
.modal-surface {
  background: var(--surface-elevated);
  border: 1px solid var(--border-strong);
  box-shadow: 0 24px 64px rgb(0 0 0 / 55%);
}`,
      pitfalls: [
        'Placing white text directly over bright hero photography without a gradient scrim destroys legibility',
        'Opening a modal without dimming the background leaves users unsure which layer is active'
      ],
      checklist: [
        'Overlays use a translucent dark scrim and stronger border/shadow to establish clear foreground separation',
        'Text placed over imagery always sits atop a scrim that guarantees >= 4.5:1 contrast'
      ]
    },
    {
      id: 'gestalt-continuity',
      title: 'Gestalt Law of Continuity',
      subdomain: 'Gestalt Psychology',
      difficulty: 'Foundational',
      summary: 'Align elements along strong vertical and horizontal axes so the eye glides smoothly across tables, forms, timelines, and navigation.',
      standards: ['Gestalt Principles', 'CSS Grid'],
      tags: ['gestalt', 'alignment', 'continuity', 'timelines'],
      reference: 'https://www.nngroup.com/articles/gestalt-principles/',
      lang: 'css',
      code: `.timeline { position: relative; padding-left: 1.75rem; }
.timeline::before {
  content: '';
  position: absolute;
  left: 0.5rem;
  top: 0.5rem;
  bottom: 0.5rem;
  width: 2px;
  background: var(--border-subtle);
}`,
      pitfalls: [
        'Mixing centered headings with left-aligned body text in narrow columns breaks the left reading rail',
        'Misaligned icon baselines disrupt vertical scanning down sidebar navigation lists'
      ],
      checklist: [
        'All primary column items share a single crisp left alignment rail',
        'Horizontal carousels intentionally peek the next card to visually imply continuation'
      ]
    },
    {
      id: 'gestalt-closure',
      title: 'Gestalt Law of Closure',
      subdomain: 'Gestalt Psychology',
      difficulty: 'Intermediate',
      summary: 'Leverage the brain’s tendency to complete partial shapes for minimal iconography, circular progress rings, and clean open tables.',
      standards: ['Gestalt Principles', 'SVG'],
      tags: ['gestalt', 'closure', 'icons', 'minimalism'],
      reference: 'https://www.interaction-design.org/literature/topics/gestalt-principles',
      lang: 'html',
      code: `<svg viewBox="0 0 36 36" width="36" height="36" role="img" aria-label="75% complete">
  <circle cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-width="3" />
  <circle cx="18" cy="18" r="15.5" fill="none" stroke="#38bdf8" stroke-width="3"
    stroke-dasharray="73 98" stroke-linecap="round" transform="rotate(-90 18 18)" />
</svg>`,
      pitfalls: [
        'Over-abstracting icons past recognizable silhouette thresholds forces users to guess meaning',
        'Omitting subtle track backgrounds behind progress arcs makes percentage completion hard to gauge'
      ],
      checklist: [
        'Minimal icons remain recognizable at 16px and 20px sizes',
        'Partial progress indicators include an accessible numeric label or aria-valuenow'
      ]
    },
    {
      id: 'gestalt-pragnanz',
      title: 'Law of Prägnanz (Simplicity)',
      subdomain: 'Gestalt Psychology',
      difficulty: 'Foundational',
      summary: 'Reduce complex interface components to the simplest, most symmetrical geometric forms so cognitive interpretation is instantaneous.',
      standards: ['Laws of UX', 'Gestalt Principles'],
      tags: ['pragnanz', 'simplicity', 'clarity', 'reduction'],
      reference: 'https://lawsofux.com/law-of-pragnanz/',
      lang: 'css',
      code: `.metric-tile {
  display: grid;
  grid-template-rows: auto auto;
  gap: 0.25rem;
  padding: 1rem 1.25rem;
  border-radius: 0.75rem;
  border: 1px solid var(--border-subtle);
}`,
      pitfalls: [
        'Adding decorative corner brackets, nested gradients, and redundant dividers slows visual parsing',
        'Irregular polygon or asymmetrical cards compete with data legibility'
      ],
      checklist: [
        'Every visual rule, shadow, and icon serves a concrete informational or interactive role',
        'Complex visualizations simplify defaults and reveal secondary layers on demand'
      ]
    },
    {
      id: 'fitts-law-target-ergonomics',
      title: "Fitts's Law & Interactive Target Ergonomics",
      subdomain: 'Laws of UX',
      difficulty: 'Foundational',
      summary: 'Size primary actions generously and position them close to the user’s cursor or thumb trajectory to minimize acquisition time and mis-taps.',
      standards: ['Laws of UX', 'WCAG 2.2 SC 2.5.8', 'Apple HIG'],
      tags: ['fitts-law', 'hit-targets', 'ergonomics', 'buttons'],
      reference: 'https://lawsofux.com/fittss-law/',
      lang: 'css',
      code: `.action-btn {
  min-height: 44px;
  min-width: 44px;
  padding-inline: 1.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}`,
      pitfalls: [
        'Making only an 14px icon clickable while leaving the surrounding button padding inert causes missed taps',
        'Placing destructive "Delete" actions directly adjacent to "Save" increases accidental error rates'
      ],
      checklist: [
        'Touch targets meet >= 44x44px (Apple HIG) or >= 24x24px minimum with spacing (WCAG 2.2 AA)',
        'Primary submit actions sit close to the last interacted form field or sticky footer'
      ]
    },
    {
      id: 'hicks-law-choice-reduction',
      title: "Hick's Law & Decision Complexity Control",
      subdomain: 'Laws of UX',
      difficulty: 'Foundational',
      summary: 'Minimize top-level choices, group related options, and highlight recommended defaults so reaction time stays fast.',
      standards: ['Laws of UX', 'NN/g'],
      tags: ['hicks-law', 'navigation', 'decision-fatigue', 'defaults'],
      reference: 'https://lawsofux.com/hicks-law/',
      lang: 'tsx',
      code: `const PRIMARY_NAV = ['Overview', 'Catalog', 'Studio', 'Graph', 'Docs'] as const;
// Keep top-level navigation to 5-7 scannable choices; group secondary actions into an overflow menu.`,
      pitfalls: [
        'Dumping 18 ungrouped filter checkboxes or top-nav links overwhelms first-time users',
        'Over-nesting options into 4+ submenu levels hides common tasks while pretending to simplify'
      ],
      checklist: [
        'Top navigation holds 5-7 clear items without wrapping to a second row',
        'Pricing plans or configuration wizards highlight one clearly recommended default'
      ]
    },
    {
      id: 'jakobs-law-conventions',
      title: "Jakob's Law & Platform Conventions",
      subdomain: 'Laws of UX',
      difficulty: 'Foundational',
      summary: 'Honor established UI mental models (top-left logo to home, Cmd+K search, Esc closes modals) so users transfer existing habits immediately.',
      standards: ['Laws of UX', 'NN/g'],
      tags: ['jakobs-law', 'conventions', 'mental-models', 'usability'],
      reference: 'https://lawsofux.com/jakobs-law/',
      lang: 'ts',
      code: `window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openCommandPalette();
  }
});`,
      pitfalls: [
        'Inverting standard checkbox/toggle semantics or hiding navigation behind unlabeled abstract glyphs',
        'Re-inventing scroll mechanics (scroll-jacking) that conflict with native OS trackpad physics'
      ],
      checklist: [
        'Logo navigates home, Escape dismisses overlays, and search uses Cmd/Ctrl+K or prominent top input',
        'Standard form controls behave identically to native OS/browser expectations'
      ]
    },
    {
      id: 'millers-law-chunking',
      title: "Miller's Law & Cognitive Chunking",
      subdomain: 'Laws of UX',
      difficulty: 'Foundational',
      summary: 'Break dense data, forms, phone numbers, and dashboards into small semantic chunks so working memory is never overloaded.',
      standards: ['Laws of UX', 'Cognitive Psychology'],
      tags: ['millers-law', 'chunking', 'forms', 'readability'],
      reference: 'https://lawsofux.com/millers-law/',
      lang: 'ts',
      code: `export function formatCardNumber(raw: string): string {
  return raw.replace(/\\D/g, '').slice(0, 16).replace(/(\\d{4})(?=\\d)/g, '$1 ');
}`,
      pitfalls: [
        'Treating 7+/-2 as a rigid rule for menu length instead of focusing on meaningful semantic grouping',
        'Displaying 16-digit card numbers, API keys, or long forms as unbroken walls of fields'
      ],
      checklist: [
        'Formatted identifiers (cards, OTPs, phone numbers) use visual spacing chunks',
        'Long forms are grouped into 3-5 clearly titled thematic sections'
      ]
    },
    {
      id: 'teslers-law-complexity',
      title: "Tesler's Law (Conservation of Complexity)",
      subdomain: 'Laws of UX',
      difficulty: 'Intermediate',
      summary: 'Absorb unavoidable domain complexity in the system (smart defaults, inference, automation) instead of pushing configuration onto users.',
      standards: ['Laws of UX'],
      tags: ['teslers-law', 'complexity', 'smart-defaults', 'automation'],
      reference: 'https://lawsofux.com/teslers-law/',
      lang: 'ts',
      code: `export function detectDefaultTimezone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
}`,
      pitfalls: [
        'Over-simplifying power-user tools by removing necessary controls instead of tucking them under Advanced settings',
        'Forcing users to manually enter timezone, locale, or billing country when the browser/system can prefill it'
      ],
      checklist: [
        'System automatically pre-fills inferable fields (timezone, currency, syntax format)',
        'Advanced configuration stays accessible without cluttering the default path'
      ]
    },
    {
      id: 'doherty-threshold-latency',
      title: 'Doherty Threshold (<400ms Perceived Responsiveness)',
      subdomain: 'Laws of UX',
      difficulty: 'Intermediate',
      summary: 'Keep interaction feedback under 400ms using optimistic updates, instant pressed states, and skeleton placeholders for slower I/O.',
      standards: ['Laws of UX', 'Core Web Vitals INP'],
      tags: ['doherty-threshold', 'latency', 'perceived-performance', 'feedback'],
      reference: 'https://lawsofux.com/doherty-threshold/',
      lang: 'tsx',
      code: `// Show immediate visual acknowledgement within <100ms; only render a spinner if latency exceeds 300ms
const [showSpinner, setShowSpinner] = useState(false);
useEffect(() => {
  if (!isLoading) return setShowSpinner(false);
  const id = setTimeout(() => setShowSpinner(true), 300);
  return () => clearTimeout(id);
}, [isLoading]);`,
      pitfalls: [
        'Flashing loading spinners on sub-100ms responses makes fast apps feel jittery and slow',
        'Blocking UI feedback until a 2-second server roundtrip finishes makes clicks feel broken'
      ],
      checklist: [
        'Interactive controls provide immediate visual acknowledgment (<100ms)',
        'Operations exceeding 400ms display deterministic progress or content-shaped skeletons'
      ]
    },
    {
      id: 'von-restorff-isolation-effect',
      title: 'Von Restorff Effect (Visual Isolation)',
      subdomain: 'Laws of UX',
      difficulty: 'Foundational',
      summary: 'Make the single most important action or tier visually distinct from surrounding peers so attention locks onto it effortlessly.',
      standards: ['Laws of UX'],
      tags: ['von-restorff', 'cta', 'emphasis', 'pricing'],
      reference: 'https://lawsofux.com/von-restorff-effect/',
      lang: 'css',
      code: `.plan-card { border: 1px solid var(--border-subtle); background: var(--surface); }
.plan-card[data-recommended="true"] {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px var(--accent), 0 16px 40px rgb(56 189 248 / 14%);
}`,
      pitfalls: [
        'Highlighting 3 different buttons on the same screen cancels out isolation completely',
        'Relying only on color difference without a text label ("Recommended") fails color-blind users'
      ],
      checklist: [
        'Each screen or dialog has at most one primary high-emphasis CTA',
        'Highlighted items combine visual accent with clear textual signifiers'
      ]
    },
    {
      id: 'zeigarnik-effect-progress',
      title: 'Zeigarnik Effect & Incomplete Task Momentum',
      subdomain: 'Laws of UX',
      difficulty: 'Intermediate',
      summary: 'Display clear completion progress bars and checklists on multi-step onboarding and setup flows to motivate completion.',
      standards: ['Laws of UX'],
      tags: ['zeigarnik', 'onboarding', 'progress', 'checklists'],
      reference: 'https://lawsofux.com/zeigarnik-effect/',
      lang: 'tsx',
      code: `export function SetupProgress({ completed, total }: { completed: number; total: number }) {
  const pct = Math.round((completed / Math.max(1, total)) * 100);
  return (
    <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <span>{completed} of {total} steps complete ({pct}%)</span>
      <div className="h-2 rounded-full bg-slate-800"><div className="h-full rounded-full bg-sky-400" style={{ width: \`\${pct}%\` }} /></div>
    </div>
  );
}`,
      pitfalls: [
        'Using manipulative dark-pattern guilt copy or un-dismissible nagging banners',
        'Starting a 12-step checklist at 0% with no quick win causes abandonment'
      ],
      checklist: [
        'Multi-step checklists pre-check already completed steps (e.g. Account Created)',
        'Users can cleanly dismiss or defer optional onboarding checklists'
      ]
    },
    {
      id: 'peak-end-rule',
      title: 'Peak-End Rule in User Journeys',
      subdomain: 'Laws of UX',
      difficulty: 'Intermediate',
      summary: 'Design memorable high-craft confirmation moments and empathetic error recovery at the emotional peak and end of key workflows.',
      standards: ['Laws of UX', 'NN/g'],
      tags: ['peak-end', 'delight', 'confirmation', 'journey'],
      reference: 'https://lawsofux.com/peak-end-rule/',
      lang: 'tsx',
      code: `<section aria-live="polite" className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6">
  <h2 className="text-lg font-bold text-white">Deployment Live</h2>
  <p className="text-sm text-slate-300 mt-1">Production build #418 passed all checks in 18s.</p>
  <a href={deployUrl} className="inline-flex mt-4 text-sky-400 font-medium">Open Live App →</a>
</section>`,
      pitfalls: [
        'Ending a checkout or deployment with a bare generic "Success" toast and a dead-end screen',
        'Leaving unhandled raw HTTP 500 stack traces as the final impression of a failed action'
      ],
      checklist: [
        'Completion screens summarize what happened and offer the logical next action',
        'Error states clearly explain recovery steps without blaming the user'
      ]
    },
    {
      id: 'aesthetic-usability-effect',
      title: 'Aesthetic-Usability Effect',
      subdomain: 'Laws of UX',
      difficulty: 'Foundational',
      summary: 'Invest in typographic rhythm, surface alignment, and calm color harmony because users perceive refined interfaces as more trustworthy and usable.',
      standards: ['Laws of UX', 'NN/g'],
      tags: ['aesthetics', 'trust', 'polish', 'craft'],
      reference: 'https://lawsofux.com/aesthetic-usability-effect/',
      lang: 'css',
      code: `:root {
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --border-hairline: color-mix(in oklch, currentColor 12%, transparent);
}`,
      pitfalls: [
        'Using aesthetics to mask broken usability, low contrast, or missing keyboard support',
        'Mixing incompatible corner radii (e.g., 24px pills next to sharp 2px inputs) undermines cohesion'
      ],
      checklist: [
        'Nested corner radii follow R_outer = R_inner + padding for optical harmony',
        'Visual polish never sacrifices text contrast, tap target size, or functional clarity'
      ]
    },
    {
      id: 'serial-position-effect',
      title: 'Serial Position Effect (Primacy & Recency)',
      subdomain: 'Laws of UX',
      difficulty: 'Foundational',
      summary: 'Place the most critical navigation destinations at the far start and far end of navigation bars where recall is strongest.',
      standards: ['Laws of UX'],
      tags: ['serial-position', 'navigation', 'primacy', 'recency'],
      reference: 'https://lawsofux.com/serial-position-effect/',
      lang: 'html',
      code: `<nav aria-label="Mobile bottom navigation" class="grid grid-cols-4">
  <a href="/home">Home</a>       <!-- Primacy slot -->
  <a href="/explore">Explore</a>
  <a href="/saved">Saved</a>
  <a href="/account">Profile</a> <!-- Recency slot -->
</nav>`,
      pitfalls: [
        'Burying the primary workspace action or account/settings trigger in the middle of a 7-item bar',
        'Reordering navigation items dynamically between screens destroys spatial memory'
      ],
      checklist: [
        'Primary entry item occupies the first slot and utility/profile occupies the last slot',
        'Navigation ordering stays strictly consistent across all views'
      ]
    },
    {
      id: 'postels-law-forgiving-inputs',
      title: "Postel's Law (Forgiving User Inputs)",
      subdomain: 'Laws of UX',
      difficulty: 'Intermediate',
      summary: 'Accept flexible human input formats (spaces, dashes, case, leading/trailing whitespace) and normalize cleanly before submission.',
      standards: ['Laws of UX', 'HTML Living Standard'],
      tags: ['postels-law', 'forms', 'normalization', 'resilience'],
      reference: 'https://lawsofux.com/postels-law/',
      lang: 'ts',
      code: `export function normalizePhoneInput(raw: string): string {
  const digits = raw.replace(/[^\\d+]/g, '');
  return digits.startsWith('+') ? digits : \`+1\${digits}\`;
}`,
      pitfalls: [
        'Rejecting phone numbers or postal codes solely because the user typed hyphens or spaces',
        'Throwing validation errors on trailing spaces pasted into an email or API key input'
      ],
      checklist: [
        'Inputs trim leading/trailing whitespace automatically on blur or submit',
        'Structured inputs accept common human separators and normalize deterministically'
      ]
    },
    {
      id: 'goal-gradient-effect',
      title: 'Goal-Gradient Effect in Multi-Step Flows',
      subdomain: 'Laws of UX',
      difficulty: 'Intermediate',
      summary: 'Communicate proximity to completion in wizards, uploads, and checkouts because user motivation accelerates as the goal nears.',
      standards: ['Laws of UX'],
      tags: ['goal-gradient', 'steppers', 'checkout', 'progress'],
      reference: 'https://lawsofux.com/goal-gradient-effect/',
      lang: 'tsx',
      code: `<ol aria-label="Checkout progress" className="flex items-center gap-3 text-xs">
  <li className="text-emerald-400">1. Cart ✓</li>
  <li aria-current="step" className="font-semibold text-white">2. Shipping</li>
  <li className="text-slate-500">3. Review &amp; Pay</li>
</ol>`,
      pitfalls: [
        'Hiding the total step count ("Step 2 of ?") creates anxiety and abandonment',
        'Adding surprise extra steps after a button labeled "Finish" breaks user trust'
      ],
      checklist: [
        'Multi-step flows show exact current step and total steps up front',
        'Final CTA clearly names the irreversible outcome (e.g., "Pay $29" instead of "Next")'
      ]
    },
    {
      id: 'occams-razor-ui-reduction',
      title: "Occam's Razor for Interface Architecture",
      subdomain: 'Laws of UX',
      difficulty: 'Foundational',
      summary: 'Favor the simplest interaction architecture that solves the user task cleanly without unnecessary modes, controls, or abstractions.',
      standards: ['Laws of UX'],
      tags: ['occams-razor', 'simplicity', 'ia', 'minimalism'],
      reference: 'https://lawsofux.com/occams-razor/',
      lang: 'tsx',
      code: `// Prefer a single live search input with optional filter chips over a 3-mode query builder modal
<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter records..." />`,
      pitfalls: [
        'Introducing separate "View Mode" and "Edit Mode" toggles when inline editing is simpler and safer',
        'Adding settings toggles for edge cases that affect <1% of users'
      ],
      checklist: [
        'Every visible control solves a validated recurring user need',
        'Zero redundant chrome or duplicate actions compete in the same toolbar'
      ]
    },
    {
      id: 'pareto-principle-80-20-ui',
      title: 'Pareto Principle (80/20 Interface Prioritization)',
      subdomain: 'Laws of UX',
      difficulty: 'Intermediate',
      summary: 'Surface the 20% of actions used 80% of the time directly in the primary workspace while moving rare operations into secondary menus.',
      standards: ['Laws of UX'],
      tags: ['pareto', 'prioritization', 'toolbars', 'progressive-disclosure'],
      reference: 'https://lawsofux.com/pareto-principle/',
      lang: 'tsx',
      code: `<div className="flex items-center gap-2">
  <button type="button" onClick={onSave}>Save</button>
  <button type="button" onClick={onShare}>Share</button>
  <OverflowMenu items={['Duplicate', 'Export CSV', 'Archive', 'Delete']} />
</div>`,
      pitfalls: [
        'Treating Export, Archive, Settings, and Primary Create buttons with identical visual weight in the header',
        'Hiding the single most frequent user action inside a kebab menu'
      ],
      checklist: [
        'Top 2-3 daily actions are accessible in 1 click directly from the main view',
        'Infrequent administrative actions live in a clearly labeled secondary menu'
      ]
    },
    {
      id: 'progressive-disclosure',
      title: 'Progressive Disclosure Architecture',
      subdomain: 'Information Architecture',
      difficulty: 'Foundational',
      summary: 'Reveal essential information first and defer advanced options or secondary details behind explicit disclosure controls.',
      standards: ['NN/g', 'WAI-ARIA APG'],
      tags: ['progressive-disclosure', 'cognitive-load', 'details', 'complexity'],
      reference: 'https://www.nngroup.com/articles/progressive-disclosure/',
      lang: 'html',
      code: `<details class="rounded-lg border border-slate-800 p-4">
  <summary class="cursor-pointer font-medium text-white">Advanced webhook headers</summary>
  <div class="mt-3 space-y-2 text-sm text-slate-300">
    <label>Custom Retry Header <input type="text" name="retryHeader" /></label>
  </div>
</details>`,
      pitfalls: [
        'Hiding required form fields inside collapsed accordions so users hit mysterious validation errors',
        'Nesting more than 2 levels of progressive disclosure causes users to lose orientation'
      ],
      checklist: [
        'All mandatory inputs are visible by default without expanding disclosures',
        'Disclosure triggers clearly state what hidden controls they reveal'
      ]
    },
    {
      id: 'affordances-and-signifiers',
      title: 'Affordances & Perceptible Signifiers',
      subdomain: 'Interaction Principles',
      difficulty: 'Foundational',
      summary: 'Communicate exactly how every element can be interacted with using unmistakable visual signifiers (hover, cursor, handles, underlines).',
      standards: ['Don Norman Design Principles', 'NN/g'],
      tags: ['affordance', 'signifiers', 'norman', 'usability'],
      reference: 'https://www.nngroup.com/articles/signifiers-not-affordances/',
      lang: 'css',
      code: `a.prose-link { text-decoration: underline; text-underline-offset: 0.2em; color: var(--link); }
.drag-handle { cursor: grab; color: var(--fg-muted); }
.drag-handle:active { cursor: grabbing; }
button:disabled { opacity: 0.45; cursor: not-allowed; }`,
      pitfalls: [
        'Removing link underlines in body copy so users cannot tell links from colored emphasis text',
        'Hiding drag-and-drop reorder capability without a visible grip handle signifier'
      ],
      checklist: [
        'Inline text links are underlined or unmistakably differentiated without relying on hover alone',
        'Draggable, resizable, and expandable controls expose clear visual handles'
      ]
    },
    {
      id: 'nielsen-visibility-of-system-status',
      title: 'Heuristic #1: Visibility of System Status',
      subdomain: 'Usability Heuristics',
      difficulty: 'Foundational',
      summary: 'Keep users informed of current state, pending background work, save status, and network sync through timely, non-intrusive feedback.',
      standards: ['Nielsen 10 Heuristics'],
      tags: ['heuristics', 'nielsen', 'system-status', 'feedback'],
      reference: 'https://www.nngroup.com/articles/visibility-system-status/',
      lang: 'tsx',
      code: `<output aria-live="polite" className="text-xs font-mono text-slate-400">
  {status === 'saving' ? 'Saving changes…' : status === 'saved' ? 'All changes saved' : 'Unsaved edits'}
</output>`,
      pitfalls: [
        'Submitting a form with no disabled loading state causes users to double-click and trigger duplicate charges',
        'Using vague spinners for multi-minute uploads instead of determinate byte/percentage progress'
      ],
      checklist: [
        'Every asynchronous mutation renders an explicit pending, success, or error state',
        'Status updates use aria-live="polite" so assistive tech hears state changes'
      ]
    },
    {
      id: 'nielsen-match-real-world',
      title: 'Heuristic #2: Match Between System and Real World',
      subdomain: 'Usability Heuristics',
      difficulty: 'Foundational',
      summary: 'Speak the user’s domain language using familiar concepts, natural sorting, and human-readable dates rather than raw database jargon.',
      standards: ['Nielsen 10 Heuristics'],
      tags: ['heuristics', 'copywriting', 'mental-models', 'clarity'],
      reference: 'https://www.nngroup.com/articles/match-system-real-world/',
      lang: 'ts',
      code: `export function formatRelativeDate(date: Date): string {
  const diffSec = Math.round((date.getTime() - Date.now()) / 1000);
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  if (Math.abs(diffSec) < 3600) return rtf.format(Math.round(diffSec / 60), 'minute');
  return rtf.format(Math.round(diffSec / 3600), 'hour');
}`,
      pitfalls: [
        'Exposing internal database column names like "E_AUTH_401_TOKEN_NIL" directly to end users',
        'Using developer-centric labels like "Boolean Flag" instead of plain language ("Enable notifications")'
      ],
      checklist: [
        'UI labels and error messages use plain domain vocabulary with zero internal error codes as primary text',
        'Timestamps pair human-friendly relative phrasing with exact absolute tooltips'
      ]
    },
    {
      id: 'nielsen-user-control-freedom',
      title: 'Heuristic #3: User Control and Freedom',
      subdomain: 'Usability Heuristics',
      difficulty: 'Foundational',
      summary: 'Provide clearly marked emergency exits—Cancel, Back, Undo, and Reset—so users explore confidently without fear of getting trapped.',
      standards: ['Nielsen 10 Heuristics'],
      tags: ['heuristics', 'undo', 'cancel', 'navigation'],
      reference: 'https://www.nngroup.com/articles/user-control-and-freedom/',
      lang: 'tsx',
      code: `function DeleteWithUndoToast({ onUndo }: { onUndo: () => void }) {
  return (
    <div role="status" className="flex items-center gap-3 rounded-lg bg-slate-900 px-4 py-2.5">
      <span>Item moved to trash</span>
      <button type="button" onClick={onUndo} className="font-semibold text-sky-400 underline">Undo</button>
    </div>
  );
}`,
      pitfalls: [
        'Opening multi-step modals or drawers without a clear Close/Cancel exit or Escape support',
        'Permanently deleting user work on a single click without Undo or confirmation'
      ],
      checklist: [
        'Reversible destructive actions prefer Undo toasts over annoying confirmation dialogs',
        'Irreversible destructive actions require explicit typed or named confirmation'
      ]
    },
    {
      id: 'nielsen-consistency-standards',
      title: 'Heuristic #4: Consistency and Standards',
      subdomain: 'Usability Heuristics',
      difficulty: 'Foundational',
      summary: 'Maintain internal consistency (terminology, button placement, icon meanings) and external web standards across every screen.',
      standards: ['Nielsen 10 Heuristics'],
      tags: ['heuristics', 'consistency', 'standards', 'terminology'],
      reference: 'https://www.nngroup.com/articles/consistency-and-standards/',
      lang: 'ts',
      code: `export const UI_COPY = {
  create: 'Create project',
  save: 'Save changes',
  cancel: 'Cancel',
  delete: 'Delete project',
} as const; // Single canonical verb glossary across the product`,
      pitfalls: [
        'Calling the same entity "Workspace" in the navbar, "Team" in settings, and "Org" in billing',
        'Placing "Cancel" on the left in one modal and on the right in another'
      ],
      checklist: [
        'Button order (Secondary left, Primary right) is uniform across all dialogs',
        'Shared nouns and action verbs follow one canonical product glossary'
      ]
    },
    {
      id: 'nielsen-error-prevention',
      title: 'Heuristic #5: Error Prevention Over Error Messages',
      subdomain: 'Usability Heuristics',
      difficulty: 'Intermediate',
      summary: 'Design constraints, input masks, sensible defaults, and pre-flight warnings that prevent mistakes before users can commit them.',
      standards: ['Nielsen 10 Heuristics'],
      tags: ['heuristics', 'error-prevention', 'constraints', 'poka-yoke'],
      reference: 'https://www.nngroup.com/articles/slips/',
      lang: 'html',
      code: `<!-- Constrain return date so users cannot pick a date earlier than departure -->
<input type="date" name="depart" min="2026-01-01" />
<input type="date" name="return" min="2026-01-05" />`,
      pitfalls: [
        'Letting users select unavailable past dates in a booking calendar only to reject them on Submit',
        'Using identical button colors for "Delete Workspace" and "Save Settings"'
      ],
      checklist: [
        'Input constraints (`min`, `max`, `inputmode`, disabled invalid ranges) block impossible selections',
        'Destructive actions are visually isolated and clearly styled as danger'
      ]
    },
    {
      id: 'nielsen-recognition-over-recall',
      title: 'Heuristic #6: Recognition Rather Than Recall',
      subdomain: 'Usability Heuristics',
      difficulty: 'Foundational',
      summary: 'Keep relevant options, recent items, syntax hints, and field labels visible so users recognize choices instead of memorizing commands.',
      standards: ['Nielsen 10 Heuristics'],
      tags: ['heuristics', 'recognition', 'labels', 'recent-items'],
      reference: 'https://www.nngroup.com/articles/recognition-and-recall/',
      lang: 'html',
      code: `<label for="slug" class="block text-sm font-medium">Project slug</label>
<input id="slug" aria-describedby="slug-hint" placeholder="e.g. billing-api" />
<p id="slug-hint" class="text-xs text-slate-400">Lowercase letters, numbers, and hyphens only.</p>`,
      pitfalls: [
        'Using placeholder text as the only field label causes users to forget what a field means once they start typing',
        'Requiring users to memorize keyboard shortcuts without displaying hint badges or a ? help sheet'
      ],
      checklist: [
        'Every form input retains a persistent visible label above or beside the field',
        'Search palettes surface recent queries and suggested categories before typing'
      ]
    },
    {
      id: 'nielsen-flexibility-accelerators',
      title: 'Heuristic #7: Flexibility & Efficiency of Use',
      subdomain: 'Usability Heuristics',
      difficulty: 'Intermediate',
      summary: 'Pair clean discoverable mouse flows for novices with keyboard shortcuts, bulk actions, and command palettes for expert speed.',
      standards: ['Nielsen 10 Heuristics'],
      tags: ['heuristics', 'accelerators', 'shortcuts', 'power-users'],
      reference: 'https://www.nngroup.com/articles/flexibility-efficiency-heuristic/',
      lang: 'ts',
      code: `export const SHORTCUTS = [
  { keys: '⌘K', action: 'Open command search' },
  { keys: 'C', action: 'Create new issue' },
  { keys: '?', action: 'Toggle shortcuts reference' },
] as const;`,
      pitfalls: [
        'Binding single-key shortcuts globally without ignoring focused `<input>`, `<textarea>`, and `contentEditable` elements',
        'Overriding browser-critical shortcuts like Cmd+L, Cmd+T, or Cmd+R'
      ],
      checklist: [
        'Single-letter shortcuts automatically suspend when text inputs have focus',
        'All accelerators remain optional and mirror visible UI controls'
      ]
    },
    {
      id: 'nielsen-aesthetic-minimalist-design',
      title: 'Heuristic #8: Aesthetic and Minimalist Design',
      subdomain: 'Usability Heuristics',
      difficulty: 'Foundational',
      summary: 'Maximize signal-to-noise ratio by eliminating irrelevant chrome, redundant labels, and decorative widgets that dilute key tasks.',
      standards: ['Nielsen 10 Heuristics'],
      tags: ['heuristics', 'signal-to-noise', 'minimalism', 'clarity'],
      reference: 'https://www.nngroup.com/articles/aesthetic-minimalist-design/',
      lang: 'css',
      code: `.data-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  padding-block: 0.75rem;
  border-bottom: 1px solid var(--border-subtle);
}`,
      pitfalls: [
        'Confusing minimalism with hiding essential labels, icons, or navigation controls',
        'Cramming 6 status badges onto every list row so nothing stands out'
      ],
      checklist: [
        'Each card displays at most 3-4 high-signal data points',
        'Whitespace is used actively to separate hierarchy instead of decorative boxes'
      ]
    },
    {
      id: 'nielsen-error-recovery',
      title: 'Heuristic #9: Diagnose and Recover from Errors',
      subdomain: 'Usability Heuristics',
      difficulty: 'Foundational',
      summary: 'Write plain-language error messages that state what failed, why it happened, and provide an immediate one-click recovery path.',
      standards: ['Nielsen 10 Heuristics', 'WCAG 2.2 SC 3.3.1'],
      tags: ['heuristics', 'errors', 'recovery', 'microcopy'],
      reference: 'https://www.nngroup.com/articles/error-message-guidelines/',
      lang: 'tsx',
      code: `<div role="alert" className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-4 text-sm">
  <p className="font-semibold text-rose-200">Could not upload invoice.pdf (14.2 MB)</p>
  <p className="text-rose-200/80 mt-1">Files must be under 10 MB. Compress the PDF or upload a link instead.</p>
</div>`,
      pitfalls: [
        'Displaying vague "Something went wrong" alerts with no actionable retry or explanation',
        'Clearing the entire form after a single field fails server validation'
      ],
      checklist: [
        'Error messages preserve all valid user input and pinpoint the exact invalid field',
        'Transient network errors expose an immediate Retry button'
      ]
    },
    {
      id: 'nielsen-contextual-help',
      title: 'Heuristic #10: Contextual Help & Documentation',
      subdomain: 'Usability Heuristics',
      difficulty: 'Intermediate',
      summary: 'Deliver concise, searchable, task-focused help right at the point of need via inline hints, popovers, and example snippets.',
      standards: ['Nielsen 10 Heuristics'],
      tags: ['heuristics', 'help', 'documentation', 'inline-hints'],
      reference: 'https://www.nngroup.com/articles/help-and-documentation/',
      lang: 'html',
      code: `<label for="cron">Schedule (Cron)</label>
<input id="cron" aria-describedby="cron-help" value="0 9 * * 1" />
<small id="cron-help">Runs every Monday at 09:00 UTC. <a href="/docs/cron">View examples</a></small>`,
      pitfalls: [
        'Stuffing multi-paragraph instructions inside hover-only tooltips that vanish on touch devices',
        'Sending users away from an active form to an unindexed 50-page manual'
      ],
      checklist: [
        'Complex syntax fields show live human-readable previews right beneath the input',
        'Help links open concise task-oriented examples rather than marketing homepages'
      ]
    },
    {
      id: 'oklch-perceptual-color',
      title: 'OKLCH Perceptual Color Architecture',
      subdomain: 'Color Theory',
      difficulty: 'Intermediate',
      summary: 'Author UI color ramps in OKLCH so lightness (L) and chroma (C) remain perceptually uniform across hues for predictable contrast.',
      standards: ['CSS Color Module Level 4'],
      tags: ['oklch', 'color-space', 'contrast', 'palettes'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch',
      lang: 'css',
      code: `:root {
  --brand-500: oklch(0.62 0.19 250);
  --brand-600: oklch(0.54 0.19 250);
  --success-500: oklch(0.62 0.17 152); /* Same perceived lightness as --brand-500 */
  --danger-500: oklch(0.62 0.21 25);
}`,
      pitfalls: [
        'Using HSL lightness (e.g. yellow hsl(60 100% 50%) vs blue hsl(240 100% 50%)) produces wildly inconsistent WCAG contrast',
        'Pushing OKLCH chroma beyond sRGB gamut clips unpredictably on standard monitors without testing'
      ],
      checklist: [
        'Semantic hues at the same scale step share consistent OKLCH lightness values',
        'Wide-gamut colors are checked for graceful sRGB fallback contrast'
      ]
    },
    {
      id: 'color-60-30-10-balance',
      title: '60-30-10 Color Proportion Rule',
      subdomain: 'Color Theory',
      difficulty: 'Foundational',
      summary: 'Allocate ~60% to calm neutral canvas, ~30% to elevated surfaces/secondary ink, and ~10% to focused brand/semantic accents.',
      standards: ['Visual Design Systems'],
      tags: ['color-balance', '60-30-10', 'neutrals', 'accents'],
      reference: 'https://m3.material.io/styles/color/roles',
      lang: 'css',
      code: `:root {
  --bg-canvas: #090d16;     /* 60% dominant background */
  --bg-surface: #0f172a;    /* 30% elevated containers & sidebars */
  --accent-primary: #38bdf8;/* 10% focused primary actions & active indicators */
}`,
      pitfalls: [
        'Applying saturated brand colors to large backgrounds causes visual fatigue and destroys CTA emphasis',
        'Using 4+ competing saturated accent hues across cards turns dashboards into unreadable confetti'
      ],
      checklist: [
        'Over 85% of viewport area uses neutral surfaces and balanced ink tones',
        'Primary accent color is reserved for active states, links, and primary actions'
      ]
    },
    {
      id: 'dark-mode-elevation-surfaces',
      title: 'Dark Mode Elevation & Desaturated Accents',
      subdomain: 'Color Theory',
      difficulty: 'Intermediate',
      summary: 'Express depth in dark themes by stepping surface lightness upward (rather than heavy black shadows) and slightly desaturating bright accents.',
      standards: ['Material Design 3', 'Apple HIG'],
      tags: ['dark-mode', 'elevation', 'surfaces', 'halation'],
      reference: 'https://m3.material.io/styles/elevation/overview',
      lang: 'css',
      code: `:root[data-theme="dark"] {
  --surface-0: #090d16; /* Base canvas (not pure #000 to reduce halation) */
  --surface-1: #0f172a; /* Cards */
  --surface-2: #162036; /* Popovers & dropdowns */
  --ink-primary: #f1f5f9; /* Slightly softened white to reduce eye strain */
  --ink-muted: #94a3b8;
}`,
      pitfalls: [
        'Using pure #FFFFFF text on pure #000000 causes astigmatic halation and eye fatigue',
        'Keeping pure saturated neon colors on dark backgrounds makes text vibrate visually'
      ],
      checklist: [
        'Higher z-index layers (modals, menus) use noticeably lighter surface tones plus subtle hairline borders',
        'Body and muted text both pass WCAG 4.5:1 against their specific surface step'
      ]
    },
    {
      id: 'semantic-color-roles',
      title: 'Semantic Color Role Taxonomy',
      subdomain: 'Color Theory',
      difficulty: 'Foundational',
      summary: 'Map UI elements to intent-based semantic tokens (surface, ink, border, accent, success, danger) instead of raw palette hex codes.',
      standards: ['W3C Design Tokens', 'Material Design 3'],
      tags: ['semantic-tokens', 'theming', 'color-roles', 'maintainability'],
      reference: 'https://m3.material.io/styles/color/roles',
      lang: 'css',
      code: `:root {
  --color-bg-default: #ffffff;
  --color-fg-default: #0f172a;
  --color-border-subtle: #e2e8f0;
  --color-status-danger: #dc2626;
}
[data-theme="dark"] {
  --color-bg-default: #090d16;
  --color-fg-default: #f8fafc;
  --color-border-subtle: #1e293b;
  --color-status-danger: #f87171;
}`,
      pitfalls: [
        'Hardcoding `text-gray-600` or `#334155` directly inside components breaks dark mode and high-contrast themes',
        'Naming tokens `--blue-bg` instead of `--surface-interactive` couples styling to a single brand hue'
      ],
      checklist: [
        'Components reference only semantic roles (fg, bg, border, status)',
        'Switching themes requires zero component-level CSS overrides'
      ]
    },
    {
      id: 'colorblind-safe-encoding',
      title: 'Color-Blind Safe Data & Status Encoding',
      subdomain: 'Color Theory',
      difficulty: 'Intermediate',
      summary: 'Never communicate status, errors, or chart series by hue alone; always pair color with icons, labels, or line/pattern styles.',
      standards: ['WCAG 2.2 SC 1.4.1', 'Okabe-Ito Palette'],
      tags: ['colorblind', 'deuteranopia', 'charts', 'non-color-cues'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
      lang: 'tsx',
      code: `// Okabe-Ito color-blind safe categorical series + explicit icon/shape indicator
export const OKABE_ITO = ['#0072B2', '#E69F00', '#009E73', '#CC79A7', '#56B4E9', '#D55E00'] as const;`,
      pitfalls: [
        'Using only red vs green dots for status badges leaves ~8% of male users unable to distinguish states',
        'Highlighting invalid form inputs with only a red border and no error icon or text'
      ],
      checklist: [
        'Every status indicator combines distinct icon/shape + text label + color',
        'Charts remain readable when simulated in grayscale and deuteranopia/protanopia modes'
      ]
    },
    {
      id: 'apca-perceptual-contrast',
      title: 'APCA Perceptual Contrast & Font Weight Pairing',
      subdomain: 'Color Theory',
      difficulty: 'Advanced',
      summary: 'Understand polarity-aware contrast (APCA Lc) where dark-mode text, thin weights, and small sizes require stronger luminance separation.',
      standards: ['WCAG 2.2', 'APCA / WCAG 3 Draft'],
      tags: ['apca', 'contrast', 'luminance', 'legibility'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast',
      lang: 'css',
      code: `/* Compensate for perceived thinning of light-on-dark typography */
[data-theme="dark"] body {
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
  color: #e2e8f0; /* High perceptual lightness contrast against #090d16 */
}`,
      pitfalls: [
        'Using 300 (Light) font weight at 12-13px on dark backgrounds severely degrades legibility even if WCAG 2 ratio passes',
        'Relying on low-contrast slate-500 text for primary descriptions or timestamps'
      ],
      checklist: [
        'Body copy meets WCAG 2.2 AA (>= 4.5:1) and uses >= 400 weight at >= 14px',
        'Dark mode avoids thin (<400) font weights for small UI copy'
      ]
    },
    {
      id: 'modular-type-scale',
      title: 'Modular Type Scale Systems',
      subdomain: 'Typography',
      difficulty: 'Foundational',
      summary: 'Generate harmonious heading and body sizes from a deliberate mathematical ratio (Minor Third 1.2 or Major Third 1.25) tailored to UI density.',
      standards: ['Typography', 'CSS Custom Properties'],
      tags: ['type-scale', 'modular-scale', 'typography', 'rhythm'],
      reference: 'https://web.dev/learn/design/typography',
      lang: 'css',
      code: `:root {
  --step--1: 0.833rem; /* 13.3px */
  --step-0: 1rem;      /* 16px base */
  --step-1: 1.2rem;    /* 19.2px (1.2 Minor Third for compact SaaS UI) */
  --step-2: 1.44rem;   /* 23px */
  --step-3: 1.728rem;  /* 27.6px */
  --step-4: 2.074rem;  /* 33.2px */
}`,
      pitfalls: [
        'Using a wide editorial scale (1.5 Perfect Fifth) inside dense SaaS dashboards creates oversized awkward headings',
        'Inventing arbitrary one-off sizes (15px, 17px, 19px, 21px) destroys visual consistency'
      ],
      checklist: [
        'UI uses tighter ratios (1.125-1.25) while marketing pages use wider ratios (1.25-1.414)',
        'Every text element maps strictly to a named scale token'
      ]
    },
    {
      id: 'optimal-measure-line-length',
      title: 'Optimal Reading Measure (45–75ch)',
      subdomain: 'Typography',
      difficulty: 'Foundational',
      summary: 'Constrain long-form prose containers to 60–75 characters per line using `ch` units so eyes track effortlessly from line to line.',
      standards: ['WCAG 2.2 SC 1.4.8', 'Typography'],
      tags: ['measure', 'line-length', 'readability', 'prose'],
      reference: 'https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html',
      lang: 'css',
      code: `.prose-body {
  max-width: 65ch;
  font-size: 1rem;
  line-height: 1.65;
}`,
      pitfalls: [
        'Stretching documentation paragraphs across a full 1440px monitor forces exhausting head movement and line-skipping',
        'Narrow columns under 35ch create ragged line breaks and awkward word wrapping'
      ],
      checklist: [
        'Body paragraphs cap width between 55ch and 75ch',
        'Wide tables and code blocks can break out wider than prose columns when needed'
      ]
    },
    {
      id: 'vertical-rhythm-line-height',
      title: 'Line-Height & Vertical Rhythm Pairing',
      subdomain: 'Typography',
      difficulty: 'Foundational',
      summary: 'Use tight unitless line-heights (1.05–1.25) for large display headings and generous line-heights (1.5–1.7) for multi-line body copy.',
      standards: ['WCAG 2.2 SC 1.4.12', 'CSS Typography'],
      tags: ['line-height', 'leading', 'vertical-rhythm', 'typography'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/line-height',
      lang: 'css',
      code: `h1, h2 { line-height: 1.15; letter-spacing: -0.02em; }
p, li { line-height: 1.6; }
p + p { margin-top: 1em; }`,
      pitfalls: [
        'Setting pixel line-heights (e.g. `line-height: 20px`) causes text to collide vertically when users zoom font size',
        'Using `line-height: 1.6` on a 56px hero title leaves huge awkward vertical gaps between wrapped lines'
      ],
      checklist: [
        'All `line-height` declarations use unitless numbers rather than fixed pixels',
        'Body paragraphs satisfy WCAG 1.4.12 (>= 1.5 line-height, >= 2x paragraph spacing)'
      ]
    },
    {
      id: 'tabular-numerals-data-ui',
      title: 'Tabular Numerals (`tabular-nums`) for Data UI',
      subdomain: 'Typography',
      difficulty: 'Foundational',
      summary: 'Apply `font-variant-numeric: tabular-nums` to tables, counters, prices, timers, and KPIs so digits align vertically without jitter.',
      standards: ['OpenType Features', 'CSS Fonts Module'],
      tags: ['tabular-nums', 'tables', 'kpis', 'numbers'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric',
      lang: 'css',
      code: `.kpi-value, td.numeric, .countdown-timer {
  font-variant-numeric: tabular-nums;
  text-align: right;
}`,
      pitfalls: [
        'Using proportional digits in live countdown timers or financial tables causes horizontal jitter and misaligned decimal points',
        'Forgetting to right-align numeric columns makes magnitude comparison slow'
      ],
      checklist: [
        'All financial amounts, latency numbers, and counters enable `tabular-nums`',
        'Numeric table columns are right-aligned along with their column headers'
      ]
    },
    {
      id: 'font-pairing-discipline',
      title: 'Functional Font Pairing (Display, UI, Mono)',
      subdomain: 'Typography',
      difficulty: 'Foundational',
      summary: 'Limit interfaces to 2–3 purposeful font roles—a readable sans/serif UI face, optional display voice, and a crisp monospace face for code/metrics.',
      standards: ['Typography', 'Web Performance'],
      tags: ['font-pairing', 'monospace', 'editorial', 'performance'],
      reference: 'https://web.dev/articles/font-best-practices',
      lang: 'css',
      code: `:root {
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
}
body { font-family: var(--font-sans); }
code, pre, kbd { font-family: var(--font-mono); }`,
      pitfalls: [
        'Loading 5 different web font families bloats LCP and creates visual incoherence',
        'Pairing two nearly identical sans-serif fonts looks accidental rather than intentional'
      ],
      checklist: [
        'No more than 2-3 font families are loaded per application',
        'Every web font specifies a tuned system fallback stack'
      ]
    },
    {
      id: 'optical-sizing-letter-spacing',
      title: 'Optical Sizing & Dynamic Tracking (`letter-spacing`)',
      subdomain: 'Typography',
      difficulty: 'Intermediate',
      summary: 'Tighten tracking slightly on large display headlines, keep body tracking neutral, and open tracking on small uppercase micro-labels.',
      standards: ['CSS Fonts Level 4', 'Typography'],
      tags: ['tracking', 'letter-spacing', 'optical-sizing', 'uppercase'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/font-optical-sizing',
      lang: 'css',
      code: `:root { font-optical-sizing: auto; }
.display-xl { letter-spacing: -0.03em; }
.eyebrow-label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em; }`,
      pitfalls: [
        'Setting uppercase labels at 11px with 0 letter-spacing makes letters visually blur together',
        'Applying negative letter-spacing to small body copy destroys legibility'
      ],
      checklist: [
        'Small all-caps labels include +0.06em to +0.1em letter-spacing',
        'Display sizes >= 32px use subtle negative tracking (-0.02em to -0.03em)'
      ]
    },
    {
      id: 'eight-point-spatial-grid',
      title: '8pt Spatial Grid System (with 4pt Half-Steps)',
      subdomain: 'Layout & Grids',
      difficulty: 'Foundational',
      summary: 'Derive all padding, gaps, margins, and component heights from an 8px rhythm (4, 8, 12, 16, 24, 32, 48, 64) for effortless visual harmony.',
      standards: ['Material Design 3', 'Design Systems'],
      tags: ['8pt-grid', 'spacing-scale', 'layout', 'rhythm'],
      reference: 'https://m3.material.io/foundations/layout/understanding-layout/spacing',
      lang: 'css',
      code: `:root {
  --space-1: 0.25rem; /* 4px */
  --space-2: 0.5rem;  /* 8px */
  --space-3: 0.75rem; /* 12px */
  --space-4: 1rem;    /* 16px */
  --space-6: 1.5rem;  /* 24px */
  --space-8: 2rem;    /* 32px */
  --space-12: 3rem;   /* 48px */
}`,
      pitfalls: [
        'Using arbitrary pixel spacing like 13px, 19px, and 27px across sibling cards creates subtle misalignment',
        'Forcing icons or line-heights onto rigid 8px boxes when 4px half-steps are needed for optical centering'
      ],
      checklist: [
        'Spacing scale uses consistent multiples of 4px/8px expressed in `rem` units',
        'Section gaps are visibly larger than card gaps, which are larger than internal element gaps'
      ]
    },
    {
      id: 'twelve-column-swiss-grid',
      title: '12-Column Swiss Responsive Grid',
      subdomain: 'Layout & Grids',
      difficulty: 'Foundational',
      summary: 'Structure editorial and dashboard layouts on a 12-column grid (divisible by 2, 3, 4, and 6) with consistent gutters and max container width.',
      standards: ['Swiss International Typographic Style', 'CSS Grid'],
      tags: ['12-column-grid', 'swiss-grid', 'layout', 'css-grid'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout',
      lang: 'css',
      code: `.page-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(1rem, 2vw, 1.5rem);
  max-width: 80rem;
  margin-inline: auto;
  padding-inline: clamp(1rem, 3vw, 2rem);
}`,
      pitfalls: [
        'Using `1fr` instead of `minmax(0, 1fr)` allows long unbreakable strings or `<pre>` blocks to blow out column widths',
        'Changing container padding inconsistently between header and page body breaks vertical alignment'
      ],
      checklist: [
        'Navbar, main content, and footer share the exact same max-width and horizontal gutter rail',
        'Grid tracks use `minmax(0, 1fr)` to prevent horizontal overflow'
      ]
    },
    {
      id: 'optical-alignment-vs-math',
      title: 'Optical Alignment vs Mathematical Centering',
      subdomain: 'Visual Craft',
      difficulty: 'Intermediate',
      summary: 'Nudge asymmetrical shapes (play triangles, circular badges, overhanging typography) by 1–2px so they appear centered to the human eye.',
      standards: ['Visual Design Craft'],
      tags: ['optical-alignment', 'icons', 'centering', 'craft'],
      reference: 'https://www.smashingmagazine.com/2020/02/optical-effects-user-interfaces/',
      lang: 'css',
      code: `.play-button svg {
  /* Triangle centroid sits right of geometric center; nudge right 1.5px */
  transform: translateX(1.5px);
}
.nested-card {
  --outer-radius: 16px;
  --pad: 8px;
  border-radius: var(--outer-radius);
  padding: var(--pad);
}
.nested-card > .inner { border-radius: calc(var(--outer-radius) - var(--pad)); }`,
      pitfalls: [
        'Putting identical border-radius on a padded inner panel and its outer wrapper creates pinched uneven corners',
        'Mathematically centering a play icon inside a circle makes it look shifted left'
      ],
      checklist: [
        'Concentric rounded containers satisfy `innerRadius = outerRadius - padding`',
        'Asymmetrical directional icons are optically balanced inside circular buttons'
      ]
    },
    {
      id: 'whitespace-active-breathing-room',
      title: 'Active Whitespace & Information Breathing Room',
      subdomain: 'Visual Hierarchy',
      difficulty: 'Foundational',
      summary: 'Use generous macro whitespace between page sections and balanced micro whitespace inside components to elevate comprehension and calm.',
      standards: ['Visual Design Principles'],
      tags: ['whitespace', 'negative-space', 'density', 'comprehension'],
      reference: 'https://www.nngroup.com/articles/whitespace-web-design/',
      lang: 'css',
      code: `.section-flow > * + * { margin-top: clamp(3rem, 6vw, 5rem); }
.card-body { padding: 1.5rem; display: grid; gap: 0.75rem; }`,
      pitfalls: [
        'Filling every square pixel with banners, tickers, and sidebars triggers banner blindness and cognitive fatigue',
        'Adding excessive empty padding inside high-frequency enterprise data tables wastes screen utility'
      ],
      checklist: [
        'Whitespace density matches the product context (airy for marketing, structured/scannable for tools)',
        'Major thematic sections are separated by generous vertical rhythm'
      ]
    },
    {
      id: 'scannability-f-z-patterns',
      title: 'F-Pattern & Layer-Cake Scannability',
      subdomain: 'Visual Hierarchy',
      difficulty: 'Foundational',
      summary: 'Front-load meaningful keywords in headings, bullet leads, and table columns because web users scan in F-shaped and layer-cake patterns.',
      standards: ['NN/g Eye-Tracking Research'],
      tags: ['scannability', 'f-pattern', 'layer-cake', 'headings'],
      reference: 'https://www.nngroup.com/articles/layer-cake-pattern-scanning/',
      lang: 'html',
      code: `<section>
  <h2>Webhook Signature Verification</h2>
  <ul>
    <li><strong>Raw body required:</strong> Pass the unparsed request buffer before JSON middleware.</li>
    <li><strong>Rotate secrets safely:</strong> Support dual active keys during rollout windows.</li>
  </ul>
</section>`,
      pitfalls: [
        'Starting every bullet point with identical filler words ("How to...", "You can...") hides differentiating keywords',
        'Writing 8-line uninterrupted paragraphs with no subheadings or bold lead-ins'
      ],
      checklist: [
        'Headings and list items lead with the most informative 2-3 keywords',
        'Paragraphs stay concise (2-4 lines) with clear descriptive subheadings'
      ]
    },
    {
      id: 'information-scent-navigation',
      title: 'Information Scent in Links & Navigation',
      subdomain: 'Information Architecture',
      difficulty: 'Foundational',
      summary: 'Give links, tabs, and buttons explicit, predictive labels that tell users exactly what destination or outcome awaits before clicking.',
      standards: ['NN/g', 'WCAG 2.2 SC 2.4.4'],
      tags: ['information-scent', 'links', 'navigation', 'ia'],
      reference: 'https://www.nngroup.com/articles/information-scent/',
      lang: 'html',
      code: `<!-- High information scent -->
<a href="/docs/webhooks">Read webhook verification guide</a>
<!-- Avoid vague links like "Click here" or "Learn more" without context -->`,
      pitfalls: [
        'Repeating generic "Learn more" links across 6 cards forces screen-reader and sighted users to guess destinations',
        'Using clever brand-invented jargon for primary navigation labels instead of familiar terms'
      ],
      checklist: [
        'Every link label makes sense even when read out of context in a screen reader link list',
        'Tab and navigation labels accurately preview the view they open'
      ]
    },
    {
      id: 'cognitive-load-management',
      title: 'Intrinsic vs Extraneous Cognitive Load Reduction',
      subdomain: 'Cognitive Psychology',
      difficulty: 'Intermediate',
      summary: 'Eliminate extraneous UI noise (competing styles, redundant explanations, unpredictable layouts) so mental energy goes strictly to the user’s task.',
      standards: ['Cognitive Load Theory', 'NN/g'],
      tags: ['cognitive-load', 'usability', 'focus', 'clarity'],
      reference: 'https://www.nngroup.com/articles/minimize-cognitive-load/',
      lang: 'tsx',
      code: `// Show contextual inline preview instead of forcing users to calculate mentally
<p className="text-xs text-slate-400">
  Total billed annually: <strong className="text-white">$240/yr</strong> (saves $48 vs monthly)
</p>`,
      pitfalls: [
        'Asking users to do mental math (e.g., unit conversion or annual savings) that the UI can compute instantly',
        'Displaying 5 simultaneous floating banners, chat launchers, and cookie modals on first load'
      ],
      checklist: [
        'The interface performs all routine calculations, formatting, and lookups automatically',
        'Only one focal overlay or announcement demands attention at a time'
      ]
    },
    {
      id: 'mental-models-conceptual-mapping',
      title: 'Mental Models & Natural Control Mapping',
      subdomain: 'Interaction Principles',
      difficulty: 'Intermediate',
      summary: 'Align control layout and direction with physical and spatial intuition (e.g., slider right increases, left arrow goes back, card actions sit on the card).',
      standards: ['Don Norman Design Principles', 'NN/g'],
      tags: ['mental-models', 'natural-mapping', 'controls', 'intuition'],
      reference: 'https://www.nngroup.com/articles/mental-models/',
      lang: 'html',
      code: `<div class="flex items-center justify-between">
  <button type="button" aria-label="Previous step">← Back</button>
  <button type="button">Continue →</button>
</div>`,
      pitfalls: [
        'Placing a "Next" button on the left side or putting a filter sidebar far away from the list it filters',
        'Using a toggle switch that looks "on" when the feature is actually disabled'
      ],
      checklist: [
        'Directional controls match spatial reading direction (Back left, Forward right in LTR)',
        'Controls sit directly adjacent to the specific object or panel they mutate'
      ]
    },
    {
      id: 'shneiderman-eight-golden-rules',
      title: "Shneiderman's Eight Golden Rules of UI",
      subdomain: 'Usability Heuristics',
      difficulty: 'Intermediate',
      summary: 'Apply Shneiderman’s classic interaction principles: consistency, universal usability, informative feedback, closure dialogs, error prevention, easy reversal, internal locus of control, and reduced memory load.',
      standards: ['HCI / Shneiderman'],
      tags: ['shneiderman', 'hci', 'heuristics', 'interaction-design'],
      reference: 'https://www.cs.umd.edu/users/ben/goldenrules.html',
      lang: 'ts',
      code: `export interface UndoableCommand<T> {
  label: string;
  apply: (state: T) => T;
  revert: (state: T) => T;
} // Supports easy reversal of actions (Rule 6) and user locus of control (Rule 7)`,
      pitfalls: [
        'Triggering unexpected automatic page reloads or modal popups that strip away the user’s sense of control',
        'Failing to give explicit closure after multi-step workflows complete'
      ],
      checklist: [
        'Users initiate state transitions rather than being surprised by unrequested auto-navigations',
        'Destructive or bulk edits support reversal via Undo or history stack'
      ]
    },
    {
      id: 'elevation-z-index-scale',
      title: 'Structured Elevation & Z-Index Layer Scale',
      subdomain: 'Visual Craft',
      difficulty: 'Foundational',
      summary: 'Define a small, semantic z-index scale (base, sticky, dropdown, modal, toast) paired with proportional shadow and border elevation.',
      standards: ['Design Systems', 'CSS'],
      tags: ['z-index', 'elevation', 'layers', 'shadows'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Understanding_z-index',
      lang: 'css',
      code: `:root {
  --z-base: 0;
  --z-sticky: 20;
  --z-dropdown: 30;
  --z-drawer: 40;
  --z-modal: 50;
  --z-toast: 60;
}`,
      pitfalls: [
        'Escalating arbitrary `z-index: 999999` values causes dropdowns to appear over modals or behind sticky headers',
        'Creating accidental stacking contexts via `transform` or `opacity` traps tooltips under sibling cards'
      ],
      checklist: [
        'All layered overlays pull from a single central z-index token scale (or native Top Layer)',
        'Dropdowns and tooltips never clip under sticky headers or sibling containers'
      ]
    },
    {
      id: 'iconography-grid-stroke-consistency',
      title: 'Iconography Optical Grid & Stroke Consistency',
      subdomain: 'Visual Craft',
      difficulty: 'Foundational',
      summary: 'Standardize icons on one keyline grid (e.g., 24x24 viewBox), uniform stroke width (1.5px or 2px), and consistent cap/join geometry.',
      standards: ['Lucide / Material Icons', 'SVG'],
      tags: ['icons', 'svg', 'stroke-width', 'consistency'],
      reference: 'https://m3.material.io/styles/icons/designing-icons',
      lang: 'html',
      code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
</svg>`,
      pitfalls: [
        'Mixing thin 1px outline icons from one pack with heavy filled solid icons from another in the same toolbar',
        'Scaling stroke-based SVGs non-uniformly without `vector-effect: non-scaling-stroke` makes lines look blurry'
      ],
      checklist: [
        'All interface icons come from one cohesive family with uniform stroke weight',
        'Icons paired with text labels sit vertically centered via flexbox and have `aria-hidden="true"`'
      ]
    },
    {
      id: 'baseline-grid-alignment',
      title: 'Baseline Alignment for Mixed Typography & Controls',
      subdomain: 'Typography',
      difficulty: 'Intermediate',
      summary: 'Align mixed-size text (e.g., KPI numbers with units, form labels with inline hints) on their typographic baseline rather than bounding-box center.',
      standards: ['CSS Flexbox', 'Typography'],
      tags: ['baseline', 'alignment', 'typography', 'kpis'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/align-items',
      lang: 'css',
      code: `.price-lockup {
  display: inline-flex;
  align-items: baseline;
  gap: 0.25rem;
}
.price-amount { font-size: 2.25rem; font-weight: 800; line-height: 1; }
.price-period { font-size: 0.875rem; color: var(--fg-muted); }`,
      pitfalls: [
        'Using `align-items: center` on "$49 / month" makes "/ month" float awkwardly in the middle of the digits',
        'Misaligned inline icon + text rows create subtle jaggedness across navigation menus'
      ],
      checklist: [
        'Value + unit lockups ("141 skills", "$29/mo") use `align-items: baseline`',
        'Icon + label lockups use `align-items: center` with explicit icon sizing'
      ]
    },
    {
      id: 'surface-contrast-border-hairlines',
      title: 'Subtle Hairline Borders & Surface Separation',
      subdomain: 'Visual Craft',
      difficulty: 'Foundational',
      summary: 'Use translucent or low-contrast 1px borders (`color-mix` / rgba) so containers adapt gracefully across light, dark, and tinted surfaces.',
      standards: ['CSS Color 5', 'Visual Design Systems'],
      tags: ['borders', 'hairlines', 'surfaces', 'polish'],
      reference: 'https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix',
      lang: 'css',
      code: `.panel {
  background: var(--surface-1);
  border: 1px solid color-mix(in oklab, var(--fg-default) 11%, transparent);
}
.panel:hover {
  border-color: color-mix(in oklab, var(--accent) 45%, transparent);
}`,
      pitfalls: [
        'Using opaque harsh gray borders (#64748b) creates a heavy wireframe look that overpowers text',
        'Zero border and zero lightness separation leaves cards bleeding invisibly into the page background'
      ],
      checklist: [
        'Container borders are subtle enough to frame structure without competing with typography',
        'Interactive cards strengthen border contrast cleanly on hover and focus-visible'
      ]
    },
    {
      id: 'designing-for-data-density',
      title: 'Intentional UI Density Modes (Compact vs Comfortable)',
      subdomain: 'Layout & Grids',
      difficulty: 'Intermediate',
      summary: 'Calibrate padding, row heights, and font sizes to match task frequency—spacious for discovery, crisp and scannable for operational tables.',
      standards: ['Enterprise UX', 'Material Design 3'],
      tags: ['density', 'enterprise-ui', 'tables', 'ergonomics'],
      reference: 'https://m3.material.io/foundations/layout/applying-layout/window-size-classes',
      lang: 'css',
      code: `[data-density="comfortable"] { --row-py: 0.75rem; --cell-px: 1rem; --table-fs: 0.875rem; }
[data-density="compact"]     { --row-py: 0.4375rem; --cell-px: 0.75rem; --table-fs: 0.8125rem; }
.data-table td { padding: var(--row-py) var(--cell-px); font-size: var(--table-fs); }`,
      pitfalls: [
        'Applying giant marketing hero spacing inside data-heavy admin panels forces endless scrolling',
        'Cramming touch-screen mobile lists into 28px compact rows causes constant mis-taps'
      ],
      checklist: [
        'Density tokens adjust padding cleanly without clipping text or shrinking hit targets below accessible minimums',
        'Touch devices default to comfortable spacing even when desktop offers compact mode'
      ]
    },
    {
      id: 'progressive-visual-emphasis',
      title: 'Three-Tier Action Emphasis Hierarchy',
      subdomain: 'Visual Hierarchy',
      difficulty: 'Foundational',
      summary: 'Restrict button variants to three unambiguous tiers—Primary (filled), Secondary (outlined/tonal), and Tertiary (ghost/link)—so every view has one clear lead action.',
      standards: ['Material Design 3', 'Apple HIG'],
      tags: ['buttons', 'hierarchy', 'cta', 'emphasis'],
      reference: 'https://m3.material.io/components/buttons/guidelines',
      lang: 'tsx',
      code: `<div className="flex items-center gap-2.5">
  <button type="button" className="text-slate-400 hover:text-white px-3 py-2 text-sm">Reset</button>
  <button type="button" className="border border-slate-700 bg-slate-900 text-slate-200 px-4 py-2 rounded-lg text-sm">Save Draft</button>
  <button type="submit" className="bg-sky-500 hover:bg-sky-400 text-white font-semibold px-4 py-2 rounded-lg text-sm">Publish</button>
</div>`,
      pitfalls: [
        'Placing two filled primary-colored buttons side-by-side forces users to pause and decode which is primary',
        'Styling a destructive action as a bright primary solid button next to a muted safe action'
      ],
      checklist: [
        'Every view or dialog has at most one Primary filled button',
        'Secondary and Tertiary actions step down cleanly in visual weight'
      ]
    },
    {
      id: 'crap-principles-contrast-repetition',
      title: 'Contrast, Repetition, Alignment & Proximity (CRAP)',
      subdomain: 'Visual Hierarchy',
      difficulty: 'Foundational',
      summary: 'Audit every screen against Robin Williams’s four foundational visual rules: bold contrast, deliberate repetition, crisp alignment, and semantic proximity.',
      standards: ['Visual Design Foundations'],
      tags: ['contrast', 'repetition', 'alignment', 'proximity'],
      reference: 'https://www.interaction-design.org/literature/topics/visual-design',
      lang: 'css',
      code: `/* Consistent repetition of surface, radius, border, and typographic hierarchy */
.section-heading { font-size: 1.25rem; font-weight: 700; letter-spacing: -0.015em; margin-bottom: 1rem; }
.section-card { background: var(--surface-1); border: 1px solid var(--border); border-radius: 0.75rem; padding: 1.25rem; }`,
      pitfalls: [
        'Timid contrast (e.g., 14px vs 15px headings) looks like a rendering glitch rather than deliberate hierarchy',
        'Breaking alignment rails with random extra margins makes layouts feel amateurish'
      ],
      checklist: [
        'Every element aligns visually with at least one other element on the page',
        'Repeated components share identical spacing, radii, and typographic tokens'
      ]
    },
    {
      id: 'golden-ratio-harmonic-proportions',
      title: 'Harmonic Layout Proportions (2:1, 3:2, Golden Split)',
      subdomain: 'Layout & Grids',
      difficulty: 'Intermediate',
      summary: 'Balance primary workspaces and supporting sidebars using stable proportions (e.g., 8:4, 7:5, or ~62:38) rather than awkward 50:50 splits when roles differ.',
      standards: ['Layout Composition'],
      tags: ['proportions', 'split-layout', 'sidebar', 'composition'],
      reference: 'https://web.dev/learn/design/macro-layouts',
      lang: 'css',
      code: `.editorial-split {
  display: grid;
  grid-template-columns: minmax(0, 1.618fr) minmax(260px, 1fr);
  gap: 2rem;
}
@media (max-width: 900px) { .editorial-split { grid-template-columns: 1fr; } }`,
      pitfalls: [
        'Giving a secondary metadata sidebar 50% width starves the main content canvas',
        'Forgetting a minimum width on sidebars crushes controls on mid-size laptop screens'
      ],
      checklist: [
        'Primary content receives dominant visual proportion over inspector or metadata rails',
        'Multi-column proportions collapse cleanly into a single stack below tablet width'
      ]
    },
    {
      id: 'trust-signifiers-transparency',
      title: 'Trust Signifiers & Transparent Proof Cues',
      subdomain: 'Visual Craft',
      difficulty: 'Intermediate',
      summary: 'Build immediate credibility with verifiable signals—exact timestamps, clear verification tiers, official source links, and honest empty/error states.',
      standards: ['NN/g Credibility Guidelines'],
      tags: ['trust', 'credibility', 'transparency', 'verification'],
      reference: 'https://www.nngroup.com/articles/trustworthy-design/',
      lang: 'html',
      code: `<dl class="grid grid-cols-3 gap-4 text-xs font-mono">
  <div><dt class="text-slate-400">Schema</dt><dd class="text-emerald-400">Validated</dd></div>
  <div><dt class="text-slate-400">Verified</dt><dd class="text-slate-200">2026-11-18</dd></div>
  <div><dt class="text-slate-400">Source</dt><dd><a href="https://w3.org/TR/WCAG22/">WCAG 2.2</a></dd></div>
</dl>`,
      pitfalls: [
        'Displaying fabricated metrics, fake testimonials, or hardcoded "99.99%" badges erodes developer trust instantly',
        'Hiding pricing, limits, or error causes behind vague marketing copy'
      ],
      checklist: [
        'All displayed metrics reflect real measured data or cite official published documentation',
        'Verification dates and authoritative references are directly inspectable'
      ]
    },
    {
      id: 'feedback-loops-state-clarity',
      title: 'Immediate, Clear Micro-Feedback Loops',
      subdomain: 'Interaction Principles',
      difficulty: 'Foundational',
      summary: 'Close every user gesture with unmistakable visual confirmation—copy confirmation, filter counts, toggle transitions, and focus rings.',
      standards: ['Don Norman Design Principles'],
      tags: ['feedback', 'states', 'confirmation', 'usability'],
      reference: 'https://www.nngroup.com/articles/response-times-3-important-limits/',
      lang: 'tsx',
      code: `<button type="button" onClick={handleCopy} aria-live="polite">
  {copied ? 'Copied to clipboard' : 'Copy snippet'}
</button>`,
      pitfalls: [
        'Silent Copy buttons leave users wondering whether clipboard write actually succeeded',
        'Updating filtered list contents without displaying the live result count hides filter effects'
      ],
      checklist: [
        'Every action button (Copy, Save, Filter, Delete) provides immediate visible state feedback',
        'Transient confirmations revert cleanly after 2 seconds without shifting layout width'
      ]
    },
    {
      id: 'progressive-visual-degradation',
      title: 'Graceful Visual Fallback & Content Resilience',
      subdomain: 'Visual Craft',
      difficulty: 'Intermediate',
      summary: 'Ensure layouts survive missing images, ultra-long titles, zero-item arrays, and 200% zoom without broken geometry or clipped buttons.',
      standards: ['Defensive CSS', 'WCAG 2.2'],
      tags: ['defensive-css', 'truncation', 'resilience', 'edge-cases'],
      reference: 'https://ishadeed.com/article/defensive-css/',
      lang: 'css',
      code: `.card-title {
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.avatar { object-fit: cover; background: var(--surface-2); flex-shrink: 0; }`,
      pitfalls: [
        'Designing cards exclusively around short 2-word placeholder titles that explode when real 60-character names arrive',
        'Omitting `min-w-0` on flex children prevents `truncate` / `text-overflow: ellipsis` from working'
      ],
      checklist: [
        'Flex children with truncation include `min-w-0`',
        'Long unbroken strings (URLs, tokens) wrap cleanly via `overflow-wrap: anywhere` or horizontal code scroll'
      ]
    },
    {
      id: 'zero-pill-metadata-discipline',
      title: 'Clean Typographic Metadata (Anti-Badge Clutter)',
      subdomain: 'Visual Hierarchy',
      difficulty: 'Intermediate',
      summary: 'Render secondary card metadata with clean inline middot separators and subtle color steps instead of wrapping every attribute in boxed pills.',
      standards: ['Editorial UI Design'],
      tags: ['metadata', 'cards', 'clean-ui', 'typography'],
      reference: 'https://www.nngroup.com/articles/cards-component/',
      lang: 'html',
      code: `<div class="flex flex-wrap items-center gap-x-2 text-xs font-mono text-slate-400">
  <span class="text-sky-300">Accessibility</span>
  <span aria-hidden="true">·</span>
  <span>WCAG 2.2 AA</span>
  <span aria-hidden="true">·</span>
  <span>Intermediate</span>
</div>`,
      pitfalls: [
        'Stacking 5+ colorful bordered pill chips inside every grid card creates visual static and buries the title',
        'Using identical pill styling for both static tags and interactive filter toggles confuses users'
      ],
      checklist: [
        'Grid cards use at most 1 status pill and render secondary attributes as clean inline metadata',
        'Interactive filter controls are visually differentiated from static item metadata'
      ]
    },
    {
      id: 'editorial-contrast-pairing',
      title: 'Editorial Accent Restraint & Focal Framing',
      subdomain: 'Visual Hierarchy',
      difficulty: 'Intermediate',
      summary: 'Anchor high-impact hero and section compositions with generous negative space, crisp typographic contrast, and one purposeful accent voice.',
      standards: ['Visual Composition'],
      tags: ['editorial', 'hero', 'restraint', 'composition'],
      reference: 'https://web.dev/learn/design/typography',
      lang: 'css',
      code: `.hero-lead {
  max-width: 58ch;
  font-size: clamp(1rem, 0.9rem + 0.5vw, 1.25rem);
  color: var(--fg-secondary);
  text-wrap: pretty;
}`,
      pitfalls: [
        'Applying rainbow multi-stop gradients to every heading and card border cheapens visual authority',
        'Centering long 4-sentence hero descriptions reduces reading speed compared to tight 2-line leads'
      ],
      checklist: [
        'Hero headings use `text-wrap: balance` and crisp line-height (1.05-1.15)',
        'Above-the-fold composition communicates core value and primary CTA immediately without scrolling'
      ]
    },
    {
      id: 'perceived-speed-choreography',
      title: 'Perceived Performance & Progressive Rendering',
      subdomain: 'Cognitive Psychology',
      difficulty: 'Intermediate',
      summary: 'Render layout shells, typography, and above-the-fold structure instantly while streaming secondary panels so interfaces feel fast from frame one.',
      standards: ['web.dev', 'Core Web Vitals'],
      tags: ['perceived-performance', 'skeletons', 'progressive-rendering'],
      reference: 'https://web.dev/articles/rail',
      lang: 'tsx',
      code: `// Render interactive filter bar and static heading immediately; only defer heavy list rows
<section aria-busy={isLoading}>
  <CatalogHeader />
  {isLoading ? <CatalogSkeletonGrid count={8} /> : <CatalogGrid items={items} />}
</section>`,
      pitfalls: [
        'Blocking the entire page behind a full-screen centered spinner hides navigation and destroys perceived speed',
        'Mismatched skeleton heights cause jarring layout shift (CLS) when real data resolves'
      ],
      checklist: [
        'Static chrome and headings paint immediately without waiting on secondary fetches',
        'Skeleton placeholders match exact card height and grid track geometry'
      ]
    },
    {
      id: 'visual-weight-equilibrium',
      title: 'Visual Weight & Asymmetric Balance',
      subdomain: 'Visual Craft',
      difficulty: 'Intermediate',
      summary: 'Balance visual mass across headers, toolbars, and split views by weighing size, luminance contrast, and fill density rather than raw element count.',
      standards: ['Visual Design Foundations'],
      tags: ['visual-weight', 'balance', 'toolbars', 'composition'],
      reference: 'https://www.interaction-design.org/literature/topics/visual-design',
      lang: 'css',
      code: `.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 3.5rem;
}`,
      pitfalls: [
        'Clustering 6 heavy solid buttons on the right of a header while leaving the left bare tilts the layout',
        'Giving an icon-only ghost button the same visual prominence as a wide filled primary button'
      ],
      checklist: [
        'Navigation headers distribute brand, primary links, and utility actions with balanced breathing room',
        'Interactive controls stay on a single line without awkward wrapping on desktop viewports'
      ]
    },
    {
      id: 'consistent-icon-text-pairing',
      title: 'Icon + Label Pairing for Unambiguous Controls',
      subdomain: 'Interaction Principles',
      difficulty: 'Foundational',
      summary: 'Pair icons with short visible text labels in primary navigation and toolbars—use icon-only buttons strictly for universally recognized controls (Close, Search) with `aria-label`.',
      standards: ['NN/g Icon Usability', 'WCAG 2.2'],
      tags: ['icons', 'labels', 'usability', 'discoverability'],
      reference: 'https://www.nngroup.com/articles/icon-usability/',
      lang: 'html',
      code: `<button type="button" class="inline-flex items-center gap-2 whitespace-nowrap">
  <svg aria-hidden="true" width="16" height="16">...</svg>
  <span>Export CSV</span>
</button>`,
      pitfalls: [
        'Using abstract unlabeled icons for domain actions ("Sync", "Graph", "Playground") forces trial-and-error hovering',
        'Omitting `aria-label` on icon-only Close (`×`) buttons renders them nameless to screen readers'
      ],
      checklist: [
        'Primary nav items and toolbar buttons display visible labels alongside icons',
        'Every icon-only button has an explicit `aria-label` and tooltip'
      ]
    },
    {
      id: 'stateful-visual-matrix',
      title: 'Complete Interactive State Matrix (Rest, Hover, Focus, Active, Disabled)',
      subdomain: 'Interaction Principles',
      difficulty: 'Foundational',
      summary: 'Design explicit, distinguishable visual states for every interactive control: default, hover, focus-visible, active/pressed, selected, loading, and disabled.',
      standards: ['Material Design 3 State Layers', 'WCAG 2.2'],
      tags: ['states', 'hover', 'focus-visible', 'disabled'],
      reference: 'https://m3.material.io/foundations/interaction/states/overview',
      lang: 'css',
      code: `.btn {
  background: var(--accent);
  transition: background-color 140ms ease, transform 100ms ease;
}
.btn:hover:not(:disabled) { background: var(--accent-hover); }
.btn:active:not(:disabled) { transform: scale(0.98); }
.btn:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
.btn:disabled { opacity: 0.45; pointer-events: none; }`,
      pitfalls: [
        'Removing `:focus` outline without defining `:focus-visible` makes keyboard navigation invisible',
        'Omitting `:active` feedback leaves touch users unsure whether their tap registered'
      ],
      checklist: [
        'All 5 core states (rest, hover, focus-visible, active, disabled) are visibly distinct',
        'Disabled controls clearly communicate non-interactivity and never trigger hover lift effects'
      ]
    }
  ]
};
