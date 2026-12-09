---
name: css-custom-property-typed-houdini
title: "Animatable Typed Tokens with CSS `@property`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Properties and Values API Level 1"]
tags: ["at-property", "houdini", "custom-properties", "gradients"]
---

# Animatable Typed Tokens with CSS `@property`

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Advanced

## Summary

Register CSS custom properties with explicit types (`<color>`, `<percentage>`, `<angle>`) via `@property` so browsers can interpolate gradients, radial progress rings, and theme transitions smoothly and validate fallbacks.

## Authoritative Standards & Reference

- **Standards**: CSS Properties and Values API Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@property
- **Tags**: at-property, houdini, custom-properties, gradients

## Implementation Pattern

```css
@property --progress {
  syntax: '<percentage>';
  inherits: false;
  initial-value: 0%;
}
.ring-meter {
  background: conic-gradient(#38bdf8 var(--progress), #1e293b 0);
  transition: --progress 350ms ease;
}
```

## Common Pitfalls to Avoid

- Omitting `inherits` or `initial-value` when `syntax` is not `*` invalidates the entire `@property` rule silently
- Setting `inherits: true` on a rapidly animated `--progress` variable forces style recalculation on every descendant node

## Verification Checklist

- [ ] Sets `inherits: false` on animated custom properties to keep style recalc scoped
- [ ] Provides a valid `initial-value` matching the declared `syntax` type
