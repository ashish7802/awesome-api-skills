---
name: prefers-reduced-motion-fallback
title: "Accessible `prefers-reduced-motion` Choreography"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Accessibility"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.3.3", "CSS Media Queries Level 5"]
tags: ["reduced-motion", "vestibular", "a11y", "media-query"]
---

# Accessible `prefers-reduced-motion` Choreography

> **Domain**: Animations & Motion / Motion Accessibility · **Difficulty**: Foundational

## Summary

Respect vestibular comfort by replacing large translations, parallax, and zooms with instant state updates or subtle short opacity cross-fades under `prefers-reduced-motion: reduce`.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.3.3, CSS Media Queries Level 5
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- **Tags**: reduced-motion, vestibular, a11y, media-query

## Implementation Pattern

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## Common Pitfalls to Avoid

- Using `transition-duration: 0ms` prevents `transitionend` JS listeners from firing—use `0.01ms` or check `matchMedia` in JS
- Disabling essential progress indicators completely instead of swapping sweeping movement for calm opacity or static text

## Verification Checklist

- [ ] Parallax, auto-playing marquees, and large spatial slides disable under `prefers-reduced-motion: reduce`
- [ ] JavaScript motion hooks subscribe to `matchMedia("(prefers-reduced-motion: reduce)")`
