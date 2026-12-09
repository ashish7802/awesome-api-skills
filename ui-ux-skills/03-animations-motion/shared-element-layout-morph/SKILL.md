---
name: shared-element-layout-morph
title: "Shared-Element Active Indicator Morph (Sliding Tab Pill)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Layout Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["Motion Choreography"]
tags: ["shared-element", "sliding-tabs", "layout-id", "indicator"]
---

# Shared-Element Active Indicator Morph (Sliding Tab Pill)

> **Domain**: Animations & Motion / Layout Motion · **Difficulty**: Intermediate

## Summary

Slide a single underline or pill indicator smoothly between active tabs using `offsetLeft`/`offsetWidth` transforms or Framer Motion `layoutId`.

## Authoritative Standards & Reference

- **Standards**: Motion Choreography
- **Reference**: https://motion.dev/docs/react-layout-animations
- **Tags**: shared-element, sliding-tabs, layout-id, indicator

## Implementation Pattern

```css
.tab-indicator {
  position: absolute;
  bottom: 0;
  height: 2px;
  background: var(--accent);
  transform: translateX(var(--indicator-x, 0px)) scaleX(var(--indicator-scale, 1));
  transform-origin: left center;
  transition: transform 200ms cubic-bezier(0.2, 0, 0, 1);
}
```

## Common Pitfalls to Avoid

- Measuring tab offsets only once on mount breaks indicator alignment when viewport resizes or web fonts finish loading
- Reusing the same `layoutId` across two separate tab bars on screen causes the pill to fly across the page

## Verification Checklist

- [ ] Recomputes indicator geometry via `ResizeObserver` and font load completion
- [ ] Uses compositor-only `translateX` + `scaleX` rather than `left` + `width`
