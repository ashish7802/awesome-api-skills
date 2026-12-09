---
name: progressive-disclosure-table-columns
title: "Column Visibility Picker for Dense Operational Tables"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Productivity UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["Enterprise Table UX"]
tags: ["column-picker", "tables", "customization", "persistence"]
---

# Column Visibility Picker for Dense Operational Tables

> **Domain**: Interactions & Micro-UX / Productivity UX · **Difficulty**: Intermediate

## Summary

Let users show/hide optional table columns via a compact checkbox popover persisted per table ID, keeping primary identifier columns locked visible.

## Authoritative Standards & Reference

- **Standards**: Enterprise Table UX
- **Reference**: https://www.nngroup.com/articles/data-tables/
- **Tags**: column-picker, tables, customization, persistence

## Implementation Pattern

```tsx
export function toggleColumn(visible: Set<string>, colId: string, locked: Set<string>): Set<string> {
  if (locked.has(colId)) return visible;
  const next = new Set(visible);
  if (next.has(colId)) next.delete(colId); else next.add(colId);
  return next;
}
```

## Common Pitfalls to Avoid

- Allowing users to uncheck every single column produces a broken 0-column empty table
- Resetting custom column choices every time the user refreshes the page

## Verification Checklist

- [ ] Primary identifying column is locked visible and offers a "Reset to defaults" button
- [ ] Column preferences persist cleanly in `localStorage`
