---
name: bento-grid-layout
title: "Bento Grid Modular Feature Layout"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Layout Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Grid Level 2"]
tags: ["bento", "css-grid", "dashboard", "modular"]
---

# Bento Grid Modular Feature Layout

> **Domain**: Modern Interfaces / Layout Patterns · **Difficulty**: Intermediate

## Summary

Compose asymmetric multi-span CSS Grid tiles (`col-span`, `row-span`) with uniform gutter and corner-radius harmony for feature showcases and overview dashboards.

## Authoritative Standards & Reference

- **Standards**: CSS Grid Level 2
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout
- **Tags**: bento, css-grid, dashboard, modular

## Implementation Pattern

```css
.bento {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-auto-flow: dense;
  gap: 1rem;
}
.bento-hero { grid-column: span 8; grid-row: span 2; }
.bento-side { grid-column: span 4; }
@media (max-width: 900px) { .bento-hero, .bento-side { grid-column: 1 / -1; grid-row: auto; } }
```

## Common Pitfalls to Avoid

- Using `grid-auto-flow: dense` can diverge visual order from DOM tab order—only reorder non-sequential showcase cards
- Packing 12 dense paragraphs into bento tiles defeats their scannable visual rhythm

## Verification Checklist

- [ ] All bento tiles collapse into a logical single-column stack on mobile viewports
- [ ] Visual tab order remains coherent for keyboard navigation
