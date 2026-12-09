---
name: sticky-column-data-table
title: "Data Table with Sticky Header & Frozen Lead Column"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Data Display"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Tables", "CSS Position Sticky"]
tags: ["data-table", "sticky-header", "frozen-column", "scroll"]
---

# Data Table with Sticky Header & Frozen Lead Column

> **Domain**: Modern Interfaces / Data Display · **Difficulty**: Intermediate

## Summary

Keep column headers and the identifying lead column visible while scrolling wide financial or analytics tables horizontally and vertically.

## Authoritative Standards & Reference

- **Standards**: HTML Tables, CSS Position Sticky
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/position
- **Tags**: data-table, sticky-header, frozen-column, scroll

## Implementation Pattern

```css
.table-scroll { overflow: auto; max-height: 70vh; }
.table-scroll thead th { position: sticky; top: 0; z-index: 2; background: var(--surface-1); }
.table-scroll th:first-child, .table-scroll td:first-child {
  position: sticky; left: 0; z-index: 1; background: var(--surface-0);
}
.table-scroll thead th:first-child { z-index: 3; }
```

## Common Pitfalls to Avoid

- Using transparent backgrounds on sticky cells makes scrolling rows bleed visibly underneath headers
- Applying `overflow: hidden` to an ancestor breaks `position: sticky` completely

## Verification Checklist

- [ ] Top-left corner header uses higher z-index than both sticky header row and sticky first column
- [ ] Horizontal scroll wrapper has `tabindex="0"` and an accessible region label for keyboard scrolling
