---
name: fluid-spacing-gutter-scales
title: "Fluid Section Spacing & Container Padding (`clamp()`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Fluid Scales"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Values Level 4"]
tags: ["fluid-spacing", "gutters", "clamp", "responsive"]
---

# Fluid Section Spacing & Container Padding (`clamp()`)

> **Domain**: Responsive & Adaptive / Fluid Scales · **Difficulty**: Foundational

## Summary

Replace stepped padding media queries with smooth `clamp()` spacing tokens so mobile screens maximize content width while desktops enjoy generous editorial breathing room.

## Authoritative Standards & Reference

- **Standards**: CSS Values Level 4
- **Reference**: https://utopia.fyi/space/calculator/
- **Tags**: fluid-spacing, gutters, clamp, responsive

## Implementation Pattern

```css
:root {
  --gutter: clamp(1rem, 3vw, 2rem);
  --section-gap: clamp(2.5rem, 6vw, 5.5rem);
}
.container { width: min(100% - 2 * var(--gutter), 80rem); margin-inline: auto; }
```

## Common Pitfalls to Avoid

- Keeping 64px horizontal page padding on a 375px phone crushes content into an awkward 247px strip
- Over-scaling vertical padding with `15vh` creates huge empty canyons on tall 4K monitors

## Verification Checklist

- [ ] Container uses `min(100% - 2 * var(--gutter), maxW)` for crisp consistent edge clearance
- [ ] Mobile horizontal padding stays compact (16px) while desktop opens cleanly (24–32px)
