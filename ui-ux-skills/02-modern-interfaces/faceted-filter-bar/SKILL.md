---
name: faceted-filter-bar
title: "Faceted Search & Multi-Attribute Filter Bar"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Search & Filtering"
difficulty: Intermediate
version: "1.0.0"
standards: ["Information Architecture", "NN/g"]
tags: ["faceted-search", "filters", "catalog", "counts"]
---

# Faceted Search & Multi-Attribute Filter Bar

> **Domain**: Modern Interfaces / Search & Filtering · **Difficulty**: Intermediate

## Summary

Combine instant keyword search with discrete facet filters, live item counts per option, active filter summary, and one-click Reset.

## Authoritative Standards & Reference

- **Standards**: Information Architecture, NN/g
- **Reference**: https://www.nngroup.com/articles/filters-vs-facets/
- **Tags**: faceted-search, filters, catalog, counts

## Implementation Pattern

```tsx
<div className="flex flex-wrap items-center gap-2">
  {activeFilters.map((f) => (
    <button key={f.key} type="button" onClick={() => removeFilter(f.key)}
      aria-label={`Remove ${f.label} filter`} className="px-2.5 py-1 rounded-md text-xs bg-sky-500/15 text-sky-300">
      {f.label} ×
    </button>
  ))}
  {activeFilters.length > 0 && <button type="button" onClick={resetAll}>Clear all</button>}
</div>
```

## Common Pitfalls to Avoid

- Allowing filter combinations that dead-end on 0 items without providing a prominent one-click Reset button
- Hiding live matching counts forces users to guess how many results remain

## Verification Checklist

- [ ] Every active filter can be cleared individually or reset all at once
- [ ] Result count updates live as users type or toggle facets
