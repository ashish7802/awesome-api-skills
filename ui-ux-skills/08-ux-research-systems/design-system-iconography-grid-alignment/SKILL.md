---
name: design-system-iconography-grid-alignment
title: "Consistent Optical Iconography Grid & Stroke Discipline"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Systems"
difficulty: Foundational
version: "1.0.0"
standards: ["Material Symbols & Lucide Optical Grid Specs"]
tags: ["iconography", "optical-grid", "stroke-weight", "visual-consistency"]
---

# Consistent Optical Iconography Grid & Stroke Discipline

> **Domain**: UX Research & Systems / Design Systems · **Difficulty**: Foundational

## Summary

Standardize all UI icons on a single `24x24` viewBox with uniform stroke weight (`1.75px–2px`), consistent corner radii, and optical keyline padding (`2px` safe zone) so circular, square, and diagonal icons share equal visual weight.

## Authoritative Standards & Reference

- **Standards**: Material Symbols & Lucide Optical Grid Specs
- **Reference**: https://lucide.dev/guide/design/icon-design-guide
- **Tags**: iconography, optical-grid, stroke-weight, visual-consistency

## Implementation Pattern

```html
<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="9" />
  <path d="m9 12 2 2 4-4" />
</svg>
```

## Common Pitfalls to Avoid

- Mixing 3 different icon libraries (filled FontAwesome + thin hairline Feather + colorful emojis) in the same navbar makes the UI feel pieced together
- Drawing a square icon and a circular icon both at full 24x24 edge-to-edge makes the square appear 25% heavier than the circle

## Verification Checklist

- [ ] Uses one cohesive icon family (`lucide-react`) with consistent stroke width across the app
- [ ] Applies `shrink-0` and uniform sizes (`16px` inline, `20px` toolbar) consistently
