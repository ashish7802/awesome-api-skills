---
name: css-user-valid-invalid-forms
title: "Post-Interaction Native Validation Styling (`:user-invalid`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["Selectors Level 4"]
tags: ["user-invalid", "form-validation", "css-pseudo-class", "ux"]
---

# Post-Interaction Native Validation Styling (`:user-invalid`)

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Foundational

## Summary

Style invalid inputs strictly after the user has interacted with them using `:user-invalid` and `:user-valid` instead of `:invalid`, eliminating premature red borders on freshly loaded empty forms.

## Authoritative Standards & Reference

- **Standards**: Selectors Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/:user-invalid
- **Tags**: user-invalid, form-validation, css-pseudo-class, ux

## Implementation Pattern

```css
input:user-invalid, select:user-invalid {
  border-color: #f87171;
  background-color: rgb(248 113 113 / 0.06);
}
input:user-valid {
  border-color: #34d399;
}
```

## Common Pitfalls to Avoid

- Using `:invalid` flags every `required` field bright red the millisecond the page renders
- Relying on red border color alone without an adjacent text message fails color-blind users

## Verification Checklist

- [ ] Freshly loaded required inputs appear neutral until blurred or submitted
- [ ] Pairs `:user-invalid` visual styling with explicit `aria-describedby` error copy
