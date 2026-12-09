// Domain 08: UX Research, Information Architecture, Content Design & Design Systems
module.exports = {
  id: '08-ux-research-systems',
  label: 'UX Research & Systems',
  description: 'W3C Design Tokens, 3-tier token architecture, headless & compound component APIs, visual regression testing, usability testing, card sorting, tree testing, SUS/HEART metrics, UX microcopy, ethical anti-dark-pattern audits, and governance.',
  skills: [
    {
      id: 'w3c-design-tokens-dtcg-format',
      title: 'W3C Design Tokens Community Group (DTCG) JSON Specification',
      subdomain: 'Design Tokens',
      difficulty: 'Intermediate',
      summary: 'Author platform-agnostic design tokens using the W3C DTCG JSON schema (`$value`, `$type`, `$description`, `{alias.path}` references) so Figma, Web CSS, iOS SwiftUI, and Android Compose share one single source of truth.',
      standards: ['W3C Design Tokens Format Module'],
      tags: ['design-tokens', 'dtcg', 'json-schema', 'multi-platform'],
      reference: 'https://tr.designtokens.org/format/',
      lang: 'json',
      code: `{
  "color": {
    "accent": {
      "primary": {
        "$type": "color",
        "$value": "{palette.sky.400}",
        "$description": "Primary interactive highlight on dark canvas"
      }
    }
  }
}`,
      pitfalls: [
        'Mixing raw hex values and semantic aliases inconsistently across token files breaks automated theme switching',
        'Omitting `$type` forces token transformers to guess whether `16px` is a dimension, fontSize, or borderRadius'
      ],
      checklist: [
        'Every leaf token defines explicit `$type`, `$value`, and clear `$description`',
        'Semantic tokens reference primitive tokens via `{alias}` syntax rather than duplicating hex literals'
      ]
    },
    {
      id: 'three-tier-design-token-taxonomy',
      title: 'Three-Tier Token Architecture (Primitive → Semantic → Component)',
      subdomain: 'Design Tokens',
      difficulty: 'Intermediate',
      summary: 'Separate raw palette scales (`sky-400`), contextual intent (`surface-elevated`, `text-danger`), and component overrides (`button-primary-bg`) so rebranding or adding high-contrast/light themes requires zero component rewrites.',
      standards: ['Design Systems Token Taxonomy'],
      tags: ['token-taxonomy', 'semantic-tokens', 'theming', 'design-systems'],
      reference: 'https://m3.material.io/foundations/design-tokens/overview',
      lang: 'css',
      code: `:root {
  /* Tier 1: Primitive */
  --raw-slate-950: #090d16;
  --raw-sky-400: #38bdf8;
  /* Tier 2: Semantic */
  --surface-canvas: var(--raw-slate-950);
  --action-primary: var(--raw-sky-400);
  /* Tier 3: Component */
  --btn-primary-bg: var(--action-primary);
}`,
      pitfalls: [
        'Referencing Tier 1 primitives like `--gray-200` directly inside components breaks dark mode because `--gray-200` flips meaning between light and dark themes',
        'Over-creating Tier 3 tokens for every single margin makes the token dictionary impossible to navigate'
      ],
      checklist: [
        'Components consume Tier 2 semantic tokens (and selective Tier 3 tokens), never raw hex values',
        'Theme switching only swaps Tier 2 semantic mappings'
      ]
    },
    {
      id: 'style-dictionary-token-pipeline',
      title: 'Automated Multi-Platform Token Builds with Style Dictionary',
      subdomain: 'Design Tokens',
      difficulty: 'Advanced',
      summary: 'Compile W3C token JSON into CSS custom properties, TypeScript constants, Tailwind `@theme` variables, and mobile token files automatically in CI so design edits never drift from production code.',
      standards: ['Style Dictionary v4', 'W3C DTCG'],
      tags: ['style-dictionary', 'ci-pipeline', 'design-tokens', 'automation'],
      reference: 'https://styledictionary.com/',
      lang: 'js',
      code: `export default {
  source: ['tokens/**/*.tokens.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'src/styles/generated/',
      files: [{ destination: 'tokens.css', format: 'css/variables', options: { outputReferences: true } }]
    }
  }
};`,
      pitfalls: [
        'Setting `outputReferences: false` flattens semantic CSS variable chains into static hex literals, breaking runtime dark-mode overrides',
        'Hand-editing generated CSS files instead of the source token JSON gets wiped out on the next build'
      ],
      checklist: [
        'Enables `outputReferences: true` so runtime CSS custom property inheritance stays intact',
        'CI checks that generated token outputs match committed source tokens'
      ]
    },
    {
      id: 'figma-variables-modes-parity',
      title: 'Figma Variables, Modes & Code Token 1:1 Parity',
      subdomain: 'Design Systems',
      difficulty: 'Intermediate',
      summary: 'Map Figma Variable Collections and Modes (`Light`, `Dark`, `Compact`, `Comfortable`) identically to CSS custom property names and `data-theme`/`data-density` attributes to eliminate design-to-dev translation guesswork.',
      standards: ['Figma Variables Architecture'],
      tags: ['figma-variables', 'modes', 'handoff', 'design-ops'],
      reference: 'https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma',
      lang: 'css',
      code: `/* 1:1 match with Figma Collection "Semantic" (Modes: Dark / Light) */
[data-theme='dark'] {
  --surface-primary: #090d16;
  --surface-card: #0f172a;
  --border-default: #1e293b;
}
[data-theme='light'] {
  --surface-primary: #f8fafc;
  --surface-card: #ffffff;
  --border-default: #cbd5e1;
}`,
      pitfalls: [
        'Using slash-separated Figma names like `Bg/Card/Hover` while engineering uses `--card-surface-alt` forces developers to guess tokens on every PR',
        'Leaving un-tokenized detached hex swatches in Figma frames causes subtle shade drift across screens'
      ],
      checklist: [
        'Token naming follows one shared taxonomy across Figma and CSS variables',
        'Design handoff specs reference semantic variable names rather than raw hex codes'
      ]
    },
    {
      id: 'headless-ui-architecture',
      title: 'Headless UI Behavioral Primitives Separation',
      subdomain: 'Component Architecture',
      difficulty: 'Advanced',
      summary: 'Decouple complex WAI-ARIA state machines, keyboard navigation, focus trapping, and pointer dismissal (headless hooks/primitives) from visual presentation so teams can restyle products freely without re-implementing accessibility.',
      standards: ['WAI-ARIA APG', 'Headless Component Pattern'],
      tags: ['headless-ui', 'aria-primitives', 'design-systems', 'separation-of-concerns'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/',
      lang: 'ts',
      code: `export function useDisclosure(initial = false) {
  const [open, setOpen] = useState(initial);
  const id = useId();
  return {
    open,
    toggle: () => setOpen((v) => !v),
    close: () => setOpen(false),
    triggerProps: { 'aria-expanded': open, 'aria-controls': id },
    panelProps: { id, hidden: !open }
  };
}`,
      pitfalls: [
        'Coupling Tailwind classes tightly inside complex combobox/listbox logic forces teams to fork accessibility code every time brand styling changes',
        'Exposing headless hooks that do not merge user `onClick`/`onKeyDown` handlers silently breaks consumer callbacks'
      ],
      checklist: [
        'Behavioral hooks compose consumer event handlers rather than overwriting them',
        'Keyboard and ARIA contracts are unit-tested independently of CSS styling'
      ]
    },
    {
      id: 'compound-component-composition',
      title: 'Composable Compound Component APIs Over Prop Explosion',
      subdomain: 'Component Architecture',
      difficulty: 'Intermediate',
      summary: 'Replace rigid mega-components burdened with 25 boolean props (`showHeaderIcon`, `footerAlignRight`, `subtitleClassName`) with clean composable compound parts (`<Card><Card.Header>...</Card.Header><Card.Body>...</Card.Body></Card>`).',
      standards: ['React Composition Patterns'],
      tags: ['compound-components', 'component-api', 'composition', 'react'],
      reference: 'https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children',
      lang: 'tsx',
      code: `export function Modal({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return <div role="dialog" aria-modal="true" className="fixed inset-0 z-50">{children}</div>;
}
Modal.Header = ({ children }: { children: React.ReactNode }) => <header className="px-6 py-4 border-b border-slate-800">{children}</header>;
Modal.Body = ({ children }: { children: React.ReactNode }) => <div className="p-6 overflow-y-auto">{children}</div>;`,
      pitfalls: [
        'Adding a new `leftBadgeExtraSubtext` prop for every product request turns shared components into unmaintainable monoliths',
        'Requiring rigid direct-child inspection via `React.Children.map` breaks whenever consumers wrap a child in a tooltip or fragment—use React Context instead'
      ],
      checklist: [
        'Shares state between compound sub-components via Context, never brittle `React.Children` cloning',
        'Throws a clear developer error if a sub-component is rendered outside its parent root'
      ]
    },
    {
      id: 'controlled-uncontrolled-component-api',
      title: 'Dual Controlled & Uncontrolled Component State Ergonomics',
      subdomain: 'Component Architecture',
      difficulty: 'Intermediate',
      summary: 'Support both uncontrolled convenience (`defaultValue`) and full external control (`value` + `onChange`) via a reusable `useControllableState` hook so design-system inputs behave just like native HTML controls.',
      standards: ['React Component Design Best Practices'],
      tags: ['controlled-state', 'uncontrolled', 'component-api', 'hooks'],
      reference: 'https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components',
      lang: 'ts',
      code: `export function useControllableState<T>(controlled: T | undefined, defaultValue: T, onChange?: (v: T) => void) {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = controlled !== undefined;
  const value = isControlled ? controlled : internal;
  const setValue = (next: T) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };
  return [value, setValue] as const;
}`,
      pitfalls: [
        'Copying `props.value` into `useState(props.value)` once on mount ignores later external prop updates',
        'Switching a component from uncontrolled (`undefined`) to controlled (`"abc"`) mid-lifecycle triggers React warnings and subtle state bugs'
      ],
      checklist: [
        'Follows native `value` / `defaultValue` / `onValueChange` naming conventions consistently',
        'Never mirrors controlled props redundantly inside `useEffect`'
      ]
    },
    {
      id: 'polymorphic-aschild-slot-pattern',
      title: 'Clean Semantic Delegation with the `Slot` / `asChild` Pattern',
      subdomain: 'Component Architecture',
      difficulty: 'Advanced',
      summary: 'Allow design-system buttons, triggers, and links to merge their styles, refs, and ARIA handlers directly onto a child `<a>` or router `<Link>` without rendering invalid nested `<button><a>` DOM elements.',
      standards: ['HTML Content Model', 'Radix Slot Composition Pattern'],
      tags: ['asChild', 'slot', 'polymorphic', 'semantic-html'],
      reference: 'https://www.radix-ui.com/primitives/docs/utilities/slot',
      lang: 'tsx',
      code: `export function ButtonLink({ href, children, className = '' }: { href?: string; children: React.ReactNode; className?: string }) {
  const base = \`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium \${className}\`;
  return href ? <a href={href} className={base}>{children}</a> : <button type="button" className={base}>{children}</button>;
}`,
      pitfalls: [
        'Nesting an `<a>` inside a `<button>` (or vice versa) violates the HTML specification and breaks screen readers and keyboard focus',
        'Using overly complex TypeScript generic `as` polymorphic props often slows IDE typechecking across large apps'
      ],
      checklist: [
        'Zero nested interactive elements (`<button><a>`, `<a><button>`) in rendered DOM',
        'Merges `className`, `ref`, and event handlers safely when delegating to child elements'
      ]
    },
    {
      id: 'storybook-csf3-living-docs',
      title: 'Living Component Documentation with Storybook CSF3 & Interaction Tests',
      subdomain: 'Design Systems',
      difficulty: 'Intermediate',
      summary: 'Document every component variant, edge case (empty, long text, RTL, error, disabled), and interactive keyboard flow in Component Story Format 3 (`play` functions) so documentation stays automatically verified in CI.',
      standards: ['Storybook Component Story Format 3'],
      tags: ['storybook', 'csf3', 'documentation', 'interaction-testing'],
      reference: 'https://storybook.js.org/docs/api/csf',
      lang: 'ts',
      code: `export const EmptySearchState = {
  args: { skills: [], initialQuery: 'nonexistent-query' },
  parameters: { docs: { description: { story: 'Displays clear empty state with one-click filter reset.' } } }
};`,
      pitfalls: [
        'Writing stories only for the "happy path" leaves 120-character titles, missing icons, and loading skeletons untested until production',
        'Allowing component documentation to live in an outdated wiki detached from real rendered components'
      ],
      checklist: [
        'Every shared component includes stories for default, dense/overflowing text, loading, error, and disabled states',
        'Accessibility addon (`@storybook/addon-a11y`) runs axe checks against every story'
      ]
    },
    {
      id: 'visual-regression-testing-playwright',
      title: 'Automated Visual Regression Testing Across Viewports & States',
      subdomain: 'Quality Engineering',
      difficulty: 'Intermediate',
      summary: 'Catch unintended CSS cascade regressions, overflow clipping, and alignment shifts automatically using Playwright `toHaveScreenshot()` across desktop (`1440px`) and mobile (`390px`) with animations paused.',
      standards: ['Playwright Visual Comparisons'],
      tags: ['visual-regression', 'playwright', 'screenshots', 'qa'],
      reference: 'https://playwright.dev/docs/test-snapshots',
      lang: 'ts',
      code: `await expect(page).toHaveScreenshot('catalog-desktop.png', {
  animations: 'disabled',
  maxDiffPixelRatio: 0.01,
  fullPage: false
});`,
      pitfalls: [
        'Capturing visual baselines without freezing dates, dynamic timestamps, or pulsing animations produces flaky CI failures',
        'Testing only `1440px` desktop misses broken mobile nav wraps and clipped modals'
      ],
      checklist: [
        'Runs visual checks at both desktop (`1440x900`) and mobile (`390x844`) viewports',
        'Disables CSS transitions/animations and masks live timestamps during snapshot capture'
      ]
    },
    {
      id: 'design-system-component-state-matrix',
      title: 'Exhaustive UI State Matrix Specification (9 States)',
      subdomain: 'Design Systems',
      difficulty: 'Foundational',
      summary: 'Specify every component across all 9 production states—Default, Hover, Focus-Visible, Active/Pressed, Disabled, Loading, Empty, Error, and Overflow/Long-Copy—before implementation begins so edge cases are never improvised.',
      standards: ['Design System Specification Practice'],
      tags: ['state-matrix', 'edge-cases', 'handoff', 'design-spec'],
      reference: 'https://www.nngroup.com/articles/design-systems-101/',
      lang: 'ts',
      code: `export const COMPONENT_QA_STATES = [
  'default', 'hover', 'focus-visible', 'active',
  'disabled', 'loading', 'empty', 'error', 'long-text-overflow'
] as const;`,
      pitfalls: [
        'Designing only the populated happy-path dashboard leaves engineering to improvise blank white screens for empty, loading, and network error states',
        'Forgetting `focus-visible` and `disabled` contrast during visual design review'
      ],
      checklist: [
        'Every view and component defines explicit empty, loading, and error recovery states',
        'Tests 2x longer localized labels and 0-item lists before sign-off'
      ]
    },
    {
      id: 'design-system-deprecation-codemods',
      title: 'Non-Breaking Design System Versioning & Deprecation Lifecycle',
      subdomain: 'Design Systems Governance',
      difficulty: 'Advanced',
      summary: 'Evolve shared UI libraries smoothly using Semantic Versioning, `@deprecated` JSDoc annotations with migration targets, dual-prop compatibility windows, and automated AST codemods so product teams upgrade without fear.',
      standards: ['SemVer 2.0.0'],
      tags: ['semver', 'deprecation', 'codemods', 'governance'],
      reference: 'https://semver.org/',
      lang: 'ts',
      code: `export interface ButtonProps {
  /** Preferred visual intent */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** @deprecated Use variant="primary" instead. Removed in v3.0. */
  isPrimary?: boolean;
}`,
      pitfalls: [
        'Renaming component props in minor releases breaks dozens of product screens and causes teams to pin outdated design system versions forever',
        'Deprecating an API without documenting or automating the exact replacement path'
      ],
      checklist: [
        'Maintains backward-compatible prop aliases across at least one minor release with clear JSDoc deprecation notices',
        'Ships changelog migration examples for every major breaking change'
      ]
    },
    {
      id: 'design-system-governance-rfc',
      title: 'Design System Contribution Model & Component RFC Process',
      subdomain: 'Design Systems Governance',
      difficulty: 'Intermediate',
      summary: 'Prevent design-system bloat and fragmentation with a lightweight 1-page Component RFC evaluating cross-product reuse (>= 3 teams), accessibility contract, token alignment, and maintenance ownership before adding new primitives.',
      standards: ['Design Systems Governance Practice'],
      tags: ['governance', 'rfc', 'contribution', 'design-systems'],
      reference: 'https://www.nngroup.com/articles/design-systems-governance/',
      lang: 'markdown',
      code: `## Component RFC Checklist
- **Problem & Reuse**: Used across >= 3 distinct views or products?
- **Existing Primitives**: Why can this not be composed from existing Box/Button/Dialog?
- **A11y Contract**: WAI-ARIA pattern, keyboard map, and screen-reader behavior.
- **API & States**: Props table + all 9 UI states.`,
      pitfalls: [
        'Accepting every one-off marketing widget into the core design system bloats bundle size and maintenance debt',
        'Rejecting every team contribution with heavy bureaucracy pushes teams to build shadow component libraries'
      ],
      checklist: [
        'Distinguishes Core Shared Primitives from Domain-Specific Composite Patterns',
        'Requires accessibility acceptance criteria on every RFC'
      ]
    },
    {
      id: 'accessibility-acceptance-criteria',
      title: 'Shift-Left Accessibility Acceptance Criteria (A11y-AC) in Specs',
      subdomain: 'Design Systems Governance',
      difficulty: 'Intermediate',
      summary: 'Embed explicit keyboard mappings, heading levels, landmark roles, focus-return targets, and live-region announcements directly into design annotations and PR tickets before a single line of code is written.',
      standards: ['WCAG 2.2 AA', 'W3C Accessibility Annotation Kit'],
      tags: ['a11y-specs', 'shift-left', 'annotations', 'acceptance-criteria'],
      reference: 'https://www.w3.org/WAI/planning-and-managing/',
      lang: 'markdown',
      code: `### Accessibility Acceptance Criteria (Skill Detail Modal)
- **Trigger**: Focus enters modal close button or title on open; returns to clicked Inspect button on close.
- **Keyboard**: \`Escape\` closes modal; \`Tab\` cycles interactive controls inside modal.
- **Semantics**: \`role="dialog"\`, \`aria-modal="true"\`, \`aria-labelledby\` wired to skill title.`,
      pitfalls: [
        'Treating accessibility as a post-launch QA audit catches structural semantic flaws when they are 10x more expensive to fix',
        'Annotating only colors while ignoring focus order and heading hierarchy'
      ],
      checklist: [
        'Design specs annotate heading levels (`H1`–`H3`), focus order, and modal focus return',
        'PR checklist verifies keyboard-only navigation before merge'
      ]
    },
    {
      id: 'nielsen-10-usability-heuristics',
      title: 'Structured Heuristic Evaluation (Nielsen’s 10 Usability Heuristics)',
      subdomain: 'UX Evaluation',
      difficulty: 'Foundational',
      summary: 'Audit interfaces systematically against Jakob Nielsen’s 10 heuristics—Visibility of System Status, Match with Real World, User Control & Freedom, Consistency, Error Prevention, Recognition over Recall, Flexibility, Aesthetic Minimalism, Error Recovery, and Help—scored by severity (0–4).',
      standards: ['Nielsen Norman Group 10 Usability Heuristics'],
      tags: ['heuristics', 'usability-audit', 'nng', 'severity-rating'],
      reference: 'https://www.nngroup.com/articles/ten-usability-heuristics/',
      lang: 'ts',
      code: `export type HeuristicSeverity = 0 | 1 | 2 | 3 | 4; // 0=none, 1=cosmetic, 2=minor, 3=major, 4=usability catastrophe
export interface HeuristicFinding {
  heuristic: 'VisibilityOfStatus' | 'UserControl' | 'ErrorPrevention' | 'RecognitionOverRecall' | 'Consistency';
  severity: HeuristicSeverity;
  location: string;
  recommendation: string;
}`,
      pitfalls: [
        'Conducting a heuristic review with only 1 evaluator misses ~65% of usability issues—3 to 5 independent evaluators uncover ~75%+',
        'Treating heuristic evaluation as a substitute for testing with real end users'
      ],
      checklist: [
        'Scores each finding on a 0–4 severity scale (frequency, impact, persistence) to prioritize fixes',
        'Links every critique to a concrete observable heuristic violation and actionable fix'
      ]
    },
    {
      id: 'moderated-usability-testing-script',
      title: 'Non-Leading Moderated Usability Testing & Task Scenarios',
      subdomain: 'Usability Testing',
      difficulty: 'Foundational',
      summary: 'Write realistic, goal-oriented usability test scenarios ("Find an authentication skill supporting Claude Code and copy its prompt") without embedding UI label hints ("Click the Filter pill"), observing behavior over opinions.',
      standards: ['ISO 9241-11 Usability', 'NN/g Usability Testing 101'],
      tags: ['usability-testing', 'task-scenarios', 'research', 'moderation'],
      reference: 'https://www.nngroup.com/articles/usability-testing-101/',
      lang: 'markdown',
      code: `### Good Non-Leading Task Prompt
> "You are adding payment webhooks to a Node.js app and want a ready-made skill for Cursor. Show me how you would find one and check its security pitfalls."

### Avoid (Leading / Gives Away UI Labels)
> "Click Catalog, select Payments, click Cursor, and open the Pitfalls tab."`,
      pitfalls: [
        'Using exact button labels from the interface inside the task prompt tests reading comprehension instead of real discoverability',
        'Explaining how the UI works mid-task or defending design decisions biases participant behavior'
      ],
      checklist: [
        'Tests 5 representative users per iteration to uncover ~85% of major usability barriers',
        'Uses open-ended neutral probes ("What did you expect to happen there?") instead of leading questions'
      ]
    },
    {
      id: 'think-aloud-protocol',
      title: 'Concurrent Think-Aloud Protocol for Mental Model Discovery',
      subdomain: 'Usability Testing',
      difficulty: 'Foundational',
      summary: 'Coach usability participants to verbalize expectations, confusion, and mental models continuously while completing tasks—capturing *why* users hesitate or misinterpret icons before memory rationalizes the mistake.',
      standards: ['NN/g Thinking Aloud Methodology'],
      tags: ['think-aloud', 'mental-models', 'qualitative-research', 'usability'],
      reference: 'https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/',
      lang: 'markdown',
      code: `### Moderator Warm-Up Script
- "We are testing the interface, never you—there are no wrong answers."
- "Please narrate what you are looking at, trying to do, and expecting to see."
- If silent > 10s, prompt gently: "What are you thinking right now?"`,
      pitfalls: [
        'Measuring exact Time-on-Task during a Concurrent Think-Aloud session skews timing data because speaking slows users down—measure quantitative timing separately without narration',
        'Interrupting participants constantly breaks natural flow'
      ],
      checklist: [
        'Runs a 30-second warm-up practice task before starting core scenarios',
        'Separates qualitative think-aloud sessions from strict quantitative speed benchmarks'
      ]
    },
    {
      id: 'open-closed-card-sorting',
      title: 'Information Architecture Validation via Open & Closed Card Sorting',
      subdomain: 'Information Architecture',
      difficulty: 'Intermediate',
      summary: 'Run Open Card Sorting (participants group topics and invent labels) to discover natural mental categories, followed by Closed Card Sorting (participants place items into proposed domain names) to validate navigation taxonomies.',
      standards: ['NN/g Card Sorting Methodology'],
      tags: ['card-sorting', 'information-architecture', 'taxonomy', 'navigation'],
      reference: 'https://www.nngroup.com/articles/card-sorting-definition/',
      lang: 'markdown',
      code: `### Card Sort Study Parameters
- **Deck Size**: 30–60 representative items (short, concrete labels without identical leading words).
- **Sample**: 15–30 participants for reliable similarity matrix clustering.
- **Output**: Dendrogram agreement % + outlier cards requiring clearer labels or cross-links.`,
      pitfalls: [
        'Giving cards identical keyword prefixes ("API Auth", "API Billing", "API Search") causes participants to sort mechanically by wording rather than meaning',
        'Stopping after card sorting without validating findability via Tree Testing'
      ],
      checklist: [
        'Uses Open Sort to generate categories and Closed Sort to validate fixed navigation buckets',
        'Reviews low-agreement (< 60%) items for ambiguous terminology'
      ]
    },
    {
      id: 'tree-testing-ia-findability',
      title: 'Navigation Findability Testing via Tree Testing',
      subdomain: 'Information Architecture',
      difficulty: 'Intermediate',
      summary: 'Test pure navigation hierarchy labels on a stripped-down text tree (no visual design or search bar) to measure Directness, First-Click Accuracy, and Success Rate before building final navbars.',
      standards: ['NN/g Tree Testing Methodology'],
      tags: ['tree-testing', 'ia', 'findability', 'navigation'],
      reference: 'https://www.nngroup.com/articles/tree-testing/',
      lang: 'ts',
      code: `export interface TreeTestMetrics {
  taskSuccessRate: number;    // target >= 80%
  directnessRate: number;     // reached target without backtracking
  firstClickAccuracy: number; // picked correct top-level branch on click #1
}`,
      pitfalls: [
        'Including a search bar inside a tree test masks broken browseable category hierarchies',
        'Testing only 1–2 top-level links instead of full realistic 3-level menus'
      ],
      checklist: [
        'Flags any top-level category with `< 70%` first-click accuracy for relabeling',
        'Identifies backtracking loops ("pietree" branches) where sibling labels overlap'
      ]
    },
    {
      id: 'first-click-testing-validation',
      title: 'Navigation Confidence Validation with First-Click Testing',
      subdomain: 'Usability Testing',
      difficulty: 'Foundational',
      summary: 'Measure where users click first when given a real task on a wireframe or live UI—research shows users who get the first click right succeed ~87% of the time versus ~46% when the first click is wrong.',
      standards: ['Usability.gov First-Click Testing Research (Bob Bailey)'],
      tags: ['first-click', 'findability', 'heatmaps', 'validation'],
      reference: 'https://www.nngroup.com/articles/first-click-testing/',
      lang: 'markdown',
      code: `### First-Click Test Protocol
1. Present clean UI screenshot or prototype.
2. Give 1 concrete goal (e.g., "Where would you click to inspect WCAG accessibility skills?").
3. Record exact click coordinates + elapsed seconds to first click.
4. Target >= 80% clicks inside the intended control bounding box.`,
      pitfalls: [
        'Evaluating first-click accuracy without also tracking time-to-click hides hesitant lucky guesses',
        'Running first-click tests on cropped components stripped of surrounding navigation context'
      ],
      checklist: [
        'Tests full viewport layouts including header navigation and hero CTAs',
        'Investigates secondary click clusters as clear signals of competing visual hierarchy'
      ]
    },
    {
      id: 'five-second-visual-hierarchy-test',
      title: 'Above-the-Fold Clarity Check with 5-Second Testing',
      subdomain: 'UX Evaluation',
      difficulty: 'Foundational',
      summary: 'Display a landing page or dashboard for exactly 5 seconds, hide it, and ask participants what the product does, who it is for, and what action stood out—verifying unmistakable instant value proposition and visual hierarchy.',
      standards: ['NN/g First Impressions & 5-Second Testing'],
      tags: ['five-second-test', 'visual-hierarchy', 'first-impression', 'hero'],
      reference: 'https://www.nngroup.com/articles/testing-visual-design/',
      lang: 'markdown',
      code: `### 5-Second Post-Exposure Questions
1. What is the main purpose of this page?
2. What were the first 2 things you noticed?
3. What action would you take next?`,
      pitfalls: [
        'Showing a dense settings table in a 5-second test—5-second tests are built for comprehension & hierarchy of landing pages, heroes, and primary views',
        'Using clever poetic taglines instead of concrete plain-English headlines causes participants to guess the wrong product category'
      ],
      checklist: [
        'At least 80% of respondents accurately describe the core product offering after 5 seconds',
        'Primary CTA and headline dominate recalled elements'
      ]
    },
    {
      id: 'system-usability-scale-sus',
      title: 'Standardized Usability Benchmarking with SUS (0–100)',
      subdomain: 'UX Metrics',
      difficulty: 'Intermediate',
      summary: 'Measure perceived usability consistently across releases using John Brooke’s validated 10-item System Usability Scale (SUS) where odd items score `(rating - 1)`, even items score `(5 - rating)`, and the sum multiplies by `2.5` (industry average = 68).',
      standards: ['System Usability Scale (John Brooke, 1986)'],
      tags: ['sus', 'ux-metrics', 'benchmarking', 'survey'],
      reference: 'https://www.usability.gov/how-to-and-tools/methods/system-usability-scale.html',
      lang: 'ts',
      code: `export function calculateSusScore(responses: readonly number[]): number {
  if (responses.length !== 10) throw new Error('SUS requires exactly 10 ratings (1..5)');
  const total = responses.reduce((sum, val, i) => sum + (i % 2 === 0 ? val - 1 : 5 - val), 0);
  return total * 2.5; // >= 68 above average, >= 80.3 Grade A
}`,
      pitfalls: [
        'Treating a SUS score of 68 as a "68% failure"—SUS is NOT a percentage; 68 is the 50th percentile average and 80.3+ represents top-decile Grade A usability',
        'Rewriting the wording of the 10 items invalidates comparison against published SUS benchmarks'
      ],
      checklist: [
        'Administers SUS immediately after users complete real tasks (never before using the app)',
        'Pairs SUS score with objective Task Success Rate and Error Rate'
      ]
    },
    {
      id: 'heart-framework-ux-metrics',
      title: 'Product UX Telemetry with Google’s HEART Framework',
      subdomain: 'UX Metrics',
      difficulty: 'Intermediate',
      summary: 'Translate abstract UX goals into measurable Goals → Signals → Metrics across Happiness, Engagement, Adoption, Retention, and Task Success so UI improvements tie directly to user outcomes rather than vanity clicks.',
      standards: ['Google HEART Framework (Rodden, Hutchinson, Fu)'],
      tags: ['heart-framework', 'ux-metrics', 'goals-signals-metrics', 'analytics'],
      reference: 'https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/',
      lang: 'ts',
      code: `export const SEARCH_HEART_MATRIX = {
  Happiness: { goal: 'Users trust search relevance', metric: 'CSAT thumbs-up rate on top result' },
  Adoption: { goal: 'Discover Cmd+K quick search', metric: '% weekly active users invoking Cmd+K' },
  TaskSuccess: { goal: 'Locate target skill rapidly', metric: 'Median seconds from query to Inspect click & zero-result rate' }
};`,
      pitfalls: [
        'Tracking raw pageviews or "time on page" as Engagement when longer time on a documentation or checkout page actually signals confusion',
        'Trying to force all 5 HEART dimensions onto a single micro-feature instead of picking the 2–3 relevant dimensions'
      ],
      checklist: [
        'Defines Goal and Signal before selecting the quantitative Metric',
        'Balances Engagement/Adoption with Task Success and Happiness guardrails'
      ]
    },
    {
      id: 'task-completion-time-on-task',
      title: 'Quantitative Usability KPIs (Task Success, Error Rate & Time-on-Task)',
      subdomain: 'UX Metrics',
      difficulty: 'Foundational',
      summary: 'Quantify workflow efficiency using Binary/Partial Task Completion Rate, Critical vs Non-Critical Error Counts, and Geometric Mean Time-on-Task (which resists distortion from single outlier pauses).',
      standards: ['ISO 9241-11 Effectiveness & Efficiency'],
      tags: ['task-success', 'time-on-task', 'quantitative-ux', 'benchmarks'],
      reference: 'https://www.nngroup.com/articles/usability-metrics/',
      lang: 'ts',
      code: `export function geometricMean(timesMs: number[]): number {
  const valid = timesMs.filter((t) => t > 0);
  if (!valid.length) return 0;
  const logAvg = valid.reduce((acc, t) => acc + Math.log(t), 0) / valid.length;
  return Math.exp(logAvg);
}`,
      pitfalls: [
        'Averaging Time-on-Task with arithmetic mean when one participant paused for 3 minutes skews the benchmark dramatically—use Geometric Mean or Median',
        'Including failed task durations inside successful Time-on-Task averages distorts efficiency numbers'
      ],
      checklist: [
        'Reports Task Success Rate alongside confidence intervals or sample size `n`',
        'Separates time-on-task for successful attempts from failed/abandoned attempts'
      ]
    },
    {
      id: 'funnel-dropoff-friction-audit',
      title: 'Multi-Step Funnel & Micro-Conversion Drop-Off Analysis',
      subdomain: 'UX Metrics',
      difficulty: 'Intermediate',
      summary: 'Instrument every discrete step of onboarding, checkout, and setup wizards—plus field-level abandonment and validation error frequency—to pinpoint exact UI friction points instead of guessing why conversions dip.',
      standards: ['Conversion & Funnel Analytics Best Practices'],
      tags: ['funnel-analysis', 'drop-off', 'onboarding', 'form-analytics'],
      reference: 'https://www.nngroup.com/articles/analytics-reports-ux-strategists/',
      lang: 'ts',
      code: `export function computeStepConversion(steps: { name: string; users: number }[]) {
  return steps.map((step, i) => ({
    ...step,
    stepRate: i === 0 ? 1 : step.users / Math.max(1, steps[i - 1].users),
    overallRate: step.users / Math.max(1, steps[0]?.users ?? 1)
  }));
}`,
      pitfalls: [
        'Looking only at aggregate funnel drop-off without segmenting Mobile vs Desktop hides mobile-specific keyboard or layout blockers',
        'Ignoring validation-error telemetry on individual form fields'
      ],
      checklist: [
        'Segments funnel drop-off by viewport class (mobile vs desktop) and entry source',
        'Pairs quantitative drop-off steps with session replays or 5-user usability checks'
      ]
    },
    {
      id: 'jobs-to-be-done-jtbd-framing',
      title: 'Outcome-Driven Product Design with Jobs-to-be-Done (JTBD)',
      subdomain: 'UX Research',
      difficulty: 'Foundational',
      summary: 'Frame features around situational user progress ("When [situation], I want to [motivation], so I can [expected outcome]") rather than demographic stereotypes, keeping workflows tightly aligned to real user triggers.',
      standards: ['Jobs-to-be-Done (Christensen / Klement)'],
      tags: ['jtbd', 'job-stories', 'product-discovery', 'ux-strategy'],
      reference: 'https://www.nngroup.com/articles/jobs-to-be-done/',
      lang: 'markdown',
      code: `### Job Story Format
- **When** I am integrating a third-party payments webhook under a tight deadline,
- **I want to** copy a verified signature-verification skill with known pitfalls,
- **So I can** avoid security bugs without reading 40 pages of API docs.`,
      pitfalls: [
        'Writing solution-prescribing job stories ("I want a floating purple dropdown") instead of outcome-focused motivations',
        'Inventing job stories in a conference room without interviewing real users about recent switches or frustrations'
      ],
      checklist: [
        'Focuses on situational context (`When...`) and measurable progress (`So I can...`)',
        'Grounded in direct user interviews rather than internal assumptions'
      ]
    },
    {
      id: 'user-journey-mapping',
      title: 'End-to-End User Journey Mapping Across Channels & Emotions',
      subdomain: 'UX Research',
      difficulty: 'Foundational',
      summary: 'Map a specific user’s chronological stages—Actions, Touchpoints, Mindset/Emotions, Pain Points, and Opportunities—across discovery, onboarding, core usage, and error recovery to expose cross-screen continuity gaps.',
      standards: ['NN/g Journey Mapping 101'],
      tags: ['journey-mapping', 'ux-research', 'touchpoints', 'pain-points'],
      reference: 'https://www.nngroup.com/articles/journey-mapping-101/',
      lang: 'markdown',
      code: `| Stage | User Action | Touchpoint | Pain Point | Design Opportunity |
|---|---|---|---|---|
| Discover | Searches for OAuth setup | Docs + Catalog | Hard to tell which agents supported | Add agent filter pills + copy command |
| Verify | Runs local validation | CLI + Terminal | Cryptic error code | Link inline fix guide & checklist |`,
      pitfalls: [
        'Creating a gorgeous wall poster journey map that is never linked to concrete backlog opportunities or owners',
        'Combining 4 completely different user types into one vague "average user" map'
      ],
      checklist: [
        'Anchored to one clear actor and one concrete goal',
        'Every high-friction dip pairs with a specific opportunity and owner'
      ]
    },
    {
      id: 'service-blueprinting-backstage',
      title: 'Frontstage-to-Backstage Alignment with Service Blueprints',
      subdomain: 'UX Research',
      difficulty: 'Intermediate',
      summary: 'Extend user journey maps below the "Line of Visibility" to connect UI frontstage screens with backstage API calls, async queues, webhooks, email notifications, and support workflows so latency and failure modes are designed holistically.',
      standards: ['NN/g Service Blueprints Definition'],
      tags: ['service-blueprint', 'systems-thinking', 'async-ux', 'cross-functional'],
      reference: 'https://www.nngroup.com/articles/service-blueprints-definition/',
      lang: 'markdown',
      code: `### Service Blueprint Swimlanes
1. **Physical/Digital Evidence**: Dashboard UI, Confirmation Email, Receipt PDF
2. **Customer Actions**: Submits export request -> Checks inbox
3. **Frontstage (Visible)**: Progress toast + Export history table
--- Line of Visibility ---
4. **Backstage (Hidden)**: Background job queue + S3 signed URL generator + Retry policy`,
      pitfalls: [
        'Designing optimistic UI transitions without mapping backstage webhook delays or failure retries leads to broken "ghost" states',
        'Building blueprints without engineering and support representatives in the room'
      ],
      checklist: [
        'Explicitly maps async handoffs, webhook delays, and failure fallback notifications',
        'Co-authored by design, engineering, and operations stakeholders'
      ]
    },
    {
      id: 'contextual-inquiry-field-research',
      title: 'Contextual Inquiry (Master–Apprentice Observation in Real Environments)',
      subdomain: 'UX Research',
      difficulty: 'Intermediate',
      summary: 'Observe users performing real work inside their authentic environment (actual monitors, noisy environments, messy spreadsheets, sticky notes, workarounds) to uncover tacit habits users forget to mention in interviews.',
      standards: ['Contextual Design (Beyer & Holtzblatt)'],
      tags: ['contextual-inquiry', 'field-research', 'ethnography', 'discovery'],
      reference: 'https://www.nngroup.com/articles/contextual-inquiry/',
      lang: 'markdown',
      code: `### Contextual Inquiry 4 Principles
1. **Context**: Observe real tasks with real data, not hypothetical demos.
2. **Partnership**: Treat the user as the master and researcher as apprentice.
3. **Interpretation**: Validate observations live ("It looks like you copy that ID into Slack—why?").
4. **Focus**: Anchor on specific workflow friction while staying open to surprises.`,
      pitfalls: [
        'Asking users "How do you usually do X?" in a conference room elicits idealized summaries instead of actual messy workarounds',
        'Jumping in to teach shortcuts during observation destroys insight into why the UI wasn’t self-evident'
      ],
      checklist: [
        'Captures environmental artifacts (dual monitors, browser tabs, copy-paste tools, interruptions)',
        'Synthesizes observations within 24 hours via affinity diagramming'
      ]
    },
    {
      id: 'affinity-diagramming-synthesis',
      title: 'Bottom-Up Research Synthesis via Affinity Diagramming',
      subdomain: 'UX Research',
      difficulty: 'Foundational',
      summary: 'Cluster atomic research observations (one quote or behavioral note per card, tagged by participant ID) from the bottom up into emergent themes so product insights come from real patterns rather than confirmation bias.',
      standards: ['KJ Method / Affinity Diagramming'],
      tags: ['affinity-diagram', 'research-synthesis', 'qualitative', 'patterns'],
      reference: 'https://www.nngroup.com/articles/affinity-diagram/',
      lang: 'markdown',
      code: `### Atomic Note Rule
- Tag each observation with participant ID (e.g., \`[P4]\`) to check breadth vs single-user vocal bias.
- Write first-person theme headers ("I can't tell if my filter is still active") rather than vague labels ("Filters").`,
      pitfalls: [
        'Pre-creating buckets before sorting forces observations into pre-existing team assumptions',
        'Giving equal weight to 1 passionate participant’s 8 notes versus 6 separate participants hitting the same blocker'
      ],
      checklist: [
        'Every observation traces back to a participant ID',
        'Theme titles capture actionable user pain or insight rather than one-word topics'
      ]
    },
    {
      id: 'diary-studies-longitudinal-ux',
      title: 'Longitudinal Habit & Context Research via Diary Studies',
      subdomain: 'UX Research',
      difficulty: 'Advanced',
      summary: 'Capture multi-day or multi-week behaviors—such as onboarding ramp-up, notification fatigue, or recurring workflows—using lightweight 2-minute daily prompts plus a wrap-up interview.',
      standards: ['NN/g Diary Studies Methodology'],
      tags: ['diary-studies', 'longitudinal', 'onboarding', 'retention'],
      reference: 'https://www.nngroup.com/articles/diary-studies/',
      lang: 'markdown',
      code: `### Low-Friction Daily Snippet Prompt (<= 2 min)
1. What triggered you to open the app today?
2. Screenshot of one smooth moment or one frustrating friction point.
3. One sentence: what happened next?`,
      pitfalls: [
        'Sending 15-question daily surveys causes 70%+ participant dropout by Day 3',
        'Omitting a debrief interview misses rich explanations behind terse mobile diary entries'
      ],
      checklist: [
        'Caps daily entry effort under 2 minutes with mobile photo/screenshot upload',
        'Sends gentle reminders and conducts a brief debrief interview on completion'
      ]
    },
    {
      id: 'ab-testing-ux-guardrail-metrics',
      title: 'Rigorous UX A/B Experimentation & Guardrail Metrics',
      subdomain: 'UX Metrics',
      difficulty: 'Advanced',
      summary: 'Pair every primary conversion metric in an A/B UI experiment with statistical power pre-registration and explicit UX Guardrail Metrics (error rate, undo rate, page latency, support tickets, 30-day churn) so short-term click tricks never degrade trust.',
      standards: ['Controlled Online Experiments (Kohavi, Tang, Xu)'],
      tags: ['ab-testing', 'experimentation', 'guardrails', 'statistics'],
      reference: 'https://www.nngroup.com/articles/ab-testing-usability-engineering/',
      lang: 'ts',
      code: `export interface ExperimentSpec {
  hypothesis: string;
  primaryMetric: string;
  guardrails: string[]; // e.g., ['INP p75 <= 200ms', 'Cancel/Undo rate <= baseline', 'Zero a11y regressions']
  minSamplePerVariant: number;
  minDurationDays: number; // >= 7-14 days to cover weekday/weekend cycles
}`,
      pitfalls: [
        'Peeking at p-values daily and stopping the test the first morning `p < 0.05` inflates false-positive rates above 25%',
        'Celebrating a +8% click increase caused by a confusing button label that immediately spikes Back-button bounces'
      ],
      checklist: [
        'Pre-commits sample size, minimum 1–2 full weekly cycles, and guardrail metrics before launch',
        'Never ships a variant that regresses Core Web Vitals, accessibility, or user retention'
      ]
    },
    {
      id: 'ux-microcopy-voice-tone-matrix',
      title: 'Contextual UX Microcopy & Voice-vs-Tone Calibration',
      subdomain: 'Content Design',
      difficulty: 'Foundational',
      summary: 'Keep brand Voice constant (e.g., clear, expert, respectful) while adapting Tone to the user’s emotional state—warm on onboarding, brisk in power tools, calm and zero-blame during destructive warnings or outages.',
      standards: ['NN/g Tone of Voice Dimensions', 'Content Design Principles'],
      tags: ['ux-writing', 'microcopy', 'voice-and-tone', 'content-design'],
      reference: 'https://www.nngroup.com/articles/tone-of-voice-dimensions/',
      lang: 'markdown',
      code: `### Tone Calibration Examples
- **Success**: "Saved. 141 skills validated with zero warnings."
- **Destructive Confirm**: "Delete API token \`prod_live_8a\`? Active requests using it will fail immediately."
- **Outage / Error**: "We couldn't save your changes because the connection dropped. Your draft is still here—try saving again."`,
      pitfalls: [
        'Using cutesy jokes ("Oopsie! Gremlins ate your billing invoice!") when users experience payment errors or data loss destroys trust',
        'Writing robotic HTTP jargon ("Error 422 Unprocessable Entity") instead of plain human guidance'
      ],
      checklist: [
        'Drops playful humor completely inside error, billing, security, and deletion flows',
        'Uses active voice, second-person clarity, and zero blame'
      ]
    },
    {
      id: 'error-message-anatomy-what-why-fix',
      title: 'Actionable Error Message Anatomy (What Happened + Why + How to Fix)',
      subdomain: 'Content Design',
      difficulty: 'Foundational',
      summary: 'Craft every inline validation and system error message with three concise parts: plain-language statement of what went wrong, specific cause when helpful, and the exact next step to recover without losing entered data.',
      standards: ['NN/g Error-Message Guidelines', 'WCAG 2.2 SC 3.3.3'],
      tags: ['error-messages', 'ux-writing', 'recovery', 'forms'],
      reference: 'https://www.nngroup.com/articles/error-message-guidelines/',
      lang: 'markdown',
      code: `- **Weak**: "Invalid input."
- **Strong**: "Skill ID must use lowercase letters, numbers, and hyphens only (for example, \`stripe-webhooks\`)."`,
      pitfalls: [
        'Saying "Something went wrong" with no retry button, cause, or support code leaves users completely stuck',
        'Blaming the user ("You entered an invalid date") instead of stating the expected format neutrally'
      ],
      checklist: [
        'Every error explains how to resolve it in <= 2 scannable sentences',
        'Preserves all user-entered form data so they never re-type from scratch'
      ]
    },
    {
      id: 'button-verb-specificity',
      title: 'Unambiguous Action Verbs on Buttons & Confirmation Dialogs',
      subdomain: 'Content Design',
      difficulty: 'Foundational',
      summary: 'Label primary and destructive buttons with specific `Verb + Object` pairs ("Delete Webhook", "Discard Draft", "Keep Editing") rather than vague `"OK"` / `"Yes"` / `"Cancel"` pairs that trigger accidental clicks.',
      standards: ['Apple HIG Buttons', 'NN/g Confirmation Dialogs'],
      tags: ['button-copy', 'microcopy', 'confirmations', 'ux-writing'],
      reference: 'https://www.nngroup.com/articles/confirmation-dialog/',
      lang: 'tsx',
      code: `<div className="flex justify-end gap-3">
  <button type="button" onClick={onCancel}>Keep Editing</button>
  <button type="button" onClick={onConfirm} className="bg-rose-600 text-white px-4 py-2 rounded-lg">
    Discard Unsaved Changes
  </button>
</div>`,
      pitfalls: [
        'Presenting "Cancel subscription? [Cancel] [OK]" leaves users guessing whether "Cancel" cancels the subscription or cancels the modal!',
        'Writing 7-word sentences inside buttons wraps awkwardly on mobile screens'
      ],
      checklist: [
        'Zero `"OK"` / `"Yes"` / `"Submit"` generic buttons in destructive or branching dialogs',
        'Keep button labels concise (1–3 words, `Verb` or `Verb + Noun`)'
      ]
    },
    {
      id: 'empty-state-content-strategy',
      title: 'Productive Empty States (First-Run, Cleared, & Zero-Search)',
      subdomain: 'Content Design',
      difficulty: 'Foundational',
      summary: 'Tailor empty states to their exact cause: First-Run inspires with a template or quick-start CTA, Zero-Search echoes the query and offers one-click "Reset Filters", and Inbox-Zero celebrates completion without clutter.',
      standards: ['Material 3 Empty States', 'NN/g Empty States'],
      tags: ['empty-states', 'zero-results', 'onboarding', 'ux-writing'],
      reference: 'https://www.nngroup.com/articles/empty-state-interface-design/',
      lang: 'tsx',
      code: `export function ZeroResultsState({ query, onReset }: { query: string; onReset: () => void }) {
  return (
    <div className="text-center py-12 px-4 rounded-xl border border-slate-800 bg-slate-900/40">
      <p className="text-base font-semibold text-white">No skills match &ldquo;{query}&rdquo;</p>
      <p className="text-sm text-slate-400 mt-1">Try broader keywords or clear active domain and difficulty filters.</p>
      <button type="button" onClick={onReset} className="mt-4 px-4 py-2 rounded-lg bg-sky-500 text-slate-950 font-semibold text-sm">
        Reset all filters
      </button>
    </div>
  );
}`,
      pitfalls: [
        'Showing a blank table header with nothing underneath makes users think the page is still loading or broken',
        'Displaying a "Reset Filters" empty state without wiring an actual one-click clear button'
      ],
      checklist: [
        'Distinguishes First-Run empty states from Zero-Filter-Match empty states',
        'Always includes a clear primary next action (Create, Import, or Reset Filters)'
      ]
    },
    {
      id: 'plain-language-scannable-formatting',
      title: 'Inverted-Pyramid Scannable Content & Plain-Language Discipline',
      subdomain: 'Content Design',
      difficulty: 'Foundational',
      summary: 'Front-load the key takeaway in the first sentence of every paragraph and section heading (Inverted Pyramid), keep paragraphs to 2–3 lines, and prefer short concrete words so scanning users absorb meaning in seconds.',
      standards: ['PlainLanguage.gov Guidelines', 'NN/g How Users Read on the Web'],
      tags: ['plain-language', 'scannability', 'inverted-pyramid', 'content-design'],
      reference: 'https://www.nngroup.com/articles/how-users-read-on-the-web/',
      lang: 'markdown',
      code: `### Front-Loaded Heading Example
- **Weak**: "Information About How Our System Validates Schemas"
- **Strong**: "Schema Validation Rules (Zero Errors Required)"`,
      pitfalls: [
        'Burying a critical warning ("This action permanently revokes keys") at the end of a 6-line paragraph ensures 80% of skimmers miss it',
        'Starting 5 consecutive bullet items with the same filler phrase ("Allows you to...") slows scanning'
      ],
      checklist: [
        'First 2–3 words of headings and links carry the core distinguishing topic',
        'Bold highlights scannable lead-ins selectively rather than emphasizing whole paragraphs'
      ]
    },
    {
      id: 'ethical-ux-anti-dark-patterns',
      title: 'Ethical Design Audit & Anti-Dark-Pattern Verification',
      subdomain: 'Ethical & Inclusive UX',
      difficulty: 'Foundational',
      summary: 'Eliminate deceptive UX patterns—confirmshaming ("No, I hate saving money"), hidden unsubscribe/cancel labyrinths (Roach Motel), pre-checked marketing opt-ins, drip pricing, and fake urgency timers—to build durable user trust and legal compliance.',
      standards: ['Deceptive Design Taxonomy (Harry Brignull)', 'EU DSA / FTC Click-to-Cancel'],
      tags: ['ethical-design', 'anti-dark-patterns', 'trust', 'compliance'],
      reference: 'https://www.deceptive.design/',
      lang: 'markdown',
      code: `### Anti-Dark-Pattern Pre-Release Checklist
- [ ] Unsubscribing or canceling takes the same or fewer clicks as signing up.
- [ ] All optional marketing/tracking checkboxes default to unchecked.
- [ ] Decline buttons use respectful neutral language ("Not now", "Keep free plan").
- [ ] Total price including mandatory fees is visible upfront.`,
      pitfalls: [
        'Making the "Accept All Cookies" button bright solid primary while hiding "Reject Non-Essential" inside 3 nested toggles violates regulatory guidelines and erodes trust',
        'Pre-checking add-on insurance or newsletter boxes during checkout'
      ],
      checklist: [
        'Symmetrical visual weight and click depth between opt-in and opt-out choices',
        'Zero fake countdown timers, fabricated scarcity badges, or confirmshaming copy'
      ]
    },
    {
      id: 'inclusive-persona-spectrums',
      title: 'Inclusive Design Using Ability Spectrums (Permanent, Temporary, Situational)',
      subdomain: 'Ethical & Inclusive UX',
      difficulty: 'Foundational',
      summary: 'Design for situational and temporary constraints alongside permanent disabilities (e.g., one-handed parent holding a baby + arm injury + one-arm amputee; bright sunlight glare + low vision) following Microsoft’s Inclusive Design methodology.',
      standards: ['Microsoft Inclusive Design Toolkit'],
      tags: ['inclusive-design', 'persona-spectrum', 'accessibility', 'empathy'],
      reference: 'https://inclusive.microsoft.design/',
      lang: 'markdown',
      code: `### Persona Spectrum Example (Touch & Vision)
- **Permanent**: One arm / Low vision / Deaf
- **Temporary**: Arm in cast / Dilated pupils / Ear infection
- **Situational**: Holding coffee on train / Outdoors in direct sunlight / Loud cafe`,
      pitfalls: [
        'Treating accessibility as an edge case for "1% of users" ignores that 100% of users experience situational glare, noisy spaces, or one-handed mobile use daily',
        'Building static marketing personas focused on age/hobbies instead of real environmental & ability constraints'
      ],
      checklist: [
        'Verifies legibility in high glare, one-handed mobile reach, and mute/captioned playback',
        'Designs captions, keyboard shortcuts, and high-contrast tokens as core product features'
      ]
    },
    {
      id: 'vpat-acr-accessibility-documentation',
      title: 'Enterprise Accessibility Conformance Reporting (VPAT 2.5 / ACR)',
      subdomain: 'Ethical & Inclusive UX',
      difficulty: 'Advanced',
      summary: 'Maintain an honest, evidence-backed Accessibility Conformance Report (ACR) using the ITI VPAT 2.5 WCAG template detailing Supports / Partially Supports / Does Not Support per WCAG 2.2 AA criterion with remediation timelines.',
      standards: ['ITI VPAT 2.5 (WCAG 2.2 / Section 508 / EN 301 549)'],
      tags: ['vpat', 'acr', 'wcag-compliance', 'enterprise'],
      reference: 'https://www.itic.org/policy/accessibility/vpat',
      lang: 'markdown',
      code: `| Criterion | Conformance Level | Remarks & Explanations |
|---|---|---|
| 2.1.1 Keyboard (A) | Supports | All catalog filters, modals, and search shortcuts operate fully via keyboard. |
| 2.4.11 Focus Not Obscured (AA) | Supports | Sticky header uses \`scroll-padding-top: 5rem\` and focus rings remain unobstructed. |`,
      pitfalls: [
        'Claiming "100% Supports" based purely on an automated Lighthouse score—automated tools only catch ~30–40% of WCAG issues; manual keyboard + screen-reader testing is mandatory',
        'Publishing a stale 3-year-old VPAT that no longer reflects current application views'
      ],
      checklist: [
        'Combines automated axe-core audits with manual keyboard, zoom (200%/400%), and VoiceOver/NVDA testing',
        'Updates the ACR whenever major UI architecture changes ship'
      ]
    },
    {
      id: 'content-inventory-ia-audit',
      title: 'Content Inventory & ROT (Redundant, Outdated, Trivial) IA Audit',
      subdomain: 'Information Architecture',
      difficulty: 'Intermediate',
      summary: 'Catalog every page, route, skill entry, and help article with owner, freshness date, and usage metrics—pruning Redundant, Outdated, and Trivial (ROT) pages so search relevance and navigation clarity stay sharp.',
      standards: ['Information Architecture Practice (Rosenfeld & Morville)'],
      tags: ['content-audit', 'rot-analysis', 'ia', 'navigation'],
      reference: 'https://www.nngroup.com/articles/content-inventory-spreadsheets/',
      lang: 'ts',
      code: `export interface ContentAuditRow {
  path: string;
  owner: string;
  lastVerified: string;
  disposition: 'keep' | 'update' | 'merge' | 'archive';
  rotFlag?: 'redundant' | 'outdated' | 'trivial';
}`,
      pitfalls: [
        'Continuously adding new docs and tabs without ever archiving outdated ones degrades internal search precision',
        'Deleting old URLs without 301 redirects or helpful fallbacks breaks external bookmarks'
      ],
      checklist: [
        'Identifies duplicate or overlapping catalog entries and consolidates them cleanly',
        'Assigns clear ownership and review cadence for living documentation'
      ]
    },
    {
      id: 'faceted-navigation-taxonomy-design',
      title: 'Orthogonal Faceted Search & Filter Taxonomy Design',
      subdomain: 'Information Architecture',
      difficulty: 'Intermediate',
      summary: 'Structure multi-dimensional catalogs (such as 500+ skills) using mutually exclusive, collectively exhaustive (MECE) primary Domains paired with orthogonal secondary facets (Subdomain, Difficulty, Standard) and live result counts.',
      standards: ['Baymard Faceted Filtering Guidelines', 'NN/g Filters vs Facets'],
      tags: ['faceted-search', 'filtering', 'taxonomy', 'catalog-ux'],
      reference: 'https://www.nngroup.com/articles/filters-vs-facets/',
      lang: 'ts',
      code: `// Orthogonal dimensions compose cleanly via AND across facets, OR within a facet:
// Domain (1 of 8) AND Subdomain (contextual) AND Difficulty (Foundational|Intermediate|Advanced) AND Search Query`,
      pitfalls: [
        'Mixing orthogonal attributes (like "Advanced" and "CSS Grid" and "WCAG") into one flat category dropdown forces impossible categorization choices',
        'Hiding active filter chips or forgetting a one-click "Clear all filters" control traps users in 0-result views'
      ],
      checklist: [
        'Displays live item counts per primary domain and clear "Showing X of Y" feedback',
        'Resets pagination cleanly whenever any filter or search token changes'
      ]
    },
    {
      id: 'progressive-onboarding-time-to-value',
      title: 'Activation-Focused Onboarding & Time-to-First-Value (TTFV)',
      subdomain: 'Product UX',
      difficulty: 'Intermediate',
      summary: 'Replace 6-slide blocking feature carousels (which ~80% of users dismiss unread) with immediate access to real interactive templates, sample data, and a dismissible 3-step contextual checklist leading to the first "Aha!" moment.',
      standards: ['NN/g Mobile & Web Onboarding Guidelines'],
      tags: ['onboarding', 'ttfv', 'activation', 'checklists'],
      reference: 'https://www.nngroup.com/articles/onboarding-tutorials/',
      lang: 'markdown',
      code: `### High-Activation Onboarding Blueprint
1. Land user directly in a functional workspace with 1 realistic sample preset loaded.
2. Provide a single clear first action (e.g., Inspect or Copy a verified skill in < 10 seconds).
3. Defer secondary configuration (team invites, advanced settings) until after first value.`,
      pitfalls: [
        'Forcing an unskippable 9-step tooltip coachmark tour before letting users click anything spikes Day-0 abandonment',
        'Asking for 12 profile questions before demonstrating product value'
      ],
      checklist: [
        'Users can experience core product value within 30 seconds of landing',
        'All onboarding tips are non-blocking and permanently dismissible'
      ]
    },
    {
      id: 'cross-platform-parity-guidelines',
      title: 'Platform-Idiomatic Cross-Platform UX Parity (Web, iOS, Android)',
      subdomain: 'Design Systems',
      difficulty: 'Intermediate',
      summary: 'Keep brand tokens, terminology, and core capabilities consistent across Web, iOS, and Android while respecting native platform idioms (iOS swipe-back & bottom tabs, Android Predictive Back & Material surfaces, Web keyboard shortcuts & URLs).',
      standards: ['Apple HIG', 'Material Design 3', 'W3C Web Standards'],
      tags: ['cross-platform', 'hig', 'material-3', 'platform-idioms'],
      reference: 'https://developer.apple.com/design/human-interface-guidelines/',
      lang: 'markdown',
      code: `### Share vs Adapt Matrix
- **Share 100%**: Semantic token intent, information architecture, copy vocabulary, data schemas.
- **Adapt per Platform**: Navigation transitions, native date/share pickers, keyboard shortcuts (Cmd vs Ctrl), touch target norms.`,
      pitfalls: [
        'Porting iOS-only visual chrome verbatim onto Desktop Web (e.g., non-scrollable fake mobile navbars on 1440px monitors) feels foreign and wastes screen space',
        'Displaying `⌘K` on Windows/Linux machines instead of detecting `Ctrl+K`'
      ],
      checklist: [
        'Detects macOS vs Windows/Linux to display accurate `⌘` vs `Ctrl` keyboard shortcut hints',
        'Uses native browser/OS pickers and share sheets where idiomatic'
      ]
    },
    {
      id: 'design-critique-structured-protocol',
      title: 'Objective, Goal-Anchored Design Critique Facilitation',
      subdomain: 'Design Ops',
      difficulty: 'Foundational',
      summary: 'Run productive 20-minute design critiques by stating the user goal, constraints, and stage (early wireframe vs final polish) upfront—framing feedback as observable questions ("How will a first-time user know this card is clickable?") rather than personal taste.',
      standards: ['NN/g Design Critiques Best Practices'],
      tags: ['design-critique', 'collaboration', 'design-ops', 'feedback'],
      reference: 'https://www.nngroup.com/articles/design-critiques/',
      lang: 'markdown',
      code: `### Critique Framing (2 minutes by Presenter)
1. **User & Goal**: Who is this for and what job are they completing?
2. **Stage**: Low-fi flow (critique structure only) vs High-fi (critique contrast, states, copy).
3. **Specific Questions**: "Is the hierarchy between API Skills and UI/UX Skills immediately clear?"`,
      pitfalls: [
        'Turning a critique into a live "solutioning" session ("Make that button orange and 4px bigger") instead of surfacing the underlying user problem',
        'Critiquing pixel spacing during an early information-architecture wireframe review'
      ],
      checklist: [
        'Presenter states fidelity stage and target user goal before showing screens',
        'Feedback ties directly to usability heuristics, accessibility, or product goals'
      ]
    },
    {
      id: 'guerrilla-usability-testing',
      title: 'Rapid 15-Minute Guerrilla Usability Validation',
      subdomain: 'Usability Testing',
      difficulty: 'Foundational',
      summary: 'Validate early flow assumptions and copy clarity in 1 day by running 5 brief, 10–15 minute intercept sessions on clickable prototypes with 2–3 core tasks—fixing glaring issues before writing production code.',
      standards: ['Steve Krug — Rocket Surgery Made Easy'],
      tags: ['guerrilla-testing', 'rapid-validation', 'prototypes', 'lean-ux'],
      reference: 'https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/',
      lang: 'markdown',
      code: `### Rapid 1-Day Loop
- **Morning**: Prepare 3 focused tasks on staging URL or clickable prototype.
- **Midday**: Run 5 short 15-minute sessions (observe silently, take timestamped notes).
- **Afternoon**: Debrief top 3 severity blockers with engineering and patch immediately.`,
      pitfalls: [
        'Using random general-public coffee-shop testers to evaluate specialized developer tools or medical dashboards requiring domain knowledge',
        'Waiting until a 3-month feature is fully built before showing it to a single user'
      ],
      checklist: [
        'Matches participant domain literacy when testing specialized technical workflows',
        'Converts top 3 observed blockers into immediate follow-up fixes'
      ]
    },
    {
      id: 'empathy-mapping-alignment',
      title: 'Shared Team Alignment via Evidence-Based Empathy Maps',
      subdomain: 'UX Research',
      difficulty: 'Foundational',
      summary: 'Synthesize interview transcripts into four concrete quadrants—Says (direct quotes), Thinks (inner worries/goals), Does (observed behaviors), and Feels (emotional highs/frustrations)—to align design, product, and engineering on user reality.',
      standards: ['NN/g Empathy Mapping Guide'],
      tags: ['empathy-map', 'research-synthesis', 'alignment', 'ux-research'],
      reference: 'https://www.nngroup.com/articles/empathy-mapping/',
      lang: 'markdown',
      code: `### 4 Quadrants Grounded in Real Sessions
- **Says**: "I just want a copy-paste example that doesn't hallucinate deprecated flags."
- **Does**: Opens 3 tabs comparing docs, GitHub issues, and package.json versions.
- **Thinks**: "Will this break production auth if I trust it?"
- **Feels**: Cautious -> Relieved when seeing verified schema checks + pitfalls.`,
      pitfalls: [
        'Filling in empathy maps from pure team imagination ("assumption mapping") without labeling hypotheses vs interview evidence',
        'Ignoring contradictions between what a user *Says* and what they actually *Do*'
      ],
      checklist: [
        'Highlights Says-vs-Does contradictions as prime research insights',
        'Clearly distinguishes verified quotes from team assumptions needing validation'
      ]
    },
    {
      id: 'information-scent-link-clarity',
      title: 'High Information Scent in Navigation & Card Summaries',
      subdomain: 'Information Architecture',
      difficulty: 'Foundational',
      summary: 'Give every link, navigation tab, and catalog card clear "information scent"—specific nouns, domain tags, and concrete outcome summaries—so users accurately predict what lies behind a click before committing.',
      standards: ['Information Foraging Theory (Pirolli & Card)', 'NN/g Information Scent'],
      tags: ['information-scent', 'navigation', 'links', 'discoverability'],
      reference: 'https://www.nngroup.com/articles/information-scent/',
      lang: 'markdown',
      code: `### High vs Low Information Scent
- **Low Scent**: "Learn more", "Explore", "Tools", "Resources"
- **High Scent**: "Inspect WCAG 2.2 Focus Ring Checklist", "UI/UX Skills (500+)", "Knowledge Graph"`,
      pitfalls: [
        'Grouping unrelated features under vague catch-all tabs like "More", "Hub", or "Resources" kills discoverability',
        'Using clever brand-invented jargon in primary navigation instead of familiar industry terms'
      ],
      checklist: [
        'Every link and tab label clearly predicts its destination content without needing a tooltip',
        'Avoids generic `"Click here"` or `"Learn more"` anchor text'
      ]
    },
    {
      id: 'progressive-disclosure-complexity-budgeting',
      title: 'Progressive Disclosure & Complexity Budgeting (80/20 Rule)',
      subdomain: 'Interaction Architecture',
      difficulty: 'Foundational',
      summary: 'Keep primary screens focused on the 20% of controls used 80% of the time, moving secondary filters, advanced config flags, and raw JSON inspectors cleanly into expandable disclosures, secondary tabs, or detail modals.',
      standards: ['NN/g Progressive Disclosure'],
      tags: ['progressive-disclosure', 'cognitive-load', 'simplicity', 'information-hierarchy'],
      reference: 'https://www.nngroup.com/articles/progressive-disclosure/',
      lang: 'markdown',
      code: `### Two-Level Disclosure Limit
- **Level 1 (Card Surface)**: Title, 1-line summary, domain/difficulty metadata, Copy + Inspect actions.
- **Level 2 (Detail Modal)**: Full SKILL.md code snippet, Pitfalls, Verification Checklist, Reference link.
- Avoid burying essential actions 3+ nested disclosures deep.`,
      pitfalls: [
        'Hiding primary actions inside overflow `...` menus just to make a screenshot look "minimalist" increases interaction cost and hides core features',
        'Creating 4–5 nested accordion/modal layers disorients users'
      ],
      checklist: [
        'Primary tasks stay visible at Level 1; power/secondary details sit cleanly at Level 2',
        'Never exceeds 2 disclosure levels for core workflows'
      ]
    },
    {
      id: 'design-handoff-redline-completeness',
      title: 'Frictionless Design-to-Engineering Handoff Specification',
      subdomain: 'Design Ops',
      difficulty: 'Foundational',
      summary: 'Deliver complete handoff specs covering responsive behavior across 3 breakpoints (390px, 768px, 1440px), semantic tokens, truncation rules, motion durations, keyboard map, and real-world copy lengths so implementation matches intent on the first pass.',
      standards: ['Design-Dev Collaboration Best Practices'],
      tags: ['handoff', 'design-specs', 'responsive-spec', 'design-ops'],
      reference: 'https://www.nngroup.com/articles/developer-handoff/',
      lang: 'markdown',
      code: `### Handoff Readiness Gate
1. Tokenized colors, spacing, and typography (zero mystery hex codes).
2. Breakpoint stacking rules (390px / 768px / 1440px) + max-width containment.
3. Text truncation/wrapping rules + empty/loading/error states.
4. Keyboard & ARIA focus contract.`,
      pitfalls: [
        'Handing over a single static 1440px mockup populated with 3-word fake Latin names leaves engineers guessing how 80-character titles wrap on mobile',
        'Skipping a 10-minute synchronous walkthrough before engineering starts'
      ],
      checklist: [
        'Uses realistic domain content (short, typical, and long strings) in every spec',
        'Documents explicit responsive behavior and interactive state transitions'
      ]
    },
    {
      id: 'cognitive-walkthrough-learnability',
      title: 'New-User Learnability Audits via Cognitive Walkthroughs',
      subdomain: 'UX Evaluation',
      difficulty: 'Intermediate',
      summary: 'Evaluate first-time learnability step-by-step by asking 4 structured questions at every click: Will the user try to achieve this effect? Notice the control? Associate the control with the effect? Understand the feedback after acting?',
      standards: ['Cognitive Walkthrough (Wharton, Rieman, Lewis, Polson)'],
      tags: ['cognitive-walkthrough', 'learnability', 'onboarding', 'ux-evaluation'],
      reference: 'https://www.nngroup.com/articles/cognitive-walkthroughs/',
      lang: 'markdown',
      code: `### The 4 Cognitive Walkthrough Questions (Per Step)
1. **Intent**: Will the new user realistically want to take this step right now?
2. **Visibility**: Is the action control clearly visible and noticeable?
3. **Labeling**: Does the label/icon clearly match the user's goal?
4. **Feedback**: After clicking, is it unmistakable that progress occurred?`,
      pitfalls: [
        'Evaluating flows with the mindset of a power user who built the app instead of a zero-context first-time visitor',
        'Skipping Step 4 (Feedback)—many flows have visible buttons that give zero confirmation after clicking'
      ],
      checklist: [
        'Walks through the top 3 first-time user journeys click by click',
        'Fixes any step where Question 2 (Visibility) or Question 4 (Feedback) fails'
      ]
    },
    {
      id: 'ux-debt-tracking-prioritization',
      title: 'Systematic UX Debt Register & Impact-vs-Effort Triage',
      subdomain: 'Design Ops',
      difficulty: 'Intermediate',
      summary: 'Log visual inconsistencies, broken responsive breakpoints, missing focus states, and copy papercuts in a dedicated UX Debt backlog scored by User Severity × Traffic Frequency vs Fix Effort—allocating 15–20% of sprint capacity to polish.',
      standards: ['NN/g UX Debt Management'],
      tags: ['ux-debt', 'quality', 'triage', 'design-ops'],
      reference: 'https://www.nngroup.com/articles/ux-debt/',
      lang: 'ts',
      code: `export function uxDebtPriorityScore(severity1to4: number, traffic1to5: number, effortDays: number): number {
  return Number(((severity1to4 * traffic1to5) / Math.max(0.25, effortDays)).toFixed(2));
}`,
      pitfalls: [
        'Letting dozens of "minor" polish bugs accumulate silently until the product feels untrustworthy and fragile',
        'Bundling UX fixes exclusively into giant annual "redesigns" instead of continuous weekly remediation'
      ],
      checklist: [
        'Accessibility and functional blockers (Severity 3–4) are prioritized alongside P1 engineering bugs',
        'Tracks verified resolution via automated tests so fixed UX debt never regresses'
      ]
    },
    {
      id: 'search-ux-zero-result-telemetry',
      title: 'Zero-Result Search Query Analysis & Synonym Mapping',
      subdomain: 'Information Architecture',
      difficulty: 'Intermediate',
      summary: 'Analyze frequent zero-result queries and expand search indexes with natural user synonyms (e.g., mapping `"a11y"` → accessibility, `"dark mode"` → theming, `"modal"` → dialog) so users find answers using their own vocabulary.',
      standards: ['Baymard Site Search UX Guidelines'],
      tags: ['search-ux', 'synonyms', 'zero-results', 'findability'],
      reference: 'https://www.nngroup.com/articles/search-log-analysis/',
      lang: 'ts',
      code: `const SYNONYMS: Record<string, string[]> = {
  a11y: ['accessibility', 'wcag', 'aria'],
  modal: ['dialog', 'overlay', 'popover'],
  dark: ['theme', 'color-scheme', 'light-dark']
};
export function expandSearchTokens(raw: string): string[] {
  const base = raw.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return Array.from(new Set(base.flatMap((t) => [t, ...(SYNONYMS[t] ?? [])])));
}`,
      pitfalls: [
        'Matching only the exact title string causes searches for `"a11y"` or `"tab order"` to return 0 results even when 50 relevant accessibility skills exist',
        'Ignoring search query typos and pluralization'
      ],
      checklist: [
        'Indexes title, ID, summary, tags, domain, subdomain, and standards together',
        'Provides helpful suggestions or one-click filter reset on zero-result states'
      ]
    },
    {
      id: 'navigation-labeling-consistency',
      title: 'Navigation Label Consistency & Active Location Wayfinding',
      subdomain: 'Information Architecture',
      difficulty: 'Foundational',
      summary: 'Match navbar tab labels verbatim to the destination page’s `<h1>` heading and `<title>`, mark the active tab clearly with `aria-current="page"` and strong visual contrast, and keep top-level nav items to 5–7 concise single-line labels.',
      standards: ['WCAG 2.2 SC 2.4.2 & SC 2.4.8', 'NN/g Navigation Design'],
      tags: ['wayfinding', 'navigation', 'aria-current', 'page-title'],
      reference: 'https://www.nngroup.com/articles/navigation-you-are-here/',
      lang: 'tsx',
      code: `<button
  type="button"
  aria-current={active ? 'page' : undefined}
  className={\`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium \${
    active ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30' : 'text-slate-300 hover:text-white'
  }\`}
>
  {label}
</button>`,
      pitfalls: [
        'Clicking a tab labeled "Studio" and landing on a page titled "Generator v2" causes momentary disorientation',
        'Letting a top-level navbar item wrap onto two vertical lines breaks header alignment and symmetry'
      ],
      checklist: [
        'Every nav label is concise (`1–2 words`), `whitespace-nowrap`, and matches its destination heading',
        'Updates `document.title` and sets `aria-current="page"` on active view changes'
      ]
    },
    {
      id: 'data-table-ux-design-standards',
      title: 'Enterprise Data Table UX Standards (Alignment, Sorting, Density)',
      subdomain: 'Interaction Architecture',
      difficulty: 'Intermediate',
      summary: 'Left-align text columns, right-align numeric/currency columns with `tabular-nums`, keep headers sticky on scroll, display clear `aria-sort` indicators, and preserve row scannability with subtle hover highlights rather than heavy grid cages.',
      standards: ['NN/g Data Tables Design Guidelines', 'WAI-ARIA Table Pattern'],
      tags: ['data-tables', 'alignment', 'sorting', 'enterprise-ux'],
      reference: 'https://www.nngroup.com/articles/data-tables/',
      lang: 'html',
      code: `<th scope="col" aria-sort="descending" class="text-right tabular-nums px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
  <button type="button" class="inline-flex items-center gap-1 hover:text-white">Latency (ms) ↓</button>
</th>`,
      pitfalls: [
        'Center-aligning every column in a data table destroys vertical eye-scanning lines for both text and numbers',
        'Putting clickable sort handlers directly on `<th>` without an inner `<button>` makes column sorting unreachable via keyboard'
      ],
      checklist: [
        'Text left-aligned, numbers right-aligned with `tabular-nums`, headers matched to column alignment',
        'Sortable column headers use `<button>` inside `<th>` and announce `aria-sort`'
      ]
    },
    {
      id: 'form-architecture-single-column',
      title: 'High-Completion Form Layout Architecture (Single-Column & Logical Grouping)',
      subdomain: 'Interaction Architecture',
      difficulty: 'Foundational',
      summary: 'Lay out forms in a single vertical column with top-aligned persistent `<label>`s, group related inputs inside `<fieldset><legend>`, match field widths to expected input lengths (e.g., ZIP/CVV), and mark optional fields cleanly.',
      standards: ['Baymard Form Usability Benchmark', 'NN/g Web Form Design'],
      tags: ['forms', 'single-column', 'labels', 'conversion'],
      reference: 'https://www.nngroup.com/articles/web-form-design/',
      lang: 'html',
      code: `<fieldset class="space-y-4">
  <legend class="text-sm font-semibold text-white">Skill Metadata</legend>
  <div>
    <label for="skill-name" class="block text-xs font-medium text-slate-300 mb-1">Skill Name</label>
    <input id="skill-name" name="name" required class="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm" />
  </div>
</fieldset>`,
      pitfalls: [
        'Using placeholder text instead of visible `<label>` elements forces users to forget what a field expects the moment they start typing',
        'Multi-column zigzag form layouts cause users to skip fields accidentally and double completion time'
      ],
      checklist: [
        'Every input has a permanently visible associated `<label>` (never placeholder-only)',
        'Uses single-column vertical flow except tightly coupled short pairs (e.g., First/Last Name or City/State/ZIP)'
      ]
    },
    {
      id: 'notification-severity-taxonomy',
      title: 'Notification & Alert Tier Taxonomy (Inline, Banner, Toast, Modal)',
      subdomain: 'Interaction Architecture',
      difficulty: 'Intermediate',
      summary: 'Match message urgency to the exact UI surface: field-specific issues go inline next to the input, persistent system notices go in a top banner, transient non-critical confirmations use a 4s toast, and blocking destructive choices use a modal.',
      standards: ['Carbon & Material Notification Patterns'],
      tags: ['notifications', 'toasts', 'banners', 'alert-taxonomy'],
      reference: 'https://carbondesignsystem.com/patterns/notification-pattern/',
      lang: 'markdown',
      code: `### Notification Surface Matrix
- **Inline**: Field validation, card-level copy confirmation ("Copied!").
- **Toast (auto-dismiss 4–6s)**: Non-critical background completion ("Filter reset", "Saved"). Never put critical multi-step errors in auto-dismissing toasts.
- **Persistent Banner**: Offline mode, quota warning, deprecated version.
- **Modal Dialog**: Irreversible deletion or session expiration requiring explicit action.`,
      pitfalls: [
        'Putting a complex 3-sentence API error inside a toast that vanishes after 3 seconds prevents users from reading or copying the error',
        'Interrupting routine save confirmations with a blocking modal dialog'
      ],
      checklist: [
        'Critical errors persist until fixed or explicitly dismissed by the user',
        'Auto-dismissing toasts pause timer on hover/focus and never hold essential actions'
      ]
    },
    {
      id: 'destructive-action-safety-tiers',
      title: 'Proportionate Destructive Action Friction (Undo vs Confirm vs Type-to-Delete)',
      subdomain: 'Interaction Architecture',
      difficulty: 'Intermediate',
      summary: 'Calibrate friction strictly to blast radius: low-impact reversible actions use immediate Undo toast (no modal), medium deletions use a clear verb-specific confirm dialog, and catastrophic permanent actions (deleting a workspace/database) require typing the resource name.',
      standards: ['NN/g Confirmation Dialogs & Undo'],
      tags: ['destructive-actions', 'undo', 'confirmation', 'safety'],
      reference: 'https://www.nngroup.com/articles/confirmation-dialog/',
      lang: 'markdown',
      code: `### Destructive Friction Tiers
1. **Low Blast Radius (Archive / Remove Tag)**: Execute immediately + 6s Undo toast.
2. **Medium Blast Radius (Delete Draft / Revoke Key)**: Single modal with explicit verb ("Revoke Key") and secondary default focus.
3. **High Blast Radius (Delete Production Org)**: Typed name match (\`type "acme-prod"\`) + impact summary.`,
      pitfalls: [
        'Putting a "Are you sure?" modal on every minor click trains users into muscle-memory clicking "Yes" without reading (habituation)',
        'Auto-focusing the red "Delete Forever" button inside a confirmation modal lets an accidental Enter press destroy data'
      ],
      checklist: [
        'Default focus in destructive modals lands on the safe Cancel/Close button, never Delete',
        'Reversible actions favor instant execution + Undo over nagging dialogs'
      ]
    },
    {
      id: 'icon-plus-label-discoverability',
      title: 'Icon + Text Label Pairing for Navigation & Primary Actions',
      subdomain: 'Content Design',
      difficulty: 'Foundational',
      summary: 'Pair UI icons with concise visible text labels for navigation tabs, filter controls, and domain-specific tools—reserving icon-only buttons strictly for universally recognized symbols (`X` Close, Magnifying Glass Search, Copy) with explicit `aria-label` and tooltips.',
      standards: ['NN/g Icon Usability Research'],
      tags: ['icons', 'labels', 'discoverability', 'usability'],
      reference: 'https://www.nngroup.com/articles/icon-usability/',
      lang: 'tsx',
      code: `<button type="button" aria-label="Close modal" title="Close (Esc)" onClick={onClose} className="p-2 rounded-lg text-slate-400 hover:text-white">
  <X className="w-5 h-5" aria-hidden="true" />
</button>`,
      pitfalls: [
        'Using abstract custom icons alone (sparkles, hexagons, gears, sliders) in top toolbars forces users to hover every icon to guess what it does—and fails completely on touchscreens',
        'Omitting `aria-label` on icon-only close/copy buttons leaves screen readers announcing an empty "button"'
      ],
      checklist: [
        'All primary navigation and domain actions display visible text alongside icons',
        'Every icon-only button has an explicit `aria-label` and `aria-hidden="true"` on the inner SVG'
      ]
    },
    {
      id: 'loading-feedback-doherty-thresholds',
      title: 'Perceived Performance Thresholds (100ms / 400ms / 1s / 10s)',
      subdomain: 'Interaction Architecture',
      difficulty: 'Foundational',
      summary: 'Align loading feedback to human perception timing (Nielsen & Doherty Threshold): `< 100ms` feels instant (show no spinner), `100ms–400ms` hold or show subtle inline state, `> 400ms` display layout-matched skeletons, and `> 5s` show determinate progress plus a Cancel control.',
      standards: ['NN/g Response Time Limits', 'Doherty Threshold'],
      tags: ['perceived-performance', 'response-times', 'skeletons', 'doherty-threshold'],
      reference: 'https://www.nngroup.com/articles/response-times-3-important-limits/',
      lang: 'ts',
      code: `// Delay spinner appearance by 200ms so fast responses (<200ms) never flash a jarring loader
export function useDelayedLoading(loading: boolean, delayMs = 200): boolean {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!loading) { setVisible(false); return; }
    const id = setTimeout(() => setVisible(true), delayMs);
    return () => clearTimeout(id);
  }, [loading, delayMs]);
  return visible;
}`,
      pitfalls: [
        'Flashing a full-screen spinner for 60ms on cached local fetches makes a fast app *feel* slower than showing nothing',
        'Showing an endless looping spinner for a 30-second export without progress percentage or cancel option'
      ],
      checklist: [
        'Delays spinners ~150–250ms to prevent flicker on fast responses',
        'Long operations (`> 5s`) provide progress updates and cancellation'
      ]
    },
    {
      id: 'design-token-documentation-adoption',
      title: 'Self-Service Design Token Reference & Live Search',
      subdomain: 'Design Systems',
      difficulty: 'Foundational',
      summary: 'Publish an interactive token reference showing each semantic token’s live swatch, computed value, contrast ratio, and usage "Do / Don’t" notes so engineers pick the right token in seconds without digging through raw CSS files.',
      standards: ['Design Systems Documentation Best Practices'],
      tags: ['token-docs', 'adoption', 'developer-experience', 'design-systems'],
      reference: 'https://designsystems.surf/',
      lang: 'ts',
      code: `export interface TokenDocEntry {
  cssVar: string;
  tier: 'semantic' | 'component';
  usage: string;
  pairedForeground?: string;
  wcagContrast?: string;
}`,
      pitfalls: [
        'Listing 400 uncategorized CSS variables alphabetically without usage guidance causes engineers to pick the first color that "looks close"',
        'Omitting paired foreground/background contrast annotations'
      ],
      checklist: [
        'Groups tokens by intent (Surfaces, Text, Borders, Interactive Accents, Status)',
        'Shows one-click copy for each CSS variable name'
      ]
    },
    {
      id: 'ux-benchmark-competitive-teardown',
      title: 'Criteria-Based Competitive UX Teardown & Gap Matrix',
      subdomain: 'UX Research',
      difficulty: 'Intermediate',
      summary: 'Benchmark 3–5 competing products across concrete, task-driven UX criteria (Onboarding TTFV, Search Speed, Keyboard Ergonomics, Mobile Accessibility, Error Clarity) with annotated screenshots to uncover genuine product differentiation rather than copying surface aesthetics.',
      standards: ['NN/g Competitive Usability Evaluations'],
      tags: ['competitive-analysis', 'benchmarking', 'ux-strategy', 'teardown'],
      reference: 'https://www.nngroup.com/articles/competitive-usability-evaluations/',
      lang: 'markdown',
      code: `| Criterion | Our Product | Benchmark A | Benchmark B | Differentiation Gap |
|---|---|---|---|---|
| Cmd+K Unified Search | < 1ms client + keyboard nav | Mouse-only | Delayed 400ms | Keep instant keyboard-first speed |
| Skill Verification | Schema + 0-warning validator | Unverified markdown | Partial lint | Surface verified badge + pitfalls |`,
      pitfalls: [
        'Copying a market leader’s UI pattern blindly often copies their legacy UX debt along with it',
        'Evaluating only marketing homepages instead of signing up and testing real end-to-end workflows'
      ],
      checklist: [
        'Evaluates hands-on end-to-end user tasks across both desktop and mobile',
        'Separates table-stakes expectations from genuine differentiators'
      ]
    },
    {
      id: 'localization-ux-content-readiness',
      title: 'Localization-Ready UX Copy & Plurals (`ICU MessageFormat` Discipline)',
      subdomain: 'Content Design',
      difficulty: 'Intermediate',
      summary: 'Never concatenate translated sentence fragments or hardcode English `count === 1 ? "" : "s"` plural logic—structure UX copy as complete self-contained strings supporting variable word order, gender/plural rules, and 35% German/French text expansion.',
      standards: ['Unicode CLDR Plural Rules', 'W3C Internationalization Best Practices'],
      tags: ['l10n', 'i18n', 'plurals', 'content-design'],
      reference: 'https://www.w3.org/International/questions/qa-personal-names',
      lang: 'ts',
      code: `// Uses Intl.PluralRules cleanly across locales rather than hardcoded English + "s"
const pr = new Intl.PluralRules('en-US');
export function formatSkillCount(count: number): string {
  const forms: Record<string, string> = { one: \`\${count} skill\`, other: \`\${count} skills\` };
  return forms[pr.select(count)] ?? forms.other;
}`,
      pitfalls: [
        'Building strings via `"Showing " + count + " of " + total + " results"` breaks languages like Japanese or German where verb and noun positions invert',
        'Assuming fixed 80px pill widths fit translated words (English `"Edit"` is 4 chars; German `"Bearbeiten"` is 10 chars)'
      ],
      checklist: [
        'Zero concatenated mid-sentence strings in UI copy',
        'Buttons and navigation tabs accommodate +35% horizontal text expansion cleanly'
      ]
    },
    {
      id: 'usability-research-repository-atomic',
      title: 'Searchable Atomic UX Research Repository (Evidence → Insight → Decision)',
      subdomain: 'Design Ops',
      difficulty: 'Intermediate',
      summary: 'Organize usability findings into tagged, searchable atomic insights linking raw video/quote Evidence → synthesized Insight → product Decision so new engineers and designers never repeat forgotten research.',
      standards: ['Atomic UX Research (Daniel Pidcock)'],
      tags: ['research-ops', 'atomic-research', 'insights', 'knowledge-management'],
      reference: 'https://www.nngroup.com/articles/research-repositories/',
      lang: 'ts',
      code: `export interface AtomicInsight {
  id: string;
  date: string;
  evidence: string[];   // Participant quotes / metrics
  insight: string;      // Synthesized behavioral pattern
  decision: string;     // Shipped UI change or backlog ticket
  tags: string[];       // e.g., ['search', 'mobile', 'onboarding']
}`,
      pitfalls: [
        'Burying usability findings inside 60-slide PDF decks in private folders guarantees nobody reads them 2 weeks later',
        'Recording insights without timestamps so teams keep citing findings from an interface redesigned 2 years ago'
      ],
      checklist: [
        'Tags insights by feature area, user segment, and date',
        'Links every insight to the product decision or follow-up check it drove'
      ]
    },
    {
      id: 'privacy-by-design-permission-priming',
      title: 'Contextual Permission Priming & Privacy-Respecting Prompts',
      subdomain: 'Ethical & Inclusive UX',
      difficulty: 'Foundational',
      summary: 'Never fire OS browser permission prompts (Notifications, Geolocation, Clipboard, Camera) on initial page load—wait until the user initiates a relevant action, explain the clear user benefit first, and respect "Not now" gracefully.',
      standards: ['Chrome Permissions UX Guidelines', 'Apple HIG Requesting Permission'],
      tags: ['permissions', 'privacy-ux', 'notifications', 'trust'],
      reference: 'https://web.dev/articles/permission-ux',
      lang: 'markdown',
      code: `### Permission Priming Flow
1. User clicks "Use my location" or "Enable alerts" (never on mount).
2. Inline microcopy states exactly why permission is needed and what stays private.
3. Only after user intent, invoke browser permission API; if denied, display a calm fallback path.`,
      pitfalls: [
        'Triggering `Notification.requestPermission()` 2 seconds after landing leads to > 90% permanent browser blocks and triggers Chrome Quiet UI throttling',
        'Dead-ending the app when a user declines an optional permission instead of offering manual input'
      ],
      checklist: [
        'Zero unsolicited OS permission prompts on initial page load',
        'Always offers a clean manual fallback if permission is denied'
      ]
    },
    {
      id: 'component-telemetry-adoption-metrics',
      title: 'Design System Adoption & Detached-Override Tracking',
      subdomain: 'Design Systems Governance',
      difficulty: 'Advanced',
      summary: 'Measure real design-system health via code component adoption percentage, custom CSS override frequency, and PR review velocity rather than counting total components shipped.',
      standards: ['Design Systems Metrics & ROI'],
      tags: ['adoption-metrics', 'design-systems', 'roi', 'governance'],
      reference: 'https://www.nngroup.com/articles/design-systems-metrics/',
      lang: 'ts',
      code: `export interface DesignSystemHealth {
  componentAdoptionPct: number; // % of UI primitives from shared system vs bespoke clones
  tokenCoveragePct: number;     // % of color/spacing rules using semantic tokens
  a11yAutomatedPassPct: number; // % of views passing axe-core zero-critical checks
}`,
      pitfalls: [
        'Measuring design-system success solely by "number of components built" incentivizes bloated libraries nobody uses',
        'Ignoring why teams detach or override a component—frequent overrides reveal missing legitimate variants or poor ergonomics'
      ],
      checklist: [
        'Tracks both component adoption and override/detachment hot spots',
        'Uses frequent overrides as input to improve core component APIs'
      ]
    },
    {
      id: 'inclusive-form-names-addresses-dates',
      title: 'Globally Inclusive Name, Address & Date Form Patterns',
      subdomain: 'Ethical & Inclusive UX',
      difficulty: 'Foundational',
      summary: 'Support global real-world identities cleanly by accepting single-field Full Name (handling mononyms, hyphens, apostrophes, accents, and non-Latin characters), flexible postal codes, and unambiguous month names (`08 Dec 2026` over ambiguous `08/12/2026`).',
      standards: ['W3C Internationalization — Personal Names', 'GOV.UK Design System Forms'],
      tags: ['inclusive-forms', 'names', 'dates', 'i18n'],
      reference: 'https://design-system.service.gov.uk/patterns/names/',
      lang: 'html',
      code: `<label for="full-name">Full name</label>
<input id="full-name" name="name" type="text" autocomplete="name" spellcheck="false" />`,
      pitfalls: [
        'Rejecting apostrophes (`O\'Connor`), hyphens, accents (`José`), 2-letter surnames (`Li`), or single names with rigid `[A-Za-z]+` regexes locks real people out of your product',
        'Displaying `04/05/2026` without month text confuses US (`MM/DD`) and international (`DD/MM`) readers'
      ],
      checklist: [
        'Never blocks valid Unicode letters, spaces, hyphens, or apostrophes in name fields',
        'Formats displayed dates unambiguously using locale-aware month names (`Intl.DateTimeFormat`)'
      ]
    },
    {
      id: 'progressive-web-app-install-ux',
      title: 'Non-Intrusive PWA Install & Offline-Ready UX',
      subdomain: 'Product UX',
      difficulty: 'Intermediate',
      summary: 'Offer PWA installation via a subtle, contextual "Install App" button inside the menu or settings after meaningful engagement (capturing `beforeinstallprompt`), and surface clear read-only cached indicators when `navigator.onLine` drops.',
      standards: ['W3C Web App Manifest', 'web.dev PWA Install Patterns'],
      tags: ['pwa', 'offline-ux', 'install-prompt', 'resilience'],
      reference: 'https://web.dev/articles/promote-install',
      lang: 'ts',
      code: `window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  setDeferredInstallPrompt(e); // reveal subtle Install action button in header/settings
});`,
      pitfalls: [
        'Blocking first-time visitors with a giant full-screen "Install Our App Now!" modal drives immediate bounces',
        'Letting users submit forms while offline without queuing or warning that the device has lost connectivity'
      ],
      checklist: [
        'Surfaces install affordance unobtrusively without blocking content',
        'Provides honest offline status notice and preserves unsaved local drafts'
      ]
    },
    {
      id: 'cognitive-load-chunking-miller',
      title: 'Information Chunking & Scannable Grouping (Hick’s & Miller’s Laws)',
      subdomain: 'Interaction Architecture',
      difficulty: 'Foundational',
      summary: 'Reduce decision paralysis and working-memory strain by chunking dense option lists into 3–5 clear labeled groups, formatting long keys/numbers into spaced clusters (`4242 4242 4242`), and recommending a sensible default.',
      standards: ['NN/g Chunking & Cognitive Load'],
      tags: ['chunking', 'cognitive-load', 'hicks-law', 'millers-law'],
      reference: 'https://www.nngroup.com/articles/chunking/',
      lang: 'markdown',
      code: `### Chunking in Practice
- **Dense**: 24 ungrouped settings checkboxes stacked in one vertical wall.
- **Chunked**: 4 clearly titled fieldsets (Display, Keyboard, Notifications, Privacy) with 4–6 related options each.`,
      pitfalls: [
        'Misinterpreting Miller’s Law as a hard ban on > 7 menu items even when a well-grouped mega-menu or searchable catalog with 8 clear domains is far faster than deep nested submenus',
        'Removing whitespace between distinct groups so everything blurs into one undifferentiated block'
      ],
      checklist: [
        'Groups related controls under clear headings with generous outer spacing and tighter inner spacing',
        'Highlights recommended defaults on complex configuration panels'
      ]
    },
    {
      id: 'usability-prototype-fidelity-selection',
      title: 'Right-Sized Prototyping Fidelity (Paper → Lo-Fi → Code Prototype)',
      subdomain: 'UX Research',
      difficulty: 'Foundational',
      summary: 'Match prototype fidelity strictly to the question being answered: use quick lo-fi wireframes to test navigation and concept flow (inviting candid structural feedback), and interactive HTML/React prototypes to test real keyboard, search, and motion ergonomics.',
      standards: ['NN/g Prototyping Fidelity Guidelines'],
      tags: ['prototyping', 'fidelity', 'wireframes', 'validation'],
      reference: 'https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/',
      lang: 'markdown',
      code: `### Fidelity Selection Rule
- **Concept / Flow / IA**: Low-fidelity clickable wireframe (fast to discard & iterate).
- **Typography / Contrast / Visual Hierarchy**: High-fidelity static or interactive frame.
- **Search Speed / Keyboard Nav / Responsive Reflow**: Real coded browser prototype.`,
      pitfalls: [
        'Spending 2 weeks polishing pixel-perfect Figma animations before verifying whether users even understand the workflow',
        'Testing real keyboard navigation or responsive fluid grids inside static image slides instead of a real browser'
      ],
      checklist: [
        'Tests structural flows early with disposable low-fidelity layouts',
        'Validates real responsive layout, focus rings, and typing latency in an actual browser'
      ]
    },
    {
      id: 'ux-heuristics-error-prevention-constraints',
      title: 'Poka-Yoke Error Prevention via Smart Constraints & Defaults',
      subdomain: 'Interaction Architecture',
      difficulty: 'Foundational',
      summary: 'Prevent user mistakes before validation ever fires using input constraints (date pickers disallowing return-before-departure, disabling invalid transitions with clear hints, live character counters, and safe defaults).',
      standards: ['Nielsen Heuristic #5 — Error Prevention'],
      tags: ['error-prevention', 'poka-yoke', 'constraints', 'smart-defaults'],
      reference: 'https://www.nngroup.com/articles/slips/',
      lang: 'tsx',
      code: `<input
  type="date"
  min={startDate}
  value={endDate}
  onChange={(e) => setEndDate(e.target.value)}
  aria-label="End date"
/>`,
      pitfalls: [
        'Letting users pick an end date 3 weeks before the start date and only telling them "Invalid date range" after they click Submit',
        'Silently disabling a Submit button with zero explanation of which required field is still missing'
      ],
      checklist: [
        'Constrains invalid ranges proactively (`min`/`max`, contextual sub-filters)',
        'When a control is disabled, nearby helper text clearly states why'
      ]
    },
    {
      id: 'design-system-iconography-grid-alignment',
      title: 'Consistent Optical Iconography Grid & Stroke Discipline',
      subdomain: 'Design Systems',
      difficulty: 'Foundational',
      summary: 'Standardize all UI icons on a single `24x24` viewBox with uniform stroke weight (`1.75px–2px`), consistent corner radii, and optical keyline padding (`2px` safe zone) so circular, square, and diagonal icons share equal visual weight.',
      standards: ['Material Symbols & Lucide Optical Grid Specs'],
      tags: ['iconography', 'optical-grid', 'stroke-weight', 'visual-consistency'],
      reference: 'https://lucide.dev/guide/design/icon-design-guide',
      lang: 'html',
      code: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="9" />
  <path d="m9 12 2 2 4-4" />
</svg>`,
      pitfalls: [
        'Mixing 3 different icon libraries (filled FontAwesome + thin hairline Feather + colorful emojis) in the same navbar makes the UI feel pieced together',
        'Drawing a square icon and a circular icon both at full 24x24 edge-to-edge makes the square appear 25% heavier than the circle'
      ],
      checklist: [
        'Uses one cohesive icon family (`lucide-react`) with consistent stroke width across the app',
        'Applies `shrink-0` and uniform sizes (`16px` inline, `20px` toolbar) consistently'
      ]
    },
    {
      id: 'information-architecture-breadcrumbs',
      title: 'Hierarchical Wayfinding with Accessible Breadcrumbs',
      subdomain: 'Information Architecture',
      difficulty: 'Foundational',
      summary: 'Provide semantic `<nav aria-label="Breadcrumb"><ol>` trails on deep 3+ level hierarchies (Catalog → Domain → Subdomain → Skill) with `aria-current="page"` on the current item so users can jump up levels in one click.',
      standards: ['WAI-ARIA APG Breadcrumb Pattern', 'NN/g Breadcrumbs'],
      tags: ['breadcrumbs', 'wayfinding', 'aria-current', 'hierarchy'],
      reference: 'https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/',
      lang: 'html',
      code: `<nav aria-label="Breadcrumb">
  <ol class="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
    <li><a href="#uiux" class="hover:text-sky-400">UI/UX Skills</a></li>
    <li aria-hidden="true">/</li>
    <li><a href="#accessibility" class="hover:text-sky-400">Accessibility</a></li>
    <li aria-hidden="true">/</li>
    <li aria-current="page" class="text-slate-100 font-medium">Focus Visible</li>
  </ol>
</nav>`,
      pitfalls: [
        'Making the slash `/` or chevron separator audible to screen readers—always mark visual separators `aria-hidden="true"`',
        'Using breadcrumbs to replace primary top-level navigation instead of complementing it'
      ],
      checklist: [
        'Uses `<nav aria-label="Breadcrumb">` with ordered `<ol>` and `aria-current="page"`',
        'Hides decorative `/` separators from assistive tech via `aria-hidden="true"`'
      ]
    },
    {
      id: 'feedback-loop-changelog-discoverability',
      title: 'Contextual What’s-New & Non-Blocking Feature Discovery',
      subdomain: 'Product UX',
      difficulty: 'Foundational',
      summary: 'Surface major new capabilities (like newly added skill domains or keyboard shortcuts) via a subtle dismissible header chip or inline What’s New drawer rather than intrusive modal popups that interrupt returning users mid-task.',
      standards: ['Product-Led UX Discovery Patterns'],
      tags: ['feature-discovery', 'changelog', 'non-blocking', 'retention'],
      reference: 'https://www.nngroup.com/articles/popups/',
      lang: 'markdown',
      code: `### Non-Intrusive Announcement Principles
- Never show full-screen "What's New!" takeover modals on login.
- Use a subtle indicator badge or dismissible inline strip that stays out of the primary task path.
- Remember dismissal in user preferences so dismissed notices never re-appear.`,
      pitfalls: [
        'Stacking a cookie banner, newsletter popup, chat bubble, and "What’s New" modal simultaneously on load drives immediate exits',
        'Leaving "NEW" badges permanently on features shipped 18 months ago'
      ],
      checklist: [
        'Announcements never block primary workspace interactions',
        'Includes clear expiration or persistent user dismissal'
      ]
    }
  ]
};
