---
name: actionable-empty-states
title: "Actionable Empty States (First-Use, Zero-Search, Error)"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Loading & Empty States"
difficulty: Foundational
version: "1.0.0"
standards: ["Material Design 3", "NN/g"]
tags: ["empty-state", "zero-results", "onboarding", "ux-writing"]
---

# Actionable Empty States (First-Use, Zero-Search, Error)

> **Domain**: Modern Interfaces / Loading & Empty States · **Difficulty**: Foundational

## Summary

Differentiate first-time onboarding empty states from zero-search-results states and always provide a concrete next action.

## Authoritative Standards & Reference

- **Standards**: Material Design 3, NN/g
- **Reference**: https://www.nngroup.com/articles/empty-state-interface-design/
- **Tags**: empty-state, zero-results, onboarding, ux-writing

## Implementation Pattern

```tsx
<div className="rounded-xl border border-slate-800 bg-slate-900/60 p-10 text-center space-y-3">
  <h3 className="text-base font-semibold text-white">No skills match &ldquo;{query}&rdquo;</h3>
  <p className="text-sm text-slate-400">Try a broader keyword or reset your domain and difficulty filters.</p>
  <button type="button" onClick={onReset} className="px-4 py-2 rounded-lg bg-sky-500 text-white text-xs font-semibold">
    Reset Filters
  </button>
</div>
```

## Common Pitfalls to Avoid

- Rendering a blank white void when an array is empty makes the app look crashed
- Showing a "Create first item" CTA when the list is only empty because of an active search filter

## Verification Checklist

- [ ] First-use empty state explains value and provides a primary creation or import CTA
- [ ] Zero-filter-results empty state names the active query and offers a one-click Reset button
