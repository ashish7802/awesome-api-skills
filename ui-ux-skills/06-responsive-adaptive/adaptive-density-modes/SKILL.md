---
name: adaptive-density-modes
title: "Adaptive UI Density Modes (Compact, Comfortable, Touch)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Adaptive Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.5.8", "Material 3 Density Guidelines"]
tags: ["density", "compact-mode", "touch-ergonomics", "tokens"]
---

# Adaptive UI Density Modes (Compact, Comfortable, Touch)

> **Domain**: Responsive & Adaptive / Adaptive Patterns · **Difficulty**: Intermediate

## Summary

Control row heights, control padding, and vertical rhythm through a single semantic `--density-scale` token that widens automatically on coarse touch devices while offering compact power-user tables on desktop.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.5.8, Material 3 Density Guidelines
- **Reference**: https://m3.material.io/foundations/layout/applying-layout/window-size-classes
- **Tags**: density, compact-mode, touch-ergonomics, tokens

## Implementation Pattern

```css
:root { --row-pad-y: 0.625rem; --control-min-h: 2.25rem; }
@media (pointer: coarse) {
  :root { --row-pad-y: 0.875rem; --control-min-h: 2.75rem; }
}
[data-density='compact'] { --row-pad-y: 0.375rem; --control-min-h: 1.875rem; }
```

## Common Pitfalls to Avoid

- Forcing compact 28px table rows onto touchscreens violates 44px touch ergonomics and increases mis-taps
- Scaling font size down below 12px to achieve compact density hurts readability

## Verification Checklist

- [ ] Coarse-pointer devices enforce `>= 44px` interactive row heights automatically
- [ ] Density changes adjust spacing tokens rather than shrinking body typography below 13px
