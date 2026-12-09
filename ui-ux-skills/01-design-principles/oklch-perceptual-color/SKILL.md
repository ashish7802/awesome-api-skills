---
name: oklch-perceptual-color
title: "OKLCH Perceptual Color Architecture"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Color Theory"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Color Module Level 4"]
tags: ["oklch", "color-space", "contrast", "palettes"]
---

# OKLCH Perceptual Color Architecture

> **Domain**: Design Principles / Color Theory · **Difficulty**: Intermediate

## Summary

Author UI color ramps in OKLCH so lightness (L) and chroma (C) remain perceptually uniform across hues for predictable contrast.

## Authoritative Standards & Reference

- **Standards**: CSS Color Module Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch
- **Tags**: oklch, color-space, contrast, palettes

## Implementation Pattern

```css
:root {
  --brand-500: oklch(0.62 0.19 250);
  --brand-600: oklch(0.54 0.19 250);
  --success-500: oklch(0.62 0.17 152); /* Same perceived lightness as --brand-500 */
  --danger-500: oklch(0.62 0.21 25);
}
```

## Common Pitfalls to Avoid

- Using HSL lightness (e.g. yellow hsl(60 100% 50%) vs blue hsl(240 100% 50%)) produces wildly inconsistent WCAG contrast
- Pushing OKLCH chroma beyond sRGB gamut clips unpredictably on standard monitors without testing

## Verification Checklist

- [ ] Semantic hues at the same scale step share consistent OKLCH lightness values
- [ ] Wide-gamut colors are checked for graceful sRGB fallback contrast
