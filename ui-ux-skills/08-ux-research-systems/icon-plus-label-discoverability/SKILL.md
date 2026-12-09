---
name: icon-plus-label-discoverability
title: "Icon + Text Label Pairing for Navigation & Primary Actions"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Content Design"
difficulty: Foundational
version: "1.0.0"
standards: ["NN/g Icon Usability Research"]
tags: ["icons", "labels", "discoverability", "usability"]
---

# Icon + Text Label Pairing for Navigation & Primary Actions

> **Domain**: UX Research & Systems / Content Design · **Difficulty**: Foundational

## Summary

Pair UI icons with concise visible text labels for navigation tabs, filter controls, and domain-specific tools—reserving icon-only buttons strictly for universally recognized symbols (`X` Close, Magnifying Glass Search, Copy) with explicit `aria-label` and tooltips.

## Authoritative Standards & Reference

- **Standards**: NN/g Icon Usability Research
- **Reference**: https://www.nngroup.com/articles/icon-usability/
- **Tags**: icons, labels, discoverability, usability

## Implementation Pattern

```tsx
<button type="button" aria-label="Close modal" title="Close (Esc)" onClick={onClose} className="p-2 rounded-lg text-slate-400 hover:text-white">
  <X className="w-5 h-5" aria-hidden="true" />
</button>
```

## Common Pitfalls to Avoid

- Using abstract custom icons alone (sparkles, hexagons, gears, sliders) in top toolbars forces users to hover every icon to guess what it does—and fails completely on touchscreens
- Omitting `aria-label` on icon-only close/copy buttons leaves screen readers announcing an empty "button"

## Verification Checklist

- [ ] All primary navigation and domain actions display visible text alongside icons
- [ ] Every icon-only button has an explicit `aria-label` and `aria-hidden="true"` on the inner SVG
