---
name: css-is-where-specificity-control
title: "Zero-Specificity Component Defaults with `:where()` and `:is()`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["Selectors Level 4"]
tags: ["where-selector", "is-selector", "specificity", "design-systems"]
---

# Zero-Specificity Component Defaults with `:where()` and `:is()`

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Intermediate

## Summary

Wrap base design-system selectors in `:where(...)` to reduce their specificity to `(0,0,0)` so consumer utility classes can override them cleanly, while using `:is(...)` to deduplicate complex selector lists.

## Authoritative Standards & Reference

- **Standards**: Selectors Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/:where
- **Tags**: where-selector, is-selector, specificity, design-systems

## Implementation Pattern

```css
:where(.prose h2, .prose h3, .prose h4) {
  scroll-margin-top: 5rem;
  font-weight: 700;
}
:is(button, a):focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: 2px;
}
```

## Common Pitfalls to Avoid

- Using `:is(#header, .nav)` raises the specificity of `.nav` to match `#header` (highest argument wins)
- Confusing `:where()` (always 0 specificity) with `:is()` (takes highest specificity in its list)

## Verification Checklist

- [ ] Design-system reset and base defaults use `:where()` for effortless overrides
- [ ] Avoids mixing ID selectors inside `:is()` lists
