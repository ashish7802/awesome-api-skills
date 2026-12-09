---
name: css-grid-named-template-areas
title: "Self-Documenting App Shells with `grid-template-areas`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Grid Layout Module Level 1"]
tags: ["grid-template-areas", "app-shell", "css-grid", "maintainability"]
---

# Self-Documenting App Shells with `grid-template-areas`

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Foundational

## Summary

Define multi-region application shells (`header`, `sidebar`, `main`, `inspector`, `footer`) using visual ASCII `grid-template-areas` so responsive layout reorganizations take 4 readable lines instead of fragile column line numbers.

## Authoritative Standards & Reference

- **Standards**: CSS Grid Layout Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-areas
- **Tags**: grid-template-areas, app-shell, css-grid, maintainability

## Implementation Pattern

```css
.workspace-shell {
  display: grid;
  grid-template-columns: 16rem minmax(0, 1fr);
  grid-template-areas:
    "header header"
    "sidebar main";
}
.ws-main { grid-area: main; min-width: 0; }
```

## Common Pitfalls to Avoid

- Using `1fr` instead of `minmax(0, 1fr)` on the main grid track allows wide `<pre>` code blocks to force the entire column wider than the viewport
- Creating non-rectangular L-shaped named areas invalidates the entire `grid-template-areas` declaration

## Verification Checklist

- [ ] Main content column uses `minmax(0, 1fr)` (and `min-width: 0` on children) so wide code blocks scroll internally
- [ ] All named areas form valid rectangles across every breakpoint
