---
name: css-supports-progressive-enhancement
title: "Feature-Gated Progressive Enhancement with `@supports`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Conditional Rules Module Level 3/4"]
tags: ["at-supports", "progressive-enhancement", "feature-query", "resilience"]
---

# Feature-Gated Progressive Enhancement with `@supports`

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Foundational

## Summary

Guard cutting-edge CSS features (`@supports (anchor-name: --a)`, `@supports selector(:has(*))`) cleanly so every browser receives a rock-solid baseline layout and modern engines unlock enhanced polish.

## Authoritative Standards & Reference

- **Standards**: CSS Conditional Rules Module Level 3/4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@supports
- **Tags**: at-supports, progressive-enhancement, feature-query, resilience

## Implementation Pattern

```css
.sticky-header { background: #0c121e; }
@supports (backdrop-filter: blur(10px)) {
  .sticky-header { background: rgb(12 18 30 / 0.82); backdrop-filter: blur(10px); }
}
@supports selector(:has(> img)) {
  .media-card:has(> img) { padding-top: 0; }
}
```

## Common Pitfalls to Avoid

- Using brittle `navigator.userAgent` sniffing in JavaScript instead of `@supports` or `CSS.supports()` breaks whenever browsers update UA strings
- Forgetting to test the fallback branch (when the `@supports` condition is false)

## Verification Checklist

- [ ] Provides a complete functional baseline outside the `@supports` block
- [ ] Uses `selector(...)` syntax inside `@supports` when testing pseudo-classes like `:has()`
