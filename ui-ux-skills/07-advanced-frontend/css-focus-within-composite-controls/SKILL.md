---
name: css-focus-within-composite-controls
title: "Unified Composite Focus Rings with `:focus-within`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["Selectors Level 4"]
tags: ["focus-within", "search-bar", "composite-controls", "focus-ring"]
---

# Unified Composite Focus Rings with `:focus-within`

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Foundational

## Summary

Style multi-part controls (search bars with icon + input + clear button + shortcut hint) as one cohesive focused frame via `.search-bar:focus-within` while suppressing redundant inner input outlines cleanly.

## Authoritative Standards & Reference

- **Standards**: Selectors Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-within
- **Tags**: focus-within, search-bar, composite-controls, focus-ring

## Implementation Pattern

```css
.search-shell {
  border: 1px solid #334155;
  border-radius: 0.75rem;
}
.search-shell:focus-within {
  border-color: #38bdf8;
  box-shadow: 0 0 0 3px rgb(56 189 248 / 0.25);
}
```

## Common Pitfalls to Avoid

- Removing `outline: none` on the inner input without a high-contrast `:focus-within` ring on the wrapper leaves keyboard users blind
- Applying `:focus-within` on a huge `<form>` lights up the whole page instead of the active field group

## Verification Checklist

- [ ] Composite focus ring satisfies WCAG 2.2 SC 2.4.11 (`>= 3:1` contrast against adjacent surface)
- [ ] Inner interactive buttons (like Clear) still retain distinct keyboard focus styling
