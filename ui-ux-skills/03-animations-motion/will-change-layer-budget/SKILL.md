---
name: will-change-layer-budget
title: "`will-change` GPU Memory & Layer Budget Discipline"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Performance"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Will Change Module Level 1"]
tags: ["will-change", "gpu-memory", "layers", "performance"]
---

# `will-change` GPU Memory & Layer Budget Discipline

> **Domain**: Animations & Motion / Motion Performance · **Difficulty**: Advanced

## Summary

Apply `will-change: transform` sparingly right before intense gestures and remove it after completion so GPU VRAM never balloons from over-promoted layers.

## Authoritative Standards & Reference

- **Standards**: CSS Will Change Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/will-change
- **Tags**: will-change, gpu-memory, layers, performance

## Implementation Pattern

```css
.draggable-card:hover, .draggable-card:focus-visible { will-change: transform; }
.draggable-card:not(:hover):not(:focus-visible):not([data-dragging="true"]) { will-change: auto; }
```

## Common Pitfalls to Avoid

- Adding `* { will-change: transform; }` or placing `will-change` on 400 grid cards crashes mobile Safari GPU memory
- Promoting text layers permanently with `will-change: transform` can trigger blurry subpixel text rasterization on scaling

## Verification Checklist

- [ ] Active `will-change` is limited to the handful of elements actively animating or dragging
- [ ] DevTools Layers panel verifies no unintended giant composite layers exist
