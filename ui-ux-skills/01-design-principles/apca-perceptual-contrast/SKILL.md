---
name: apca-perceptual-contrast
title: "APCA Perceptual Contrast & Font Weight Pairing"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Color Theory"
difficulty: Advanced
version: "1.0.0"
standards: ["WCAG 2.2", "APCA / WCAG 3 Draft"]
tags: ["apca", "contrast", "luminance", "legibility"]
---

# APCA Perceptual Contrast & Font Weight Pairing

> **Domain**: Design Principles / Color Theory · **Difficulty**: Advanced

## Summary

Understand polarity-aware contrast (APCA Lc) where dark-mode text, thin weights, and small sizes require stronger luminance separation.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2, APCA / WCAG 3 Draft
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast
- **Tags**: apca, contrast, luminance, legibility

## Implementation Pattern

```css
/* Compensate for perceived thinning of light-on-dark typography */
[data-theme="dark"] body {
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
  color: #e2e8f0; /* High perceptual lightness contrast against #090d16 */
}
```

## Common Pitfalls to Avoid

- Using 300 (Light) font weight at 12-13px on dark backgrounds severely degrades legibility even if WCAG 2 ratio passes
- Relying on low-contrast slate-500 text for primary descriptions or timestamps

## Verification Checklist

- [ ] Body copy meets WCAG 2.2 AA (>= 4.5:1) and uses >= 400 weight at >= 14px
- [ ] Dark mode avoids thin (<400) font weights for small UI copy
