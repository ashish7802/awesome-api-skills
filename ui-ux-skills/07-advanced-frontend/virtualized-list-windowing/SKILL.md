---
name: virtualized-list-windowing
title: "DOM-Budgeted List & Grid Virtualization for Large Datasets"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Rendering Performance"
difficulty: Advanced
version: "1.0.0"
standards: ["Chrome DevTools — Avoid Excessive DOM Size"]
tags: ["virtualization", "windowing", "dom-size", "large-lists"]
---

# DOM-Budgeted List & Grid Virtualization for Large Datasets

> **Domain**: Advanced Frontend / Rendering Performance · **Difficulty**: Advanced

## Summary

Keep DOM node counts under ~1,500 elements for 1,000–100,000 row tables or logs by rendering only the visible viewport window plus overscan buffer, or using progressive pagination slices for searchable catalogs.

## Authoritative Standards & Reference

- **Standards**: Chrome DevTools — Avoid Excessive DOM Size
- **Reference**: https://developer.chrome.com/docs/lighthouse/performance/dom-size
- **Tags**: virtualization, windowing, dom-size, large-lists

## Implementation Pattern

```ts
export function getVisibleSlice<T>(items: T[], scrollTop: number, rowH: number, viewH: number, overscan = 5) {
  const start = Math.max(0, Math.floor(scrollTop / rowH) - overscan);
  const end = Math.min(items.length, Math.ceil((scrollTop + viewH) / rowH) + overscan);
  return { start, end, visible: items.slice(start, end), offsetY: start * rowH };
}
```

## Common Pitfalls to Avoid

- Mounting 2,000 rich cards simultaneously into the DOM freezes tab switching and bloats layout recalculations to 300ms+
- Virtualizing a short list of 20 items breaks browser `Ctrl+F` find-in-page unnecessarily

## Verification Checklist

- [ ] Sets `aria-rowcount` and `aria-rowindex` when virtualizing ARIA grids/tables
- [ ] Uses progressive pagination or virtualization whenever lists exceed ~100 rich cards
