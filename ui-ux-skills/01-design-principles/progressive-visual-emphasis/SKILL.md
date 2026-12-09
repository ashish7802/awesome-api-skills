---
name: progressive-visual-emphasis
title: "Three-Tier Action Emphasis Hierarchy"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Visual Hierarchy"
difficulty: Foundational
version: "1.0.0"
standards: ["Material Design 3", "Apple HIG"]
tags: ["buttons", "hierarchy", "cta", "emphasis"]
---

# Three-Tier Action Emphasis Hierarchy

> **Domain**: Design Principles / Visual Hierarchy · **Difficulty**: Foundational

## Summary

Restrict button variants to three unambiguous tiers—Primary (filled), Secondary (outlined/tonal), and Tertiary (ghost/link)—so every view has one clear lead action.

## Authoritative Standards & Reference

- **Standards**: Material Design 3, Apple HIG
- **Reference**: https://m3.material.io/components/buttons/guidelines
- **Tags**: buttons, hierarchy, cta, emphasis

## Implementation Pattern

```tsx
<div className="flex items-center gap-2.5">
  <button type="button" className="text-slate-400 hover:text-white px-3 py-2 text-sm">Reset</button>
  <button type="button" className="border border-slate-700 bg-slate-900 text-slate-200 px-4 py-2 rounded-lg text-sm">Save Draft</button>
  <button type="submit" className="bg-sky-500 hover:bg-sky-400 text-white font-semibold px-4 py-2 rounded-lg text-sm">Publish</button>
</div>
```

## Common Pitfalls to Avoid

- Placing two filled primary-colored buttons side-by-side forces users to pause and decode which is primary
- Styling a destructive action as a bright primary solid button next to a muted safe action

## Verification Checklist

- [ ] Every view or dialog has at most one Primary filled button
- [ ] Secondary and Tertiary actions step down cleanly in visual weight
