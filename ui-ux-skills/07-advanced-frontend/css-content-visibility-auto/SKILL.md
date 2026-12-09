---
name: css-content-visibility-auto
title: "Off-Screen Render Skipping with `content-visibility: auto`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Rendering Performance"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Containment Module Level 2"]
tags: ["content-visibility", "rendering-performance", "contain-intrinsic-size", "perf"]
---

# Off-Screen Render Skipping with `content-visibility: auto`

> **Domain**: Advanced Frontend / Rendering Performance · **Difficulty**: Advanced

## Summary

Skip layout and paint work for off-screen cards, long documentation sections, and feed rows using `content-visibility: auto` paired with `contain-intrinsic-size` to cut initial render times dramatically.

## Authoritative Standards & Reference

- **Standards**: CSS Containment Module Level 2
- **Reference**: https://web.dev/articles/content-visibility
- **Tags**: content-visibility, rendering-performance, contain-intrinsic-size, perf

## Implementation Pattern

```css
.catalog-card {
  content-visibility: auto;
  contain-intrinsic-size: auto 220px;
}
```

## Common Pitfalls to Avoid

- Omitting `contain-intrinsic-size` collapses off-screen items to `0px`, causing the browser scrollbar thumb to jump wildly as the user scrolls
- Applying `content-visibility: auto` to above-the-fold hero elements adds containment overhead without saving work

## Verification Checklist

- [ ] Always pairs `content-visibility: auto` with realistic `contain-intrinsic-size: auto <height>`
- [ ] Confirms Ctrl+F in-page find still locates text inside off-screen sections
