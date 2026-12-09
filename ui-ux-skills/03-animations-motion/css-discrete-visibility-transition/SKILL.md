---
name: css-discrete-visibility-transition
title: "Clean `visibility` + `opacity` Fade Without Ghost Clicks"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Foundations"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Transitions"]
tags: ["visibility", "opacity", "pointer-events", "fade"]
---

# Clean `visibility` + `opacity` Fade Without Ghost Clicks

> **Domain**: Animations & Motion / Motion Foundations · **Difficulty**: Foundational

## Summary

Pair `opacity` with delayed `visibility` transitions (or `allow-discrete`) so faded-out tooltips and menus never intercept accidental mouse clicks or trap focus.

## Authoritative Standards & Reference

- **Standards**: CSS Transitions
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/visibility
- **Tags**: visibility, opacity, pointer-events, fade

## Implementation Pattern

```css
.tooltip {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 140ms ease, visibility 0s linear 140ms;
}
.tooltip[data-open="true"] {
  opacity: 1;
  visibility: visible;
  transition: opacity 140ms ease, visibility 0s linear 0s;
}
```

## Common Pitfalls to Avoid

- Fading a panel to `opacity: 0` without `visibility: hidden` or `pointer-events: none` leaves an invisible wall blocking clicks underneath
- Putting `visibility: hidden` immediately on close cuts off the fade-out animation abruptly

## Verification Checklist

- [ ] Delay `visibility: hidden` until fade-out finishes; set `visibility: visible` immediately on open
- [ ] Hidden elements never accept Tab focus or pointer clicks
