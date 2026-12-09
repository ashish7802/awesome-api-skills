---
name: gpu-compositor-only-animations
title: "Compositor-Only GPU Animations (`transform`, `opacity`)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Performance"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Transforms Level 2", "web.dev RenderingNG"]
tags: ["gpu", "compositor", "60fps", "transform"]
---

# Compositor-Only GPU Animations (`transform`, `opacity`)

> **Domain**: Animations & Motion / Motion Performance · **Difficulty**: Foundational

## Summary

Restrict continuous UI animations to `transform`, `opacity`, `clip-path`, and `filter` so the browser compositor runs smoothly at 60–120fps without layout or paint thrashing.

## Authoritative Standards & Reference

- **Standards**: CSS Transforms Level 2, web.dev RenderingNG
- **Reference**: https://web.dev/articles/animations-guide
- **Tags**: gpu, compositor, 60fps, transform

## Implementation Pattern

```css
.drawer {
  transform: translateX(100%);
  opacity: 0;
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease;
}
.drawer[data-open="true"] { transform: translateX(0); opacity: 1; }
```

## Common Pitfalls to Avoid

- Animating `top`, `left`, `width`, `height`, or `margin` triggers full layout recalculation every frame
- Animating `box-shadow` directly on 20 cards repaints layers continuously—animate opacity on a pseudo-element shadow instead

## Verification Checklist

- [ ] Chrome DevTools Performance shows zero Layout Shift or Paint flashes during transitions
- [ ] Transitions remain strictly below 350ms for routine UI controls
