---
name: inline-filter-search-header
title: "Unified Catalog Toolbar (Search + Facets + Live Counter)"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Search & Filtering"
difficulty: Foundational
version: "1.0.0"
standards: ["Catalog UX Patterns"]
tags: ["catalog-toolbar", "search", "filter-bar", "ergonomics"]
---

# Unified Catalog Toolbar (Search + Facets + Live Counter)

> **Domain**: Modern Interfaces / Search & Filtering · **Difficulty**: Foundational

## Summary

Consolidate catalog search input, clear button, key dropdown/chip filters, and a live results counter into one balanced control band above the grid.

## Authoritative Standards & Reference

- **Standards**: Catalog UX Patterns
- **Reference**: https://www.nngroup.com/articles/site-search-suggestions/
- **Tags**: catalog-toolbar, search, filter-bar, ergonomics

## Implementation Pattern

```tsx
<div className="flex flex-col md:flex-row md:items-center gap-3">
  <div className="relative flex-1">
    <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search 466 UI/UX skills..." aria-label="Search UI/UX skills" className="w-full pl-10 pr-9 py-2.5 rounded-xl" />
    {q && <button type="button" onClick={() => setQ('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2">×</button>}
  </div>
  <output aria-live="polite" className="text-xs font-mono text-slate-400 shrink-0">{filteredCount} of {totalCount} skills</output>
</div>
```

## Common Pitfalls to Avoid

- Omitting a Clear (`×`) button forces users to manually select-all and backspace inside search inputs
- Triggering full page reloads on every filter change destroys rapid exploratory browsing

## Verification Checklist

- [ ] Search input includes explicit `aria-label` and one-click clear button when non-empty
- [ ] Filtered count updates inside an `<output aria-live="polite">` element
