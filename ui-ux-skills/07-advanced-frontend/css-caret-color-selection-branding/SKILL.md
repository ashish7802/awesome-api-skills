---
name: css-caret-color-selection-branding
title: "High-Contrast Custom Caret & Text Selection Styling (`caret-color`, `::selection`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Color"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Pseudo-Elements Module Level 4", "CSS Basic UI Level 4"]
tags: ["caret-color", "selection", "dark-mode", "contrast"]
---

# High-Contrast Custom Caret & Text Selection Styling (`caret-color`, `::selection`)

> **Domain**: Advanced Frontend / Modern CSS Color · **Difficulty**: Foundational

## Summary

Ensure typing cursors and highlighted text ranges remain crisp and accessible against dark surfaces by styling `caret-color` and `::selection` with verified `>= 4.5:1` foreground contrast.

## Authoritative Standards & Reference

- **Standards**: CSS Pseudo-Elements Module Level 4, CSS Basic UI Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/::selection
- **Tags**: caret-color, selection, dark-mode, contrast

## Implementation Pattern

```css
input, textarea {
  caret-color: #38bdf8;
}
::selection {
  background-color: #0284c7;
  color: #ffffff;
}
```

## Common Pitfalls to Avoid

- Setting a bright yellow or neon cyan `::selection` background while keeping white text makes highlighted code completely illegible
- Forgetting `caret-color` on dark inputs in some browsers leaves a near-black blinking cursor invisible against `#0f172a`

## Verification Checklist

- [ ] `::selection` foreground and background pass `>= 4.5:1` contrast
- [ ] Input carets are immediately visible in both dark and light themes
