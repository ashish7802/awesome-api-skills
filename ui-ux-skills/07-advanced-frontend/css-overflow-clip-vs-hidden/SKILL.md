---
name: css-overflow-clip-vs-hidden
title: "Sticky-Safe Clipping with `overflow: clip`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Overflow Module Level 3"]
tags: ["overflow-clip", "position-sticky", "overflow", "layout"]
---

# Sticky-Safe Clipping with `overflow: clip`

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Intermediate

## Summary

Replace `overflow-x: hidden` on page wrappers with `overflow-x: clip` so decorative glows or off-canvas graphics are clipped cleanly without creating a scroll container that breaks `position: sticky` descendants.

## Authoritative Standards & Reference

- **Standards**: CSS Overflow Module Level 3
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/overflow#clip
- **Tags**: overflow-clip, position-sticky, overflow, layout

## Implementation Pattern

```css
.page-wrapper {
  overflow-x: clip; /* prevents horizontal bleed WITHOUT breaking sticky headers/sidebars */
}
.decorative-frame {
  overflow: clip;
  overflow-clip-margin: 8px;
}
```

## Common Pitfalls to Avoid

- Setting `overflow-x: hidden` on `main` or `body` silently coerces `overflow-y` to `auto`, breaking every nested `position: sticky` element
- Assuming `overflow: clip` allows programmatic `element.scrollTo()`—clipped boxes cannot scroll programmatically

## Verification Checklist

- [ ] Never puts `overflow: hidden` on ancestors of `position: sticky` navbars or TOCs
- [ ] Uses `overflow-x: clip` for bleed containment on layout wrappers
