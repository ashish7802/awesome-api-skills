---
name: css-scrollbar-gutter-stability
title: "Zero Layout Shift Across Scrollbar Appearance (`scrollbar-gutter`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Layout Stability"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Overflow Module Level 3"]
tags: ["scrollbar-gutter", "cls", "layout-shift", "overflow"]
---

# Zero Layout Shift Across Scrollbar Appearance (`scrollbar-gutter`)

> **Domain**: Responsive & Adaptive / Layout Stability · **Difficulty**: Foundational

## Summary

Reserve consistent scrollbar space on classic desktop scrollbars with `scrollbar-gutter: stable` so switching between short and long routes or opening a body-locked modal never causes a horizontal layout jolt.

## Authoritative Standards & Reference

- **Standards**: CSS Overflow Module Level 3
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-gutter
- **Tags**: scrollbar-gutter, cls, layout-shift, overflow

## Implementation Pattern

```css
html {
  scrollbar-gutter: stable;
}
.scrollable-pane {
  overflow-y: auto;
  scrollbar-gutter: stable both-edges;
}
```

## Common Pitfalls to Avoid

- Using `overflow-y: scroll` permanently shows an empty disabled scrollbar track on Windows even when content does not scroll
- Applying `scrollbar-gutter: stable both-edges` to full-bleed sections adds unexpected empty side gutters on desktop

## Verification Checklist

- [ ] Applies `scrollbar-gutter: stable` on root scrolling containers to eliminate modal/route jolt
- [ ] Tested on Windows/Linux classic scrollbars as well as macOS overlay scrollbars
