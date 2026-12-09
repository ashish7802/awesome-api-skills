---
name: responsive-grid-orphan-prevention
title: "Balanced Grid Column Counts Across Breakpoints (1 → 2 → 3 → 4)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Responsive Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["Responsive Grid Systems"]
tags: ["grid-columns", "cards", "breakpoints", "balance"]
---

# Balanced Grid Column Counts Across Breakpoints (1 → 2 → 3 → 4)

> **Domain**: Responsive & Adaptive / Responsive Architecture · **Difficulty**: Foundational

## Summary

Align grid column counts cleanly to item sets and viewport widths (`1 col` phone, `2 col` tablet, `3 col` laptop, `4 col` wide desktop) so cards maintain ideal 260–340px reading width.

## Authoritative Standards & Reference

- **Standards**: Responsive Grid Systems
- **Reference**: https://web.dev/learn/design/grid
- **Tags**: grid-columns, cards, breakpoints, balance

## Implementation Pattern

```css
.skill-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}
@media (min-width: 640px) { .skill-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1024px) { .skill-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1280px) { .skill-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
```

## Common Pitfalls to Avoid

- Jumping straight from 1 column on mobile to 4 columns at 768px crushes every card into an unreadable 165px sliver
- Forgetting `minmax(0, 1fr)` allows a single wide `<code>` pill inside one card to widen its entire column unevenly

## Verification Checklist

- [ ] Card width stays comfortably between 240px and 380px across all standard breakpoints
- [ ] No awkward horizontal overflow at 390px, 768px, 1024px, or 1440px
