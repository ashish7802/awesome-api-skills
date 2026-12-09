---
name: css-color-mix-dynamic-ramps
title: "Perceptual Color Tints, Shades & Alpha via `color-mix()`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Color"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Color Module Level 5"]
tags: ["color-mix", "oklch", "color-tokens", "hover-states"]
---

# Perceptual Color Tints, Shades & Alpha via `color-mix()`

> **Domain**: Advanced Frontend / Modern CSS Color · **Difficulty**: Intermediate

## Summary

Generate hover states, subtle borders, and translucent fills dynamically from a single brand token using `color-mix(in oklch, var(--accent) 85%, white)` without maintaining 12 hardcoded hex steps per theme.

## Authoritative Standards & Reference

- **Standards**: CSS Color Module Level 5
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix
- **Tags**: color-mix, oklch, color-tokens, hover-states

## Implementation Pattern

```css
:root {
  --accent: #0ea5e9;
  --accent-hover: color-mix(in oklch, var(--accent) 88%, white);
  --accent-tint: color-mix(in oklch, var(--accent) 14%, transparent);
}
```

## Common Pitfalls to Avoid

- Interpolating in `srgb` instead of `oklch` produces muddy desaturated midtones when mixing complementary colors
- Mixing colors dynamically without verifying that resulting text/background pairings still pass WCAG 4.5:1 contrast

## Verification Checklist

- [ ] Interpolates in `in oklch` or `in oklab` for perceptually even lightness steps
- [ ] Verifies contrast ratio on generated hover/tint tokens against foreground text
