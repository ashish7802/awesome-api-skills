---
name: lottie-vector-optimization
title: "Lottie Vector Animation Performance & Viewport Pausing"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "SVG & Vector Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["Lottie / dotLottie"]
tags: ["lottie", "vector-animation", "intersection-observer", "performance"]
---

# Lottie Vector Animation Performance & Viewport Pausing

> **Domain**: Animations & Motion / SVG & Vector Motion · **Difficulty**: Intermediate

## Summary

Lazy-load compact `.lottie` / JSON payloads, pause playback automatically via `IntersectionObserver` when off-screen, and display a static keyframe under reduced motion.

## Authoritative Standards & Reference

- **Standards**: Lottie / dotLottie
- **Reference**: https://web.dev/articles/animations-guide
- **Tags**: lottie, vector-animation, intersection-observer, performance

## Implementation Pattern

```ts
const observer = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting && !reducedMotion) lottieInstance.play();
  else lottieInstance.pause();
}, { threshold: 0.1 });
```

## Common Pitfalls to Avoid

- Shipping 800KB unoptimized After Effects JSON files with embedded raster PNGs destroys LCP
- Leaving 6 off-screen Lottie loops running continuously drains mobile battery and heats the CPU

## Verification Checklist

- [ ] Animation pauses automatically whenever scrolled off-screen
- [ ] Renders a clean static frame or poster when `prefers-reduced-motion: reduce` is active
