---
name: masonry-media-gallery
title: "Balanced Media & Card Gallery Layout"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Layout Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Grid", "CSS Multi-Column"]
tags: ["masonry", "gallery", "media-grid", "cards"]
---

# Balanced Media & Card Gallery Layout

> **Domain**: Modern Interfaces / Layout Patterns · **Difficulty**: Intermediate

## Summary

Present variable-height imagery or inspiration cards cleanly with consistent horizontal gaps, preserved aspect ratios, and logical left-to-right reading order.

## Authoritative Standards & Reference

- **Standards**: CSS Grid, CSS Multi-Column
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Masonry_layout
- **Tags**: masonry, gallery, media-grid, cards

## Implementation Pattern

```css
.gallery-columns {
  columns: 3 280px;
  column-gap: 1rem;
}
.gallery-item {
  break-inside: avoid;
  margin-bottom: 1rem;
}
```

## Common Pitfalls to Avoid

- Using CSS `columns` for interactive forms or sequential articles scrambles top-to-bottom tab order across columns
- Omitting `break-inside: avoid` slices cards awkwardly across column boundaries

## Verification Checklist

- [ ] Use `columns` masonry strictly for non-sequential visual galleries; use CSS Grid for interactive catalogs
- [ ] Every gallery image declares `width` and `height` or `aspect-ratio` to eliminate CLS
