---
name: css-grid-subgrid-alignment
title: "Cross-Card Baseline Alignment with CSS `subgrid`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Grid Layout Module Level 2"]
tags: ["subgrid", "css-grid", "card-alignment", "baseline"]
---

# Cross-Card Baseline Alignment with CSS `subgrid`

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Intermediate

## Summary

Align card titles, descriptions, tag strips, and action footers across every neighbor in a multi-column catalog row using `grid-template-rows: subgrid; grid-row: span 4;` regardless of differing title lengths.

## Authoritative Standards & Reference

- **Standards**: CSS Grid Layout Module Level 2
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid
- **Tags**: subgrid, css-grid, card-alignment, baseline

## Implementation Pattern

```css
.catalog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(19rem, 1fr));
  gap: 1.25rem;
}
.catalog-card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  row-gap: 0.5rem;
}
```

## Common Pitfalls to Avoid

- Forgetting to set `grid-row: span N` matching the exact count of direct children inside each card collapses all children into one overlapping row
- Inheriting large parent `row-gap` unintentionally when forgetting to override `row-gap` on the subgrid card itself

## Verification Checklist

- [ ] Every card child count matches its `grid-row: span N` track count consistently
- [ ] Card footers and titles align cleanly along horizontal rows across varying description lengths
