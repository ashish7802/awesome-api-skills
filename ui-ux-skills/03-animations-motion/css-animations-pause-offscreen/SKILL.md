---
name: css-animations-pause-offscreen
title: "Pausing Off-Screen Infinite CSS Animations"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Performance"
difficulty: Intermediate
version: "1.0.0"
standards: ["IntersectionObserver", "CSS Animations"]
tags: ["animation-play-state", "battery", "performance", "offscreen"]
---

# Pausing Off-Screen Infinite CSS Animations

> **Domain**: Animations & Motion / Motion Performance · **Difficulty**: Intermediate

## Summary

Toggle `animation-play-state: paused` on decorative looping loaders, gradients, or charts whenever they leave the viewport to save battery and GPU cycles.

## Authoritative Standards & Reference

- **Standards**: IntersectionObserver, CSS Animations
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state
- **Tags**: animation-play-state, battery, performance, offscreen

## Implementation Pattern

```ts
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    (e.target as HTMLElement).style.animationPlayState = e.isIntersecting ? 'running' : 'paused';
  }
});
```

## Common Pitfalls to Avoid

- Running 15 infinite CSS pulse/orbit animations down a long landing page wastes continuous GPU compositing even while scrolled away
- Forgetting to disconnect the `IntersectionObserver` on component unmount

## Verification Checklist

- [ ] Every off-screen looping decoration pauses automatically
- [ ] Observer cleans up cleanly on unmount
