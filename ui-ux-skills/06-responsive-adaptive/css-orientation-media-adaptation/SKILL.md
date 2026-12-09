---
name: css-orientation-media-adaptation
title: "Landscape & Portrait Media Query Adaptation (`orientation`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Responsive Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Media Queries Level 4"]
tags: ["orientation", "landscape", "short-viewport", "mobile"]
---

# Landscape & Portrait Media Query Adaptation (`orientation`)

> **Domain**: Responsive & Adaptive / Responsive Architecture · **Difficulty**: Intermediate

## Summary

Adapt short-height landscape mobile viewports (e.g., phones rotated sideways or split-screen tablets) using `@media (orientation: landscape) and (max-height: 500px)` so modals and headers never consume the entire screen.

## Authoritative Standards & Reference

- **Standards**: CSS Media Queries Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/orientation
- **Tags**: orientation, landscape, short-viewport, mobile

## Implementation Pattern

```css
@media (orientation: landscape) and (max-height: 500px) {
  .site-header { position: static; padding-block: 0.5rem; }
  .hero-section { min-height: auto; padding-block: 1.5rem; }
}
```

## Common Pitfalls to Avoid

- Using `(orientation: landscape)` alone matches desktop monitors as well as rotated phones; always combine with a `max-height` or `pointer: coarse` constraint
- Keeping tall fixed sticky headers in phone landscape leaves less than 200px for actual scrollable content

## Verification Checklist

- [ ] Combines `orientation: landscape` with `max-height` when targeting rotated handsets
- [ ] Verifies fixed headers and dialogs remain usable at 844x390 landscape dimensions
