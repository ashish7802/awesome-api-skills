---
name: forced-colors-high-contrast-mode
title: "Windows High Contrast & `forced-colors: active` Support"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Visual Accessibility"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Color Adjustment Module Level 1"]
tags: ["forced-colors", "high-contrast", "whcm", "system-colors"]
---

# Windows High Contrast & `forced-colors: active` Support

> **Domain**: Accessibility (a11y) / Visual Accessibility · **Difficulty**: Intermediate

## Summary

Preserve borders, focus outlines, active states, and icons when OS Forced Colors Mode strips background fills and box shadows by using transparent borders and `currentColor`.

## Authoritative Standards & Reference

- **Standards**: CSS Color Adjustment Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors
- **Tags**: forced-colors, high-contrast, whcm, system-colors

## Implementation Pattern

```css
/* Transparent border stays invisible normally, becomes crisp CanvasText in Forced Colors */
.card, .btn { border: 1px solid transparent; }
.btn:focus-visible { outline: 2px solid transparent; outline-offset: 2px; }
@media (forced-colors: active) {
  .tab[aria-selected="true"] { border-bottom: 3px solid Highlight; }
  svg { forced-color-adjust: auto; }
}
```

## Common Pitfalls to Avoid

- Building buttons and focus indicators purely with `box-shadow` and `background-color` (no `border` or `outline`) makes them completely invisible in Windows High Contrast Mode
- Hardcoding `fill="#ffffff"` on SVG icons instead of `currentColor` makes icons disappear on light high-contrast themes

## Verification Checklist

- [ ] Buttons, cards, and focus rings use real CSS `border`/`outline` rather than shadow-only styling
- [ ] Icons inherit `currentColor` so they adapt automatically in `forced-colors: active`
