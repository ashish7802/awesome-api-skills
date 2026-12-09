---
name: wcag-22-focus-not-obscured
title: "WCAG 2.2 Focus Not Obscured (`scroll-padding` & Sticky Layers)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Keyboard & Focus"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.4.11 Focus Not Obscured (Minimum)"]
tags: ["focus-not-obscured", "wcag-2-4-11", "sticky-header", "scroll-padding"]
---

# WCAG 2.2 Focus Not Obscured (`scroll-padding` & Sticky Layers)

> **Domain**: Accessibility (a11y) / Keyboard & Focus · **Difficulty**: Intermediate

## Summary

Guarantee keyboard-focused elements are never hidden behind sticky headers, floating cookie banners, or fixed chat/action bars.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.4.11 Focus Not Obscured (Minimum)
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
- **Tags**: focus-not-obscured, wcag-2-4-11, sticky-header, scroll-padding

## Implementation Pattern

```css
html {
  scroll-padding-top: 5.5rem;    /* Clears sticky header */
  scroll-padding-bottom: 5rem;   /* Clears sticky action bars or mobile bottom nav */
}
```

## Common Pitfalls to Avoid

- Tabbing backward (`Shift+Tab`) scrolls the focused link right underneath a fixed 64px top navbar
- Floating bottom-right help bubbles covering the final Save button in forms

## Verification Checklist

- [ ] Tabbing forward and backward across the entire page keeps every focus ring 100% visible
- [ ] Sticky bars and floating docks reserve matching `scroll-padding` clearance
