---
name: css-scroll-snap-momentum
title: "Natural Carousel Momentum with CSS Scroll Snap"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Scroll Motion"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Scroll Snap Module Level 1"]
tags: ["scroll-snap", "carousel", "momentum", "touch"]
---

# Natural Carousel Momentum with CSS Scroll Snap

> **Domain**: Animations & Motion / Scroll Motion · **Difficulty**: Foundational

## Summary

Build buttery 60fps touch/trackpad carousels with native `scroll-snap-type: x mandatory` and `scroll-padding-inline` instead of fighting OS gestures in JS.

## Authoritative Standards & Reference

- **Standards**: CSS Scroll Snap Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap
- **Tags**: scroll-snap, carousel, momentum, touch

## Implementation Pattern

```css
.carousel-track {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scroll-padding-inline: 1rem;
  -webkit-overflow-scrolling: touch;
}
.carousel-card { flex: 0 0 min(82%, 340px); scroll-snap-align: start; }
```

## Common Pitfalls to Avoid

- Using `mandatory` snap on tall vertical full-page sections traps users unable to read mid-section content on small screens—prefer `proximity` or horizontal card tracks
- Omitting Previous/Next buttons makes horizontal scroll-snap tracks hard to operate with a desktop mouse wheel

## Verification Checklist

- [ ] Pairs native horizontal scroll-snap with accessible Previous/Next buttons
- [ ] Uses `scroll-padding-inline` matching container gutter so snapped cards align cleanly
