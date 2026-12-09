---
name: responsive-svg-viewbox-scaling
title: "Crisp Responsive SVG Diagrams (`viewBox` + `preserveAspectRatio`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Responsive Media"
difficulty: Foundational
version: "1.0.0"
standards: ["SVG 2 Specification"]
tags: ["svg", "viewbox", "responsive-svg", "diagrams"]
---

# Crisp Responsive SVG Diagrams (`viewBox` + `preserveAspectRatio`)

> **Domain**: Responsive & Adaptive / Responsive Media · **Difficulty**: Foundational

## Summary

Always define explicit `viewBox`, avoid fixed pixel widths on fluid diagrams, and use `vector-effect="non-scaling-stroke"` when preserving crisp 1px hairlines across scales.

## Authoritative Standards & Reference

- **Standards**: SVG 2 Specification
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/viewBox
- **Tags**: svg, viewbox, responsive-svg, diagrams

## Implementation Pattern

```html
<svg viewBox="0 0 600 240" class="w-full h-auto max-w-2xl" role="img" aria-label="Architecture flow diagram">
  <path d="M20 120 H580" stroke="#38bdf8" stroke-width="1.5" vector-effect="non-scaling-stroke" />
</svg>
```

## Common Pitfalls to Avoid

- Setting `width="600" height="240"` without `viewBox` crops the right half of the SVG on mobile screens
- Scaling an architecture diagram containing 10px text down by 50% on mobile makes labels completely unreadable—simplify or stack diagram vertically on phones

## Verification Checklist

- [ ] Every fluid SVG defines `viewBox` and `max-width: 100%; height: auto;`
- [ ] Diagram text remains legible on 390px viewports
