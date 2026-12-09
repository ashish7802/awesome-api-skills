---
name: responsive-masonry-graceful-grid
title: "Responsive Variable-Height Card Grid with Graceful Masonry Fallback"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Fluid Layouts"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Grid Layout Module Level 3 Draft"]
tags: ["masonry", "variable-height", "grid", "reading-order"]
---

# Responsive Variable-Height Card Grid with Graceful Masonry Fallback

> **Domain**: Responsive & Adaptive / Fluid Layouts · **Difficulty**: Intermediate

## Summary

Align cards of varying content heights using balanced CSS Grid `align-items: start` or multi-column distribution with keyboard-friendly horizontal DOM order rather than brittle absolute-positioned JS masonry.

## Authoritative Standards & Reference

- **Standards**: CSS Grid Layout Module Level 3 Draft
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Masonry_layout
- **Tags**: masonry, variable-height, grid, reading-order

## Implementation Pattern

```css
.card-board {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr));
  gap: 1.25rem;
  align-items: start;
}
```

## Common Pitfalls to Avoid

- Using CSS `columns` for interactive card grids sorts items top-to-bottom per column, breaking chronological and keyboard Tab reading order
- Running `ResizeObserver` JavaScript masonry reflows on every image load causes severe layout thrashing and CLS

## Verification Checklist

- [ ] Preserves left-to-right, top-to-bottom DOM and keyboard Tab order
- [ ] Uses `minmax(min(100%, 19rem), 1fr)` so cards never overflow viewports narrower than `19rem`
