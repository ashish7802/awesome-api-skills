---
name: data-table-ux-design-standards
title: "Enterprise Data Table UX Standards (Alignment, Sorting, Density)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Interaction Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["NN/g Data Tables Design Guidelines", "WAI-ARIA Table Pattern"]
tags: ["data-tables", "alignment", "sorting", "enterprise-ux"]
---

# Enterprise Data Table UX Standards (Alignment, Sorting, Density)

> **Domain**: UX Research & Systems / Interaction Architecture · **Difficulty**: Intermediate

## Summary

Left-align text columns, right-align numeric/currency columns with `tabular-nums`, keep headers sticky on scroll, display clear `aria-sort` indicators, and preserve row scannability with subtle hover highlights rather than heavy grid cages.

## Authoritative Standards & Reference

- **Standards**: NN/g Data Tables Design Guidelines, WAI-ARIA Table Pattern
- **Reference**: https://www.nngroup.com/articles/data-tables/
- **Tags**: data-tables, alignment, sorting, enterprise-ux

## Implementation Pattern

```html
<th scope="col" aria-sort="descending" class="text-right tabular-nums px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
  <button type="button" class="inline-flex items-center gap-1 hover:text-white">Latency (ms) ↓</button>
</th>
```

## Common Pitfalls to Avoid

- Center-aligning every column in a data table destroys vertical eye-scanning lines for both text and numbers
- Putting clickable sort handlers directly on `<th>` without an inner `<button>` makes column sorting unreachable via keyboard

## Verification Checklist

- [ ] Text left-aligned, numbers right-aligned with `tabular-nums`, headers matched to column alignment
- [ ] Sortable column headers use `<button>` inside `<th>` and announce `aria-sort`
