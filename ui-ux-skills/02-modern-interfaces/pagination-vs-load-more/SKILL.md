---
name: pagination-vs-load-more
title: "Pagination vs Load-More Catalog Navigation"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Search & Filtering"
difficulty: Intermediate
version: "1.0.0"
standards: ["NN/g Pagination Research"]
tags: ["pagination", "load-more", "catalog", "navigation"]
---

# Pagination vs Load-More Catalog Navigation

> **Domain**: Modern Interfaces / Search & Filtering · **Difficulty**: Intermediate

## Summary

Use numbered pagination or explicit "Load more" buttons (with total count display) for large catalogs so users can reach the footer and keep stable back-button history.

## Authoritative Standards & Reference

- **Standards**: NN/g Pagination Research
- **Reference**: https://www.nngroup.com/articles/infinite-scrolling-tips/
- **Tags**: pagination, load-more, catalog, navigation

## Implementation Pattern

```tsx
<div className="flex flex-col items-center gap-2 pt-6">
  <p className="text-xs font-mono text-slate-400">Showing {visible.length} of {filtered.length} skills</p>
  {visible.length < filtered.length && (
    <button type="button" onClick={() => setLimit((n) => n + 24)}
      className="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-white">
      Load 24 more skills
    </button>
  )}
</div>
```

## Common Pitfalls to Avoid

- Using infinite scroll on catalog pages with a footer makes the footer permanently unreachable
- Rendering 500+ complex DOM cards simultaneously on first mount degrades INP and scroll frame rate

## Verification Checklist

- [ ] Shows exact visible vs total count ("Showing 36 of 466")
- [ ] Resets pagination cleanly whenever search or filter criteria change
