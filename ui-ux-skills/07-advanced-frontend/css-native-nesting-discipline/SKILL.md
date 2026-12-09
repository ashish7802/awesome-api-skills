---
name: css-native-nesting-discipline
title: "Maintainable Native CSS Nesting & Shallow Selectors"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Nesting Module Level 1"]
tags: ["css-nesting", "specificity", "maintainability", "css"]
---

# Maintainable Native CSS Nesting & Shallow Selectors

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Foundational

## Summary

Use native CSS nesting (`&` and nested `@media`/`@container` rules) to co-locate states and media queries cleanly while capping nesting depth at 3 levels to keep selector specificity flat.

## Authoritative Standards & Reference

- **Standards**: CSS Nesting Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting
- **Tags**: css-nesting, specificity, maintainability, css

## Implementation Pattern

```css
.action-btn {
  background: #0ea5e9;
  &:hover { background: #0284c7; }
  &:focus-visible { outline: 2px solid #38bdf8; outline-offset: 2px; }
  @media (pointer: coarse) { min-height: 2.75rem; }
}
```

## Common Pitfalls to Avoid

- Nesting 5–6 selectors deep mirrors brittle DOM trees and inflates specificity via implicit `:is()`
- Assuming `&` concatenates BEM suffixes like `&-icon` in native CSS—native CSS nesting only wraps full compound selectors, not Sass string concatenation

## Verification Checklist

- [ ] Nesting depth stays at `<= 3` levels across stylesheets
- [ ] Never relies on Sass-only `&__element` token concatenation in native CSS
