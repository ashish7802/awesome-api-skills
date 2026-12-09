---
name: responsive-sticky-sidebar-offset
title: "Responsive Sticky Sidebar & TOC Height Containment"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Adaptive Patterns"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Position Sticky"]
tags: ["sticky-sidebar", "docs-layout", "overflow", "responsive"]
---

# Responsive Sticky Sidebar & TOC Height Containment

> **Domain**: Responsive & Adaptive / Adaptive Patterns · **Difficulty**: Foundational

## Summary

Give sticky desktop documentation sidebars `max-height: calc(100dvh - 6rem); overflow-y: auto;` so tall nav trees stay scrollable without pushing past the footer, and switch to horizontal pills on mobile.

## Authoritative Standards & Reference

- **Standards**: CSS Position Sticky
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/position
- **Tags**: sticky-sidebar, docs-layout, overflow, responsive

## Implementation Pattern

```css
@media (min-width: 1024px) {
  .docs-sidebar {
    position: sticky;
    top: 5.5rem;
    max-height: calc(100dvh - 6.5rem);
    overflow-y: auto;
    overscroll-behavior: contain;
  }
}
```

## Common Pitfalls to Avoid

- Making a 900px-tall sidebar `position: sticky` on a 720px-tall laptop hides the bottom 6 sidebar links permanently until the user scrolls all the way to the footer
- Keeping a fixed 240px left sidebar visible on 390px phones eats 62% of the screen

## Verification Checklist

- [ ] Sticky sidebar caps height to `calc(100dvh - headerOffset)` with independent scroll
- [ ] Transforms into a clean compact horizontal bar or drawer on `< 1024px` viewports
