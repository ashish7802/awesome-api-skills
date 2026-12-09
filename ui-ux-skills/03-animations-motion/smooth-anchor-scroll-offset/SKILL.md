---
name: smooth-anchor-scroll-offset
title: "Accessible Smooth Anchor Scrolling (`scroll-margin-top`)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Scroll Motion"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Scroll Snap", "WCAG 2.2 SC 2.4.11"]
tags: ["smooth-scroll", "scroll-margin-top", "anchors", "sticky-header"]
---

# Accessible Smooth Anchor Scrolling (`scroll-margin-top`)

> **Domain**: Animations & Motion / Scroll Motion · **Difficulty**: Foundational

## Summary

Enable smooth in-page anchor navigation gated behind `prefers-reduced-motion: no-preference` paired with `scroll-margin-top` so sticky headers never cover target headings.

## Authoritative Standards & Reference

- **Standards**: CSS Scroll Snap, WCAG 2.2 SC 2.4.11
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-margin-top
- **Tags**: smooth-scroll, scroll-margin-top, anchors, sticky-header

## Implementation Pattern

```css
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}
h2[id], h3[id], section[id] { scroll-margin-top: 5.5rem; }
```

## Common Pitfalls to Avoid

- Setting `scroll-behavior: smooth` unconditionally overrides `prefers-reduced-motion` and makes browser `Ctrl+F` searches lag
- Omitting `scroll-margin-top` hides anchor-linked headings and focused elements behind fixed 64px navbars (violates WCAG 2.2 SC 2.4.11 Focus Not Obscured)

## Verification Checklist

- [ ] Smooth scroll is strictly wrapped in `@media (prefers-reduced-motion: no-preference)`
- [ ] All anchored sections and headings include `scroll-margin-top` >= sticky header height + 16px
