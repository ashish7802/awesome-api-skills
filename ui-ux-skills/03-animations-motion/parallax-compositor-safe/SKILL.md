---
name: parallax-compositor-safe
title: "Jank-Free Subtle Parallax Depth (Without Scroll-Jacking)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Scroll Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["Scroll-Driven Animations", "WCAG 2.2 SC 2.3.3"]
tags: ["parallax", "scroll-motion", "depth", "compositor"]
---

# Jank-Free Subtle Parallax Depth (Without Scroll-Jacking)

> **Domain**: Animations & Motion / Scroll Motion · **Difficulty**: Intermediate

## Summary

Create subtle foreground/background parallax strictly with compositor `translateY` tied to CSS `view()` timeline, keeping offsets subtle (<= 40px) and disabling on mobile/reduced-motion.

## Authoritative Standards & Reference

- **Standards**: Scroll-Driven Animations, WCAG 2.2 SC 2.3.3
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/view
- **Tags**: parallax, scroll-motion, depth, compositor

## Implementation Pattern

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) and (min-width: 1024px) {
    .parallax-layer {
      animation: drift-y linear both;
      animation-timeline: view();
    }
  }
}
@keyframes drift-y { from { transform: translateY(-20px); } to { transform: translateY(20px); } }
```

## Common Pitfalls to Avoid

- Overriding native wheel/trackpad scrolling with custom smooth-scroll JS breaks inertia, touchpads, and accessibility tools
- Applying aggressive 300px parallax offsets causes severe motion sickness and clips content boundaries

## Verification Checklist

- [ ] Never hijacks native browser scroll physics
- [ ] Automatically disabled under `prefers-reduced-motion: reduce`
