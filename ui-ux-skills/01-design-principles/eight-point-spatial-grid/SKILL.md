---
name: eight-point-spatial-grid
title: "8pt Spatial Grid System (with 4pt Half-Steps)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Layout & Grids"
difficulty: Foundational
version: "1.0.0"
standards: ["Material Design 3", "Design Systems"]
tags: ["8pt-grid", "spacing-scale", "layout", "rhythm"]
---

# 8pt Spatial Grid System (with 4pt Half-Steps)

> **Domain**: Design Principles / Layout & Grids · **Difficulty**: Foundational

## Summary

Derive all padding, gaps, margins, and component heights from an 8px rhythm (4, 8, 12, 16, 24, 32, 48, 64) for effortless visual harmony.

## Authoritative Standards & Reference

- **Standards**: Material Design 3, Design Systems
- **Reference**: https://m3.material.io/foundations/layout/understanding-layout/spacing
- **Tags**: 8pt-grid, spacing-scale, layout, rhythm

## Implementation Pattern

```css
:root {
  --space-1: 0.25rem; /* 4px */
  --space-2: 0.5rem;  /* 8px */
  --space-3: 0.75rem; /* 12px */
  --space-4: 1rem;    /* 16px */
  --space-6: 1.5rem;  /* 24px */
  --space-8: 2rem;    /* 32px */
  --space-12: 3rem;   /* 48px */
}
```

## Common Pitfalls to Avoid

- Using arbitrary pixel spacing like 13px, 19px, and 27px across sibling cards creates subtle misalignment
- Forcing icons or line-heights onto rigid 8px boxes when 4px half-steps are needed for optical centering

## Verification Checklist

- [ ] Spacing scale uses consistent multiples of 4px/8px expressed in `rem` units
- [ ] Section gaps are visibly larger than card gaps, which are larger than internal element gaps
