---
name: css-scope-donut-scoping
title: "Style Encapsulation & Donut Scoping with `@scope`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Cascading and Inheritance Level 6"]
tags: ["at-scope", "donut-scope", "encapsulation", "css"]
---

# Style Encapsulation & Donut Scoping with `@scope`

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Advanced

## Summary

Restrict CSS rules to a component root while explicitly excluding nested sub-components using `@scope (.card) to (.nested-widget)` so container styles never bleed into embedded children.

## Authoritative Standards & Reference

- **Standards**: CSS Cascading and Inheritance Level 6
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@scope
- **Tags**: at-scope, donut-scope, encapsulation, css

## Implementation Pattern

```css
@scope (.markdown-prose) to (.code-sandbox) {
  p { line-height: 1.7; margin-block: 1em; }
  a { color: #38bdf8; text-decoration: underline; }
}
```

## Common Pitfalls to Avoid

- Using `@scope` for critical layout without verifying fallback behavior in older browser targets
- Forgetting `:scope` pseudo-class when styling the scoping root element itself

## Verification Checklist

- [ ] Excludes embedded interactive widgets via the `to (...)` donut boundary
- [ ] Checks progressive enhancement behavior via `@supports` where required
