---
name: twelve-column-swiss-grid
title: "12-Column Swiss Responsive Grid"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Layout & Grids"
difficulty: Foundational
version: "1.0.0"
standards: ["Swiss International Typographic Style", "CSS Grid"]
tags: ["12-column-grid", "swiss-grid", "layout", "css-grid"]
---

# 12-Column Swiss Responsive Grid

> **Domain**: Design Principles / Layout & Grids · **Difficulty**: Foundational

## Summary

Structure editorial and dashboard layouts on a 12-column grid (divisible by 2, 3, 4, and 6) with consistent gutters and max container width.

## Authoritative Standards & Reference

- **Standards**: Swiss International Typographic Style, CSS Grid
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
- **Tags**: 12-column-grid, swiss-grid, layout, css-grid

## Implementation Pattern

```css
.page-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(1rem, 2vw, 1.5rem);
  max-width: 80rem;
  margin-inline: auto;
  padding-inline: clamp(1rem, 3vw, 2rem);
}
```

## Common Pitfalls to Avoid

- Using `1fr` instead of `minmax(0, 1fr)` allows long unbreakable strings or `<pre>` blocks to blow out column widths
- Changing container padding inconsistently between header and page body breaks vertical alignment

## Verification Checklist

- [ ] Navbar, main content, and footer share the exact same max-width and horizontal gutter rail
- [ ] Grid tracks use `minmax(0, 1fr)` to prevent horizontal overflow
