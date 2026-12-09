---
name: responsive-data-tables-patterns
title: "Responsive Data Tables (Scroll Shadows, Priority Columns & Card Stack)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Adaptive Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["Responsive Web Design"]
tags: ["responsive-tables", "scroll-shadows", "mobile-tables", "cards"]
---

# Responsive Data Tables (Scroll Shadows, Priority Columns & Card Stack)

> **Domain**: Responsive & Adaptive / Adaptive Patterns · **Difficulty**: Intermediate

## Summary

Adapt wide multi-column tables gracefully on phones using edge scroll-fade indicators for comparison tables or stacked key-value cards for action-heavy entity lists.

## Authoritative Standards & Reference

- **Standards**: Responsive Web Design
- **Reference**: https://adrianroselli.com/2020/11/under-engineered-responsive-tables.html
- **Tags**: responsive-tables, scroll-shadows, mobile-tables, cards

## Implementation Pattern

```css
.table-scroll-hint {
  overflow-x: auto;
  background:
    linear-gradient(to right, #090d16 25%, transparent) left / 32px 100% no-repeat local,
    linear-gradient(to left, #090d16 25%, transparent) right / 32px 100% no-repeat local,
    radial-gradient(farthest-side at 0 50%, rgb(0 0 0 / 55%), transparent) left / 14px 100% no-repeat scroll,
    radial-gradient(farthest-side at 100% 50%, rgb(0 0 0 / 55%), transparent) right / 14px 100% no-repeat scroll;
}
```

## Common Pitfalls to Avoid

- Hiding 6 columns silently on mobile with `hidden md:table-cell` strips critical data with zero way for mobile users to inspect it
- Converting `<table>` display to `block` without preserving ARIA table roles strips table navigation in Safari/VoiceOver

## Verification Checklist

- [ ] Horizontal scroll tables expose clear visual scroll shadows and keyboard focusability
- [ ] Never silently drops essential data on mobile viewports
