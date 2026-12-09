---
name: elevation-z-index-scale
title: "Structured Elevation & Z-Index Layer Scale"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Visual Craft"
difficulty: Foundational
version: "1.0.0"
standards: ["Design Systems", "CSS"]
tags: ["z-index", "elevation", "layers", "shadows"]
---

# Structured Elevation & Z-Index Layer Scale

> **Domain**: Design Principles / Visual Craft · **Difficulty**: Foundational

## Summary

Define a small, semantic z-index scale (base, sticky, dropdown, modal, toast) paired with proportional shadow and border elevation.

## Authoritative Standards & Reference

- **Standards**: Design Systems, CSS
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Understanding_z-index
- **Tags**: z-index, elevation, layers, shadows

## Implementation Pattern

```css
:root {
  --z-base: 0;
  --z-sticky: 20;
  --z-dropdown: 30;
  --z-drawer: 40;
  --z-modal: 50;
  --z-toast: 60;
}
```

## Common Pitfalls to Avoid

- Escalating arbitrary `z-index: 999999` values causes dropdowns to appear over modals or behind sticky headers
- Creating accidental stacking contexts via `transform` or `opacity` traps tooltips under sibling cards

## Verification Checklist

- [ ] All layered overlays pull from a single central z-index token scale (or native Top Layer)
- [ ] Dropdowns and tooltips never clip under sticky headers or sibling containers
