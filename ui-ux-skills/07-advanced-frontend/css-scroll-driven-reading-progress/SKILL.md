---
name: css-scroll-driven-reading-progress
title: "Zero-JS Compositor Scroll Progress Bars (`animation-timeline: scroll()`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Visual Effects Engineering"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Scroll-Driven Animations Level 1"]
tags: ["scroll-driven-animations", "animation-timeline", "compositor", "zero-js"]
---

# Zero-JS Compositor Scroll Progress Bars (`animation-timeline: scroll()`)

> **Domain**: Advanced Frontend / Visual Effects Engineering · **Difficulty**: Advanced

## Summary

Drive documentation reading progress indicators and subtle sticky header elevation purely on the GPU compositor using `animation-timeline: scroll(root)` wrapped inside `@supports (animation-timeline: scroll())` and motion checks.

## Authoritative Standards & Reference

- **Standards**: CSS Scroll-Driven Animations Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline
- **Tags**: scroll-driven-animations, animation-timeline, compositor, zero-js

## Implementation Pattern

```css
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .reading-progress {
      transform-origin: left center;
      animation: grow-x linear both;
      animation-timeline: scroll(root block);
    }
    @keyframes grow-x { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  }
}
```

## Common Pitfalls to Avoid

- Animating `width: 0%` to `100%` instead of `transform: scaleX()` forces layout recalculation on every scroll frame
- Omitting `@media (prefers-reduced-motion: no-preference)` animates scroll-linked motion for vestibular-sensitive users

## Verification Checklist

- [ ] Animates strictly GPU-composited `transform` or `opacity` properties
- [ ] Feature-gated with `@supports (animation-timeline: scroll())` and reduced-motion guard
