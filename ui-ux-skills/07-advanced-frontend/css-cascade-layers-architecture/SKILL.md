---
name: css-cascade-layers-architecture
title: "Predictable Specificity Management with CSS `@layer`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Cascading and Inheritance Level 5"]
tags: ["at-layer", "cascade", "specificity", "css-architecture"]
---

# Predictable Specificity Management with CSS `@layer`

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Intermediate

## Summary

Declare an explicit cascade layer order (`@layer reset, tokens, base, components, utilities;`) so utility overrides always beat component defaults without resorting to `!important` wars.

## Authoritative Standards & Reference

- **Standards**: CSS Cascading and Inheritance Level 5
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@layer
- **Tags**: at-layer, cascade, specificity, css-architecture

## Implementation Pattern

```css
@layer reset, base, components, utilities;
@layer components {
  .btn { padding: 0.5rem 1rem; background: #0f172a; }
}
@layer utilities {
  .p-0 { padding: 0; }
}
```

## Common Pitfalls to Avoid

- Unlayered styles always beat layered styles regardless of selector specificity, which surprises developers mixing legacy stylesheets with `@layer`
- Declaring layer order late in the file instead of at the top lets import order scramble cascade precedence

## Verification Checklist

- [ ] Layer order statement sits at the very top of the global CSS entry point
- [ ] Zero `!important` hacks needed for utility overrides
