---
name: empty-state-content-strategy
title: "Productive Empty States (First-Run, Cleared, & Zero-Search)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Content Design"
difficulty: Foundational
version: "1.0.0"
standards: ["Material 3 Empty States", "NN/g Empty States"]
tags: ["empty-states", "zero-results", "onboarding", "ux-writing"]
---

# Productive Empty States (First-Run, Cleared, & Zero-Search)

> **Domain**: UX Research & Systems / Content Design · **Difficulty**: Foundational

## Summary

Tailor empty states to their exact cause: First-Run inspires with a template or quick-start CTA, Zero-Search echoes the query and offers one-click "Reset Filters", and Inbox-Zero celebrates completion without clutter.

## Authoritative Standards & Reference

- **Standards**: Material 3 Empty States, NN/g Empty States
- **Reference**: https://www.nngroup.com/articles/empty-state-interface-design/
- **Tags**: empty-states, zero-results, onboarding, ux-writing

## Implementation Pattern

```tsx
export function ZeroResultsState({ query, onReset }: { query: string; onReset: () => void }) {
  return (
    <div className="text-center py-12 px-4 rounded-xl border border-slate-800 bg-slate-900/40">
      <p className="text-base font-semibold text-white">No skills match &ldquo;{query}&rdquo;</p>
      <p className="text-sm text-slate-400 mt-1">Try broader keywords or clear active domain and difficulty filters.</p>
      <button type="button" onClick={onReset} className="mt-4 px-4 py-2 rounded-lg bg-sky-500 text-slate-950 font-semibold text-sm">
        Reset all filters
      </button>
    </div>
  );
}
```

## Common Pitfalls to Avoid

- Showing a blank table header with nothing underneath makes users think the page is still loading or broken
- Displaying a "Reset Filters" empty state without wiring an actual one-click clear button

## Verification Checklist

- [ ] Distinguishes First-Run empty states from Zero-Filter-Match empty states
- [ ] Always includes a clear primary next action (Create, Import, or Reset Filters)
