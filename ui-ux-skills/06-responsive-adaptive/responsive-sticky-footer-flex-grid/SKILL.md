---
name: responsive-sticky-footer-flex-grid
title: "Viewport-Fill Sticky Footer Without Absolute Positioning"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Fluid Layouts"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Grid Layout Module Level 1"]
tags: ["sticky-footer", "app-shell", "grid-template-rows", "dvh"]
---

# Viewport-Fill Sticky Footer Without Absolute Positioning

> **Domain**: Responsive & Adaptive / Fluid Layouts · **Difficulty**: Foundational

## Summary

Anchor the site footer cleanly to the bottom of short pages and push it naturally below long content using a 3-row `min-height: 100dvh; display: grid; grid-template-rows: auto 1fr auto;` shell.

## Authoritative Standards & Reference

- **Standards**: CSS Grid Layout Module Level 1
- **Reference**: https://web.dev/patterns/layout/pancake-stack
- **Tags**: sticky-footer, app-shell, grid-template-rows, dvh

## Implementation Pattern

```css
.app-shell {
  min-height: 100dvh;
  display: grid;
  grid-template-rows: auto 1fr auto;
}
```

## Common Pitfalls to Avoid

- Using `position: fixed; bottom: 0` for a footer obscures page content on short screens and breaks keyboard scroll-into-view
- Using `height: 100vh` instead of `min-height: 100dvh` clips content or triggers nested scrollbars when content exceeds one screen

## Verification Checklist

- [ ] Footer sits flush at viewport bottom on sparse views (e.g., 404 or empty search)
- [ ] Footer flows naturally below content on long pages without overlapping text
