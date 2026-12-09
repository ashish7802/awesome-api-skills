---
name: css-subgrid-card-alignment
title: "CSS Subgrid Cross-Card Row Alignment"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Intrinsic Layouts"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Grid Layout Level 2 (Subgrid)"]
tags: ["subgrid", "card-alignment", "css-grid", "polish"]
---

# CSS Subgrid Cross-Card Row Alignment

> **Domain**: Responsive & Adaptive / Intrinsic Layouts · **Difficulty**: Intermediate

## Summary

Align headers, descriptions, metadata strips, and action footers horizontally across neighboring grid cards regardless of title wrap length using `grid-template-rows: subgrid`.

## Authoritative Standards & Reference

- **Standards**: CSS Grid Layout Level 2 (Subgrid)
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid
- **Tags**: subgrid, card-alignment, css-grid, polish

## Implementation Pattern

```css
.card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr)); gap: 1.25rem; }
.card-subgrid {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  row-gap: 0.75rem;
}
```

## Common Pitfalls to Avoid

- Forgetting `grid-row: span N` matching the exact number of inner bands collapses all subgrid children into a single overlapping row
- Forgetting to reset `row-gap` on the subgrid card inherits the outer grid’s huge card-to-card gap between internal title and paragraph

## Verification Checklist

- [ ] Span count matches inner band count (e.g., Header, Body, Footer = `span 3`)
- [ ] Sets a tight internal `row-gap` distinct from the outer grid gap
