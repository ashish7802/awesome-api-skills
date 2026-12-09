---
name: css-scroll-driven-scroll-timeline
title: "CSS Scroll-Driven Animations (`animation-timeline: scroll()`)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Scroll Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["Scroll-Driven Animations Spec"]
tags: ["scroll-driven", "animation-timeline", "scroll", "compositor"]
---

# CSS Scroll-Driven Animations (`animation-timeline: scroll()`)

> **Domain**: Animations & Motion / Scroll Motion · **Difficulty**: Intermediate

## Summary

Drive progress bars, header compaction, and parallax offsets directly on the compositor thread using native CSS `scroll()` timelines with zero JS scroll listeners.

## Authoritative Standards & Reference

- **Standards**: Scroll-Driven Animations Spec
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/scroll
- **Tags**: scroll-driven, animation-timeline, scroll, compositor

## Implementation Pattern

```css
@keyframes header-compact {
  from { box-shadow: none; }
  to { box-shadow: 0 8px 24px rgb(0 0 0 / 35%); }
}
.site-header {
  animation: header-compact linear both;
  animation-timeline: scroll(root block);
  animation-range: 0px 120px;
}
```

## Common Pitfalls to Avoid

- Declaring `animation-timeline` BEFORE the `animation` shorthand resets `animation-timeline` back to `auto`
- Forgetting `@supports (animation-timeline: scroll())` leaves fallback browsers stuck at final or initial keyframe

## Verification Checklist

- [ ] Always place `animation-timeline` and `animation-range` AFTER `animation` shorthand
- [ ] Guard scroll-driven animations behind `@supports` and `prefers-reduced-motion: no-preference`
