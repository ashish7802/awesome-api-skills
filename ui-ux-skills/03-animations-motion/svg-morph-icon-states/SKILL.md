---
name: svg-morph-icon-states
title: "Icon State Morphing (Menu↔Close, Play↔Pause)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "SVG & Vector Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["SVG 2", "CSS Transforms"]
tags: ["icon-morph", "hamburger", "micro-animation", "svg"]
---

# Icon State Morphing (Menu↔Close, Play↔Pause)

> **Domain**: Animations & Motion / SVG & Vector Motion · **Difficulty**: Intermediate

## Summary

Morph paired icon states smoothly using rotated SVG lines or point-matched path geometries so toggle state changes feel tactile and immediate.

## Authoritative Standards & Reference

- **Standards**: SVG 2, CSS Transforms
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/transform-box
- **Tags**: icon-morph, hamburger, micro-animation, svg

## Implementation Pattern

```css
.menu-line {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 200ms cubic-bezier(0.2, 0, 0, 1), opacity 150ms ease;
}
[aria-expanded="true"] .line-top { transform: translateY(6px) rotate(45deg); }
[aria-expanded="true"] .line-mid { opacity: 0; }
[aria-expanded="true"] .line-bot { transform: translateY(-6px) rotate(-45deg); }
```

## Common Pitfalls to Avoid

- Forgetting `transform-box: fill-box` makes SVG children rotate around `(0, 0)` of the SVG viewport instead of their own center
- Morphing paths with mismatched vertex counts causes jagged snapping glitches

## Verification Checklist

- [ ] Sets `transform-box: fill-box; transform-origin: center;` on transformed SVG primitives
- [ ] Button updates `aria-expanded` or `aria-pressed` synchronously with icon state
