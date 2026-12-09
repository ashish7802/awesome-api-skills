---
name: visual-hierarchy-scale
title: "Visual Hierarchy & Typographic Scale"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Visual Hierarchy"
difficulty: Foundational
version: "1.0.0"
standards: ["Typography", "Material Design 3", "CSS"]
tags: ["hierarchy", "typography", "scannability", "scale"]
---

# Visual Hierarchy & Typographic Scale

> **Domain**: Design Principles / Visual Hierarchy · **Difficulty**: Foundational

## Summary

Establish clear primary, secondary, and tertiary scanning order using size ratio, weight contrast, and color luminance rather than borders.

## Authoritative Standards & Reference

- **Standards**: Typography, Material Design 3, CSS
- **Reference**: https://m3.material.io/styles/typography/overview
- **Tags**: hierarchy, typography, scannability, scale

## Implementation Pattern

```css
:root {
  --text-display: clamp(2rem, 1.4rem + 2.4vw, 3.25rem);
  --text-h2: clamp(1.375rem, 1.15rem + 0.9vw, 1.875rem);
  --text-body: 1rem;
  --text-meta: 0.8125rem;
}
.hero-title { font-size: var(--text-display); font-weight: 800; letter-spacing: -0.025em; line-height: 1.1; }
.meta-caption { font-size: var(--text-meta); color: var(--fg-muted); line-height: 1.4; }
```

## Common Pitfalls to Avoid

- Using more than 4 competing type sizes on a single viewport flattens visual hierarchy
- Relying solely on color hue without weight or scale contrast fails in monochrome and low-vision viewing

## Verification Checklist

- [ ] Primary heading is at least 1.75x the body font size on desktop viewports
- [ ] Distinct foreground luminance steps separate headings, body copy, and secondary metadata
