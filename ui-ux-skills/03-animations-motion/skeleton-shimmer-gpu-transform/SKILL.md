---
name: skeleton-shimmer-gpu-transform
title: "Zero-Paint Skeleton Shimmer via Pseudo-Element Transform"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Performance"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Transforms", "Core Web Vitals"]
tags: ["shimmer", "skeleton", "gpu", "loading"]
---

# Zero-Paint Skeleton Shimmer via Pseudo-Element Transform

> **Domain**: Animations & Motion / Motion Performance · **Difficulty**: Intermediate

## Summary

Animate skeleton shimmer sweeps using a `translateX(-100% → 100%)` pseudo-element instead of repainting `background-position` across every frame.

## Authoritative Standards & Reference

- **Standards**: CSS Transforms, Core Web Vitals
- **Reference**: https://web.dev/articles/animations-guide
- **Tags**: shimmer, skeleton, gpu, loading

## Implementation Pattern

```css
.skeleton { position: relative; overflow: hidden; background: #1e293b; }
.skeleton::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, rgb(255 255 255 / 7%), transparent);
  transform: translateX(-100%);
  animation: shimmer 1.4s ease-in-out infinite;
}
@keyframes shimmer { to { transform: translateX(100%); } }
```

## Common Pitfalls to Avoid

- Using `background-position` keyframes triggers main-thread paint work on every single frame
- Keeping fast bright flashing shimmers running under `prefers-reduced-motion: reduce`

## Verification Checklist

- [ ] Shimmer sweeps exclusively via `transform: translateX()`
- [ ] Falls back to calm static surface tone when reduced motion is enabled
