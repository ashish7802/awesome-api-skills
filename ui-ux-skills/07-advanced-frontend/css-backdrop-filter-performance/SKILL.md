---
name: css-backdrop-filter-performance
title: "GPU-Efficient Frosted Glass Surfaces (`backdrop-filter`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Visual Effects Engineering"
difficulty: Intermediate
version: "1.0.0"
standards: ["Filter Effects Module Level 2"]
tags: ["backdrop-filter", "glassmorphism", "gpu-perf", "contrast"]
---

# GPU-Efficient Frosted Glass Surfaces (`backdrop-filter`)

> **Domain**: Advanced Frontend / Visual Effects Engineering · **Difficulty**: Intermediate

## Summary

Implement translucent navigation headers and modal backdrops with `backdrop-filter: blur(12px) saturate(140%)`, an opaque fallback for `@supports not (backdrop-filter: blur(1px))`, and conservative blur radii to preserve 60fps scrolling.

## Authoritative Standards & Reference

- **Standards**: Filter Effects Module Level 2
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter
- **Tags**: backdrop-filter, glassmorphism, gpu-perf, contrast

## Implementation Pattern

```css
.sticky-glass-nav {
  background-color: rgb(12 18 30 / 0.94);
}
@supports (backdrop-filter: blur(12px)) {
  .sticky-glass-nav {
    background-color: rgb(12 18 30 / 0.80);
    backdrop-filter: blur(12px) saturate(140%);
  }
}
```

## Common Pitfalls to Avoid

- Stacking `backdrop-filter: blur(40px)` on 30 scrolling cards collapses frame rate on mobile GPUs and laptops
- Using 0.25 background opacity behind frosted glass lets scrolling bright text ruin foreground link contrast

## Verification Checklist

- [ ] Limits `backdrop-filter` to 1–2 persistent chrome surfaces (sticky header, active modal) at `8px–16px` blur
- [ ] Maintains `>= 0.78` surface tint opacity so text contrast never drops below 4.5:1 over busy scroll content
