---
name: thumb-zone-mobile-ergonomics
title: "One-Handed Mobile Thumb-Zone Navigation Ergonomics"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Touch Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["Steven Hoober Mobile Ergonomics", "Apple HIG", "Material Design 3"]
tags: ["thumb-zone", "bottom-nav", "mobile-ux", "ergonomics"]
---

# One-Handed Mobile Thumb-Zone Navigation Ergonomics

> **Domain**: Responsive & Adaptive / Touch Ergonomics · **Difficulty**: Foundational

## Summary

Position frequent mobile actions, primary tabs, and filter triggers in the easy-to-reach lower half of the viewport rather than burying primary triggers in the top-left corner.

## Authoritative Standards & Reference

- **Standards**: Steven Hoober Mobile Ergonomics, Apple HIG, Material Design 3
- **Reference**: https://m3.material.io/components/navigation-bar/overview
- **Tags**: thumb-zone, bottom-nav, mobile-ux, ergonomics

## Implementation Pattern

```css
.mobile-tab-bar {
  position: sticky; bottom: 0;
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
  min-height: 56px;
  padding-bottom: env(safe-area-inset-bottom);
}
```

## Common Pitfalls to Avoid

- Packing 7 tiny icons into a mobile bottom tab bar breaks 44px touch targets—cap bottom navigation at 3–5 clear destinations
- Placing destructive actions directly inside the natural thumb resting zone without confirmation

## Verification Checklist

- [ ] Mobile primary tab bar keeps 3–5 labeled destinations with >= 44px touch height
- [ ] Active destination is clearly distinguished by icon fill, color, and label weight
