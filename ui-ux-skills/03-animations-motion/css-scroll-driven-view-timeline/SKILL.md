---
name: css-scroll-driven-view-timeline
title: "CSS Viewport-Entry Animations (`animation-timeline: view()`)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Scroll Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["Scroll-Driven Animations Spec"]
tags: ["view-timeline", "scroll-reveal", "css-motion"]
---

# CSS Viewport-Entry Animations (`animation-timeline: view()`)

> **Domain**: Animations & Motion / Scroll Motion · **Difficulty**: Intermediate

## Summary

Reveal sections and imagery smoothly as they cross the viewport using `animation-timeline: view()` and `animation-range: entry 0% cover 30%`.

## Authoritative Standards & Reference

- **Standards**: Scroll-Driven Animations Spec
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/view
- **Tags**: view-timeline, scroll-reveal, css-motion

## Implementation Pattern

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal-card {
      animation: fade-rise linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 28%;
    }
  }
}
@keyframes fade-rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
```

## Common Pitfalls to Avoid

- Setting `opacity: 0` outside `@supports` leaves content permanently invisible in browsers without `view()` support
- Revealing content only at `cover 60%` leaves fast scrollers staring at blank voids

## Verification Checklist

- [ ] Elements default to fully visible (`opacity: 1`) when scroll-driven animations are unsupported
- [ ] Completion finishes early (`cover 25%-35%`) so text is sharp before reaching eye level
