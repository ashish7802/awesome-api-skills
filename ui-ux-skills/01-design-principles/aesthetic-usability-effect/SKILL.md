---
name: aesthetic-usability-effect
title: "Aesthetic-Usability Effect"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Foundational
version: "1.0.0"
standards: ["Laws of UX", "NN/g"]
tags: ["aesthetics", "trust", "polish", "craft"]
---

# Aesthetic-Usability Effect

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Foundational

## Summary

Invest in typographic rhythm, surface alignment, and calm color harmony because users perceive refined interfaces as more trustworthy and usable.

## Authoritative Standards & Reference

- **Standards**: Laws of UX, NN/g
- **Reference**: https://lawsofux.com/aesthetic-usability-effect/
- **Tags**: aesthetics, trust, polish, craft

## Implementation Pattern

```css
:root {
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --border-hairline: color-mix(in oklch, currentColor 12%, transparent);
}
```

## Common Pitfalls to Avoid

- Using aesthetics to mask broken usability, low contrast, or missing keyboard support
- Mixing incompatible corner radii (e.g., 24px pills next to sharp 2px inputs) undermines cohesion

## Verification Checklist

- [ ] Nested corner radii follow R_outer = R_inner + padding for optical harmony
- [ ] Visual polish never sacrifices text contrast, tap target size, or functional clarity
