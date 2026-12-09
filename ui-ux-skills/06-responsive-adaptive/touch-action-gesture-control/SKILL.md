---
name: touch-action-gesture-control
title: "Explicit `touch-action` for Tap Responsiveness & Custom Gestures"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Touch Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["Pointer Events Level 3"]
tags: ["touch-action", "manipulation", "pan-y", "mobile-performance"]
---

# Explicit `touch-action` for Tap Responsiveness & Custom Gestures

> **Domain**: Responsive & Adaptive / Touch Ergonomics · **Difficulty**: Foundational

## Summary

Use `touch-action: manipulation` on buttons to eliminate legacy double-tap-zoom lag and `touch-action: pan-y` on horizontal sliders/carousels so vertical page scroll stays native.

## Authoritative Standards & Reference

- **Standards**: Pointer Events Level 3
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action
- **Tags**: touch-action, manipulation, pan-y, mobile-performance

## Implementation Pattern

```css
button, a, [role="button"] { touch-action: manipulation; }
.horizontal-slider { touch-action: pan-y; }
.drawing-canvas { touch-action: none; }
```

## Common Pitfalls to Avoid

- Setting `touch-action: none` on a full-width card carousel traps mobile users unable to scroll vertically past the carousel!
- Trying to prevent touch scroll inside JS listeners without `touch-action` triggers console warnings and main-thread scroll delay

## Verification Checklist

- [ ] Buttons use `touch-action: manipulation` for snappy taps
- [ ] Horizontal interactive widgets preserve vertical page scrolling via `touch-action: pan-y`
