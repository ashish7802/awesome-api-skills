---
name: intersection-observer-lazy-reveal
title: "Viewport-Aware Loading & Sticky Sentinels with `IntersectionObserver`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Browser Observer APIs"
difficulty: Foundational
version: "1.0.0"
standards: ["W3C Intersection Observer Specification"]
tags: ["IntersectionObserver", "scrollspy", "lazy-loading", "observers"]
---

# Viewport-Aware Loading & Sticky Sentinels with `IntersectionObserver`

> **Domain**: Advanced Frontend / Browser Observer APIs · **Difficulty**: Foundational

## Summary

Drive infinite-scroll pagination, scrollspy table-of-contents highlights, and deferred chart hydration using `IntersectionObserver` with generous `rootMargin` instead of scroll event listeners.

## Authoritative Standards & Reference

- **Standards**: W3C Intersection Observer Specification
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver
- **Tags**: IntersectionObserver, scrollspy, lazy-loading, observers

## Implementation Pattern

```ts
const io = new IntersectionObserver(
  (entries) => {
    if (entries[0]?.isIntersecting) loadNextPage();
  },
  { rootMargin: '300px 0px' }
);
io.observe(sentinelEl);
```

## Common Pitfalls to Avoid

- Attaching `window.addEventListener("scroll", ...)` and calling `getBoundingClientRect()` on every pixel scrolled tanks mobile battery and INP
- Using `threshold: 1.0` on tall elements taller than the viewport means the callback NEVER fires

## Verification Checklist

- [ ] Uses `rootMargin: "200px 0px"` or larger so assets prefetch just before entering view
- [ ] Disconnects observers on unmount or after one-shot reveal triggers
