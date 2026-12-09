---
name: css-dynamic-range-hdr-safety
title: "High Dynamic Range & Wide-Gamut Display Adaptation"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Display Adaptation"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Media Queries Level 5", "CSS Color Module Level 4"]
tags: ["color-gamut", "p3", "hdr", "wide-gamut"]
---

# High Dynamic Range & Wide-Gamut Display Adaptation

> **Domain**: Responsive & Adaptive / Display Adaptation · **Difficulty**: Advanced

## Summary

Progressively enhance vivid Display-P3 colors and HDR media via `@media (color-gamut: p3)` and `@media (dynamic-range: high)` while keeping sRGB fallback palettes balanced and WCAG-compliant.

## Authoritative Standards & Reference

- **Standards**: CSS Media Queries Level 5, CSS Color Module Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/color-gamut
- **Tags**: color-gamut, p3, hdr, wide-gamut

## Implementation Pattern

```css
:root { --brand-accent: #0284c7; }
@media (color-gamut: p3) {
  :root { --brand-accent: color(display-p3 0.05 0.56 0.88); }
}
```

## Common Pitfalls to Avoid

- Using ultra-saturated P3 colors directly on body text can cause chromatic aberration and eye strain on OLED displays
- Forgetting to check contrast ratio on both the sRGB fallback and the P3 upgraded color

## Verification Checklist

- [ ] Provides a verified sRGB default before `@media (color-gamut: p3)` overrides
- [ ] Limits P3 vibrancy to brand accents, illustrations, and highlights rather than dense prose
