---
name: css-light-dark-function
title: "Single-Declaration Dual-Theme Tokens with `light-dark()`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Color"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Color Module Level 5"]
tags: ["light-dark", "color-scheme", "theming", "dark-mode"]
---

# Single-Declaration Dual-Theme Tokens with `light-dark()`

> **Domain**: Advanced Frontend / Modern CSS Color · **Difficulty**: Intermediate

## Summary

Define light and dark color pairs inline inside semantic CSS custom properties with `light-dark(#0f172a, #f8fafc)` driven by `color-scheme: light dark`, eliminating duplicated theme blocks.

## Authoritative Standards & Reference

- **Standards**: CSS Color Module Level 5
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark
- **Tags**: light-dark, color-scheme, theming, dark-mode

## Implementation Pattern

```css
:root {
  color-scheme: light dark;
  --surface-canvas: light-dark(#ffffff, #090d16);
  --text-primary: light-dark(#0f172a, #f8fafc);
}
[data-theme='dark'] { color-scheme: dark; }
[data-theme='light'] { color-scheme: light; }
```

## Common Pitfalls to Avoid

- Using `light-dark()` without declaring `color-scheme: light dark` causes every `light-dark()` value to lock permanently to the light branch
- Passing non-color values like shadows or images to `light-dark()` is invalid CSS—only `<color>` values are accepted

## Verification Checklist

- [ ] Declares `color-scheme: light dark` on `:root` and overrides `color-scheme` on manual theme switches
- [ ] Uses `light-dark()` strictly for `<color>` tokens
