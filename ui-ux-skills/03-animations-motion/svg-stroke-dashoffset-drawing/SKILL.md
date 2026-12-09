---
name: svg-stroke-dashoffset-drawing
title: "SVG Path Drawing (`stroke-dasharray` / `stroke-dashoffset`)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "SVG & Vector Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["SVG 2 Specification"]
tags: ["svg", "stroke-dashoffset", "path-length", "checkmark"]
---

# SVG Path Drawing (`stroke-dasharray` / `stroke-dashoffset`)

> **Domain**: Animations & Motion / SVG & Vector Motion · **Difficulty**: Intermediate

## Summary

Animate vector checkmarks, signatures, and diagrams drawing smoothly using `pathLength="1"` normalized stroke offsets.

## Authoritative Standards & Reference

- **Standards**: SVG 2 Specification
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/pathLength
- **Tags**: svg, stroke-dashoffset, path-length, checkmark

## Implementation Pattern

```css
/* Pair with <path pathLength="1" class="draw-check" d="M5 13l4 4L19 7" /> */
.draw-check {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: draw-in 320ms cubic-bezier(0.2, 0, 0, 1) forwards;
}
@keyframes draw-in { to { stroke-dashoffset: 0; } }
```

## Common Pitfalls to Avoid

- Hardcoding guessed pixel lengths instead of `pathLength="1"` or `getTotalLength()` leaves broken partial strokes
- Forgetting `stroke-linecap="round"` creates harsh squared-off ends on drawn checkmarks

## Verification Checklist

- [ ] Uses `pathLength="1"` for crisp resolution-independent dash math
- [ ] Renders final drawn state immediately under `prefers-reduced-motion: reduce`
