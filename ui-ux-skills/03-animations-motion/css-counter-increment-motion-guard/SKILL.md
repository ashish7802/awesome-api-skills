---
name: css-counter-increment-motion-guard
title: "Zero-Jank Sticky Progress & Scroll-Padding Coordination"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Scroll Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Scroll Snap", "WCAG 2.2 SC 2.4.11"]
tags: ["scroll-padding", "sticky", "focus-not-obscured", "scroll"]
---

# Zero-Jank Sticky Progress & Scroll-Padding Coordination

> **Domain**: Animations & Motion / Scroll Motion · **Difficulty**: Intermediate

## Summary

Coordinate `scroll-padding-top`, sticky headers, and scroll-driven indicators so smooth scrolling and keyboard focus sweeps never hide active elements.

## Authoritative Standards & Reference

- **Standards**: CSS Scroll Snap, WCAG 2.2 SC 2.4.11
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-padding-top
- **Tags**: scroll-padding, sticky, focus-not-obscured, scroll

## Implementation Pattern

```css
:root {
  --header-height: 4rem;
  scroll-padding-top: calc(var(--header-height) + 1rem);
}
```

## Common Pitfalls to Avoid

- Setting `scroll-margin-top` on headings only while forgetting `scroll-padding-top` on `:root` still allows Tab-focused inputs to scroll underneath sticky navbars
- Forgetting to update `--header-height` on mobile when a secondary mobile tab bar adds 40px to header height

## Verification Checklist

- [ ] Sets `:root { scroll-padding-top: ... }` dynamically matching responsive header height
- [ ] Verified by Tabbing backward through an entire long page with zero obscured focus rings
