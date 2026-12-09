---
name: dynamic-viewport-units-dvh-svh
title: "Dynamic Viewport Units (`dvh`, `svh`, `lvh`) for Mobile Chrome"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Mobile Viewports"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Values and Units Level 4"]
tags: ["dvh", "svh", "mobile-safari", "viewport-units"]
---

# Dynamic Viewport Units (`dvh`, `svh`, `lvh`) for Mobile Chrome

> **Domain**: Responsive & Adaptive / Mobile Viewports · **Difficulty**: Foundational

## Summary

Replace broken `100vh` full-height mobile layouts with `100dvh` (for dynamic full-screen drawers/apps) and `100svh` (for stable hero sections) so mobile browser address bars never clip footers.

## Authoritative Standards & Reference

- **Standards**: CSS Values and Units Level 4
- **Reference**: https://web.dev/blog/viewport-units
- **Tags**: dvh, svh, mobile-safari, viewport-units

## Implementation Pattern

```css
.app-modal-full { min-height: 100vh; min-height: 100dvh; }
.hero-above-fold { min-height: 85svh; } /* Stable on iOS Safari scroll without jump */
```

## Common Pitfalls to Avoid

- Using `100vh` on iOS Safari hides fixed bottom action bars underneath the floating URL toolbar
- Using `100dvh` on scrolling editorial hero sections causes slight layout resizing every time the mobile URL bar collapses—use `svh` for scrolling heroes and `dvh` for fixed app shells

## Verification Checklist

- [ ] Fixed app shells and full-screen sheets use `100dvh` with `100vh` fallback
- [ ] Scrolling hero sections use `svh` so page height stays rock steady during scroll
