---
name: css-clip-path-reveal-wipe
title: "Compositor `clip-path: inset()` Wipe Reveal"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Performance"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Masking Module Level 1"]
tags: ["clip-path", "reveal", "wipe", "compositor"]
---

# Compositor `clip-path: inset()` Wipe Reveal

> **Domain**: Animations & Motion / Motion Performance · **Difficulty**: Intermediate

## Summary

Reveal images, comparison sliders, and banners smoothly using GPU-accelerated `clip-path: inset(...)` without reflowing inner child geometry.

## Authoritative Standards & Reference

- **Standards**: CSS Masking Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path
- **Tags**: clip-path, reveal, wipe, compositor

## Implementation Pattern

```css
.wipe-reveal {
  clip-path: inset(0 0 100% 0 round 12px);
  animation: uncover 380ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes uncover { to { clip-path: inset(0 0 0% 0 round 12px); } }
```

## Common Pitfalls to Avoid

- Animating `height` on an image wrapper crops or squishes the image while triggering layout every frame
- Mixing incompatible `clip-path` shapes (e.g. `circle()` to `polygon()`) fails to interpolate smoothly

## Verification Checklist

- [ ] Start and end `clip-path` frames share the exact same function type and vertex count
- [ ] Degrades to unclipped `inset(0)` under reduced motion
