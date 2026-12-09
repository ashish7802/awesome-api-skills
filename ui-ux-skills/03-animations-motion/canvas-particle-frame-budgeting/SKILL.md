---
name: canvas-particle-frame-budgeting
title: "Frame-Budgeted Ambient Canvas Motion (<4ms/frame)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Canvas & JS Motion"
difficulty: Advanced
version: "1.0.0"
standards: ["HTML Canvas 2D", "Page Visibility API"]
tags: ["canvas", "frame-budget", "visibility-api", "performance"]
---

# Frame-Budgeted Ambient Canvas Motion (<4ms/frame)

> **Domain**: Animations & Motion / Canvas & JS Motion · **Difficulty**: Advanced

## Summary

Keep decorative ambient canvases silky smooth by capping particle counts, pausing when off-screen or hidden, and respecting `navigator.hardwareConcurrency` and reduced-motion.

## Authoritative Standards & Reference

- **Standards**: HTML Canvas 2D, Page Visibility API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API
- **Tags**: canvas, frame-budget, visibility-api, performance

## Implementation Pattern

```ts
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseCanvasLoop();
  else if (!reducedMotion) resumeCanvasLoop();
});
```

## Common Pitfalls to Avoid

- Spawning 2,000 blurred radial gradient particles on a hero background pegs laptop fans and drops scrolling to 18fps
- Forgetting to scale canvas backing store by `Math.min(window.devicePixelRatio, 2)` creates blurry output or wastes 9x pixels on 3x phones

## Verification Checklist

- [ ] Capped at `dpr = Math.min(window.devicePixelRatio || 1, 2)`
- [ ] Automatically pauses on `document.hidden`, off-screen intersection, and reduced-motion
