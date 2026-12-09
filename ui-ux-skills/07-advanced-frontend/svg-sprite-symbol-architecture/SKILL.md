---
name: svg-sprite-symbol-architecture
title: "Zero-Bloat Icon Systems with SVG `<symbol>` & `<use>`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Graphics & Spatial UI"
difficulty: Intermediate
version: "1.0.0"
standards: ["SVG 2 Specification"]
tags: ["svg-sprite", "icons", "dom-size", "currentColor"]
---

# Zero-Bloat Icon Systems with SVG `<symbol>` & `<use>`

> **Domain**: Advanced Frontend / Graphics & Spatial UI · **Difficulty**: Intermediate

## Summary

Eliminate duplicate inline SVG path bytes in repetitive tables and card grids by referencing shared `<symbol>` definitions via `<svg><use href="#icon-check" /></svg>` styled cleanly with `currentColor`.

## Authoritative Standards & Reference

- **Standards**: SVG 2 Specification
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/SVG/Element/use
- **Tags**: svg-sprite, icons, dom-size, currentColor

## Implementation Pattern

```html
<svg class="w-4 h-4 shrink-0" aria-hidden="true" focusable="false">
  <use href="/icons/sprite.svg#check-circle" />
</svg>
```

## Common Pitfalls to Avoid

- Rendering 500 complex inline SVGs directly in a catalog grid bloats DOM node count by 3,000+ nodes and slows style recalculation
- Hardcoding `fill="#38bdf8"` inside `<symbol>` paths prevents `currentColor` inheritance from parent buttons

## Verification Checklist

- [ ] Strips hardcoded fill/stroke colors in favor of `currentColor` for UI icons
- [ ] Marks decorative icons `aria-hidden="true"` and `focusable="false"`
