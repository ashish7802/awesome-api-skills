---
name: safe-area-insets-notches
title: "Safe-Area Insets (`env(safe-area-inset-*)`) for Notches & Gesture Bars"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Mobile Viewports"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Environment Variables Module Level 1"]
tags: ["safe-area", "notch", "ios", "mobile-nav"]
---

# Safe-Area Insets (`env(safe-area-inset-*)`) for Notches & Gesture Bars

> **Domain**: Responsive & Adaptive / Mobile Viewports · **Difficulty**: Foundational

## Summary

Protect sticky headers, bottom tab bars, and full-bleed sheets from overlapping iPhone Dynamic Island, camera cutouts, and home gesture bars via `viewport-fit=cover` and `env(safe-area-inset-*)`.

## Authoritative Standards & Reference

- **Standards**: CSS Environment Variables Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/env
- **Tags**: safe-area, notch, ios, mobile-nav

## Implementation Pattern

```css
.mobile-bottom-nav {
  padding-bottom: max(0.5rem, env(safe-area-inset-bottom));
  padding-left: max(0.75rem, env(safe-area-inset-left));
  padding-right: max(0.75rem, env(safe-area-inset-right));
}
```

## Common Pitfalls to Avoid

- Using `env(safe-area-inset-bottom)` without wrapping in `max(12px, ...)` leaves 0px padding on non-notched desktop/Android screens
- Forgetting `safe-area-inset-left` and `right` clips content in landscape phone orientation

## Verification Checklist

- [ ] Fixed bottom navbars, sheets, and floating buttons apply `max(basePad, env(safe-area-inset-bottom))`
- [ ] Verified cleanly in both portrait and landscape mobile orientations
