---
name: cubic-bezier-easing-curves
title: "Purposeful Easing Curves (Decelerate, Accelerate, Standard)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Foundations"
difficulty: Foundational
version: "1.0.0"
standards: ["Material Design 3 Motion", "CSS Easing Functions"]
tags: ["easing", "cubic-bezier", "timing", "choreography"]
---

# Purposeful Easing Curves (Decelerate, Accelerate, Standard)

> **Domain**: Animations & Motion / Motion Foundations · **Difficulty**: Foundational

## Summary

Use ease-out curves for entering elements (fast response, gentle landing), ease-in for exits, and asymmetric ease-in-out for on-screen state moves.

## Authoritative Standards & Reference

- **Standards**: Material Design 3 Motion, CSS Easing Functions
- **Reference**: https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
- **Tags**: easing, cubic-bezier, timing, choreography

## Implementation Pattern

```css
:root {
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);    /* Entering overlays & panels */
  --ease-in-exit: cubic-bezier(0.4, 0, 1, 1);       /* Dismissing toasts & menus */
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);      /* On-screen layout transitions */
}
```

## Common Pitfalls to Avoid

- Using `linear` easing on UI drawers and modals makes motion feel robotic and abrupt
- Using `ease-in` on entering dialogs makes them feel sluggish and unresponsive on click

## Verification Checklist

- [ ] Entering elements always use an ease-out curve; exits use faster ease-in curves
- [ ] Linear easing is reserved exclusively for continuous spinners, progress sweeps, and marquees
