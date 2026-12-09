---
name: css-view-transitions-mpa
title: "Cross-Document View Transitions (`@view-transition`)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Browser Native Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS View Transitions Level 2"]
tags: ["mpa", "view-transitions", "navigation", "css"]
---

# Cross-Document View Transitions (`@view-transition`)

> **Domain**: Animations & Motion / Browser Native Motion · **Difficulty**: Intermediate

## Summary

Enable seamless multi-page HTML navigation transitions with pure CSS `@view-transition { navigation: auto; }` and named hero element pairs.

## Authoritative Standards & Reference

- **Standards**: CSS View Transitions Level 2
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@view-transition
- **Tags**: mpa, view-transitions, navigation, css

## Implementation Pattern

```css
@view-transition { navigation: auto; }
.article-hero { view-transition-name: article-hero; }
::view-transition-old(root), ::view-transition-new(root) { animation-duration: 220ms; }
```

## Common Pitfalls to Avoid

- Forgetting to put `@view-transition { navigation: auto; }` on BOTH the source and destination documents prevents activation
- Overly long cross-document transitions (>400ms) make multi-page navigation feel slower than instant loads

## Verification Checklist

- [ ] Both source and target same-origin documents opt in via `@view-transition`
- [ ] Wrapped inside `@media (prefers-reduced-motion: no-preference)`
