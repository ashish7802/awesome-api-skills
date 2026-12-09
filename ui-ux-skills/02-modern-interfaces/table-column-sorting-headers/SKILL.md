---
name: table-column-sorting-headers
title: "Accessible Sortable Table Column Headers"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Data Display"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA APG Table Sort"]
tags: ["tables", "sorting", "aria-sort", "headers"]
---

# Accessible Sortable Table Column Headers

> **Domain**: Modern Interfaces / Data Display · **Difficulty**: Foundational

## Summary

Place `<button type="button">` inside `<th aria-sort="ascending|descending|none">` so column sorting works reliably via keyboard and announces sort direction.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Table Sort
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/
- **Tags**: tables, sorting, aria-sort, headers

## Implementation Pattern

```tsx
<th scope="col" aria-sort={sortBy === 'latency' ? sortDir : 'none'}>
  <button type="button" onClick={() => toggleSort('latency')} className="inline-flex items-center gap-1 font-mono">
    <span>P50 Latency</span>
    <span aria-hidden="true">{sortBy === 'latency' ? (sortDir === 'ascending' ? '↑' : '↓') : '↕'}</span>
  </button>
</th>
```

## Common Pitfalls to Avoid

- Attaching `onClick` directly to `<th>` instead of an inner `<button>` makes sorting unreachable via Tab key
- Omitting `aria-sort` leaves screen reader users unsure whether the column is sorted ascending or descending

## Verification Checklist

- [ ] Sortable headers contain a native `<button>` inside `<th aria-sort=...>`
- [ ] Active sort column clearly highlights direction with an unambiguous arrow icon
