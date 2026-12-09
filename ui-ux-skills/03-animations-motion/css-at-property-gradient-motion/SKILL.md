---
name: css-at-property-gradient-motion
title: "Animating Custom Properties with CSS `@property`"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Browser Native Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Properties and Values API Level 1"]
tags: ["at-property", "houdini", "gradients", "css-variables"]
---

# Animating Custom Properties with CSS `@property`

> **Domain**: Animations & Motion / Browser Native Motion · **Difficulty**: Intermediate

## Summary

Register typed CSS custom properties (`<angle>`, `<color>`, `<percentage>`) via `@property` to smoothly transition gradient stops, conic borders, and ring gauges.

## Authoritative Standards & Reference

- **Standards**: CSS Properties and Values API Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@property
- **Tags**: at-property, houdini, gradients, css-variables

## Implementation Pattern

```css
@property --ring-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}
.conic-progress {
  background: conic-gradient(#38bdf8 var(--ring-angle), #1e293b 0deg);
  transition: --ring-angle 400ms cubic-bezier(0.2, 0, 0, 1);
}
```

## Common Pitfalls to Avoid

- Omitting `initial-value` or mismatching the `syntax` type invalidates the entire `@property` rule silently
- Setting `inherits: true` unnecessarily on root-level animated variables forces style recalculation across the entire DOM tree

## Verification Checklist

- [ ] Always set `inherits: false` on animated `@property` tokens to keep style invalidation localized
- [ ] Provides sensible static fallback styling for browsers without `@property`
