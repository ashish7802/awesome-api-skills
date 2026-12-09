---
name: fluid-typography-clamp
title: "Zoom-Safe Fluid Typography with CSS `clamp()`"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Fluid Scales"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Values Level 4", "WCAG 2.2 SC 1.4.4"]
tags: ["clamp", "fluid-type", "typography", "zoom-safe"]
---

# Zoom-Safe Fluid Typography with CSS `clamp()`

> **Domain**: Responsive & Adaptive / Fluid Scales · **Difficulty**: Foundational

## Summary

Interpolate heading sizes smoothly across viewport widths using `clamp(min, rem + vw, max)`—always including a `rem` term in the middle slope so 200% browser zoom still scales text.

## Authoritative Standards & Reference

- **Standards**: CSS Values Level 4, WCAG 2.2 SC 1.4.4
- **Reference**: https://web.dev/articles/min-max-clamp
- **Tags**: clamp, fluid-type, typography, zoom-safe

## Implementation Pattern

```css
/* Adding a rem base to the vw term preserves browser text zoom accessibility */
.hero-h1 { font-size: clamp(1.875rem, 1.25rem + 2.5vw, 3.5rem); }
.section-h2 { font-size: clamp(1.375rem, 1.1rem + 1vw, 2rem); }
```

## Common Pitfalls to Avoid

- Writing `clamp(1.5rem, 5vw, 3rem)` with a pure `vw` middle term breaks WCAG 2.2 SC 1.4.4 text zoom because `vw` ignores user font scaling
- Making `max` more than 2.5x larger than `min` can prevent 200% zoom from doubling size at certain desktop widths

## Verification Checklist

- [ ] Preferred middle parameter always combines `rem + vw`
- [ ] Verified that 200% browser zoom increases rendered heading size clearly
