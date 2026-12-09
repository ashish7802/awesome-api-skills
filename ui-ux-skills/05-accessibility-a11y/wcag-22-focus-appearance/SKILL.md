---
name: wcag-22-focus-appearance
title: "WCAG 2.2 High-Visibility Focus Ring (`:focus-visible`)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Keyboard & Focus"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.4.7", "WCAG 2.2 SC 2.4.13 Focus Appearance"]
tags: ["focus-visible", "focus-ring", "wcag-2-4-7", "wcag-2-4-13"]
---

# WCAG 2.2 High-Visibility Focus Ring (`:focus-visible`)

> **Domain**: Accessibility (a11y) / Keyboard & Focus · **Difficulty**: Foundational

## Summary

Style `:focus-visible` with a solid >= 2px high-contrast ring offset cleanly outside the control—never `outline: none` without a stronger visible replacement.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.4.7, WCAG 2.2 SC 2.4.13 Focus Appearance
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
- **Tags**: focus-visible, focus-ring, wcag-2-4-7, wcag-2-4-13

## Implementation Pattern

```css
button:focus-visible, a:focus-visible, input:focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: 2px;
}
/* Dual-ring technique guarantees contrast over BOTH dark and bright backgrounds */
.dual-focus:focus-visible {
  outline: 2px solid #38bdf8;
  box-shadow: 0 0 0 4px #090d16;
}
```

## Common Pitfalls to Avoid

- Applying `outline-none` across Tailwind buttons without adding `focus-visible:ring-2` destroys keyboard usability
- Clipping focus outlines inside `overflow: hidden` parent wrappers

## Verification Checklist

- [ ] Every focusable element renders an unmistakable >= 2px ring when reached via Tab
- [ ] Focus rings are never clipped by `overflow: hidden` ancestors
