---
name: css-has-relational-selector
title: "Zero-JS Parent & Sibling Styling with `:has()`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["Selectors Level 4"]
tags: ["has-selector", "parent-selector", "css-state", "zero-js"]
---

# Zero-JS Parent & Sibling Styling with `:has()`

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Intermediate

## Summary

Style parent containers conditionally based on child state (checked inputs, invalid fields, present icons, or hovered items) using the `:has()` relational pseudo-class instead of extra React state.

## Authoritative Standards & Reference

- **Standards**: Selectors Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/:has
- **Tags**: has-selector, parent-selector, css-state, zero-js

## Implementation Pattern

```css
.field-group:has(input:user-invalid) label {
  color: #f87171;
}
.card:has(input[type='checkbox']:checked) {
  border-color: #38bdf8;
  background-color: rgb(56 189 248 / 0.08);
}
```

## Common Pitfalls to Avoid

- Putting overly broad `:has(*)` selectors on `html` or `body` forces expensive subtree invalidation on every DOM mutation
- Nesting `:has(:has(...))` is disallowed by the CSS spec and ignored by browsers

## Verification Checklist

- [ ] Scopes `:has()` to localized component containers rather than `:root` where possible
- [ ] Uses `:user-invalid` inside `:has()` so empty untouched forms do not flash red
