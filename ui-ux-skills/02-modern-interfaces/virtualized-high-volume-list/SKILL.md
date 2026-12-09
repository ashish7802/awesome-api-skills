---
name: virtualized-high-volume-list
title: "Virtualized List & Table Windowing UI"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Data Display"
difficulty: Advanced
version: "1.0.0"
standards: ["DOM Performance", "WAI-ARIA Feed / Table"]
tags: ["virtualization", "windowing", "performance", "large-lists"]
---

# Virtualized List & Table Windowing UI

> **Domain**: Modern Interfaces / Data Display · **Difficulty**: Advanced

## Summary

Render only the visible viewport slice plus small overscan buffer for 1,000+ row lists so initial paint and scrolling remain locked at 60fps.

## Authoritative Standards & Reference

- **Standards**: DOM Performance, WAI-ARIA Feed / Table
- **Reference**: https://web.dev/articles/virtualize-long-lists-react-window
- **Tags**: virtualization, windowing, performance, large-lists

## Implementation Pattern

```ts
export function getVisibleRange(scrollTop: number, viewportHeight: number, rowHeight: number, total: number, overscan = 4) {
  const start = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
  const end = Math.min(total, Math.ceil((scrollTop + viewportHeight) / rowHeight) + overscan);
  return { start, end, offsetY: start * rowHeight, totalHeight: total * rowHeight };
}
```

## Common Pitfalls to Avoid

- Breaking browser native `Ctrl+F` find-in-page without offering an in-app filter/search bar
- Omitting `aria-rowcount` and `aria-rowindex` on virtualized tables causes screen readers to report wrong row counts

## Verification Checklist

- [ ] Virtualized containers expose an explicit search/filter input
- [ ] Rendered rows include `aria-rowindex` or `aria-posinset` / `aria-setsize` metadata
