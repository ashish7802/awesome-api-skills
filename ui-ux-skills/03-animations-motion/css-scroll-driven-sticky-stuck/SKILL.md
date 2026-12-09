---
name: css-scroll-driven-sticky-stuck
title: "Sticky Header Elevation Shift on Scroll"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Scroll Motion"
difficulty: Foundational
version: "1.0.0"
standards: ["IntersectionObserver", "Scroll-Driven Animations"]
tags: ["sticky-header", "scroll-shadow", "elevation", "navigation"]
---

# Sticky Header Elevation Shift on Scroll

> **Domain**: Animations & Motion / Scroll Motion · **Difficulty**: Foundational

## Summary

Transition a sticky header or table subheader from flat flush surface to subtle elevated border/shadow only once the page scrolls past 0px.

## Authoritative Standards & Reference

- **Standards**: IntersectionObserver, Scroll-Driven Animations
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
- **Tags**: sticky-header, scroll-shadow, elevation, navigation

## Implementation Pattern

```ts
// Observe a 1px sentinel element at the top of the document instead of running scroll handlers
const sentinel = document.querySelector('#scroll-sentinel');
if (sentinel) {
  new IntersectionObserver(([e]) => {
    header.dataset.scrolled = String(!e.isIntersecting);
  }).observe(sentinel);
}
```

## Common Pitfalls to Avoid

- Attaching a non-passive `window.addEventListener("scroll", ...)` that calls `setState` on every pixel scrolled causes redundant React re-renders
- Rendering a heavy drop shadow on a header at `scrollY === 0` makes the top of the page look awkwardly severed

## Verification Checklist

- [ ] Uses a zero-height sentinel `IntersectionObserver` or CSS `animation-timeline: scroll()`
- [ ] State toggles cleanly only once when crossing the top threshold
