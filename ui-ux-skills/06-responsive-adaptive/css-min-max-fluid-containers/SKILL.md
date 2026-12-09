---
name: css-min-max-fluid-containers
title: "Single-Line Fluid Containers with CSS `min()` and `max()`"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Fluid Scales"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Values and Units Module Level 4"]
tags: ["min-function", "container", "fluid-layout", "gutters"]
---

# Single-Line Fluid Containers with CSS `min()` and `max()`

> **Domain**: Responsive & Adaptive / Fluid Scales · **Difficulty**: Foundational

## Summary

Replace verbose `width` + `max-width` + horizontal padding wrappers with a single `width: min(100% - 2rem, 72rem); margin-inline: auto;` declaration that guarantees safe gutters on narrow screens.

## Authoritative Standards & Reference

- **Standards**: CSS Values and Units Module Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/min
- **Tags**: min-function, container, fluid-layout, gutters

## Implementation Pattern

```css
.page-shell {
  width: min(100% - 2rem, 75rem);
  margin-inline: auto;
}
```

## Common Pitfalls to Avoid

- Forgetting spaces around the `-` operator inside `min(100% - 2rem, 75rem)` causes the entire declaration to be silently rejected by CSS parsers
- Nesting multiple containers that each subtract `2rem` shrinks mobile content width excessively

## Verification Checklist

- [ ] Spaces flank arithmetic operators inside `min()` and `max()`
- [ ] Maintains symmetric inline gutters at 320px without horizontal overflow
