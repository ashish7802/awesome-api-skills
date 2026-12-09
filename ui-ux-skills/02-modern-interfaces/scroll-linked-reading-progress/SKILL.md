---
name: scroll-linked-reading-progress
title: "Subtle Reading Progress Bar for Long Documentation"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Document & Export UI"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Scroll-Driven Animations"]
tags: ["reading-progress", "documentation", "scroll", "indicator"]
---

# Subtle Reading Progress Bar for Long Documentation

> **Domain**: Modern Interfaces / Document & Export UI · **Difficulty**: Foundational

## Summary

Place a crisp 2–3px progress hairline along the bottom edge of the sticky header so readers gauge remaining length on long technical articles.

## Authoritative Standards & Reference

- **Standards**: CSS Scroll-Driven Animations
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/scroll
- **Tags**: reading-progress, documentation, scroll, indicator

## Implementation Pattern

```css
.reading-bar {
  position: fixed; top: 0; left: 0; right: 0; height: 3px;
  background: var(--accent);
  transform-origin: left center;
  animation: grow-bar linear both;
  animation-timeline: scroll(root block);
}
@keyframes grow-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
```

## Common Pitfalls to Avoid

- Animating `width` on JS `scroll` events causes layout thrashing—use GPU `scaleX()` or CSS `animation-timeline: scroll()`
- Adding reading progress bars to short dashboard screens adds pointless visual clutter

## Verification Checklist

- [ ] Uses compositor-only `scaleX` transform with `pointer-events: none`
- [ ] Hidden or static when content does not exceed viewport height
