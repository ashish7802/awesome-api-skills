---
name: iconography-grid-stroke-consistency
title: "Iconography Optical Grid & Stroke Consistency"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Visual Craft"
difficulty: Foundational
version: "1.0.0"
standards: ["Lucide / Material Icons", "SVG"]
tags: ["icons", "svg", "stroke-width", "consistency"]
---

# Iconography Optical Grid & Stroke Consistency

> **Domain**: Design Principles / Visual Craft · **Difficulty**: Foundational

## Summary

Standardize icons on one keyline grid (e.g., 24x24 viewBox), uniform stroke width (1.5px or 2px), and consistent cap/join geometry.

## Authoritative Standards & Reference

- **Standards**: Lucide / Material Icons, SVG
- **Reference**: https://m3.material.io/styles/icons/designing-icons
- **Tags**: icons, svg, stroke-width, consistency

## Implementation Pattern

```html
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
</svg>
```

## Common Pitfalls to Avoid

- Mixing thin 1px outline icons from one pack with heavy filled solid icons from another in the same toolbar
- Scaling stroke-based SVGs non-uniformly without `vector-effect: non-scaling-stroke` makes lines look blurry

## Verification Checklist

- [ ] All interface icons come from one cohesive family with uniform stroke weight
- [ ] Icons paired with text labels sit vertically centered via flexbox and have `aria-hidden="true"`
