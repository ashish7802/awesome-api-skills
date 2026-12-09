---
name: css-opacity-stagger-grid-filter
title: "Calm Zero-Jank Filter Transition for Large Catalogs"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Performance"
difficulty: Foundational
version: "1.0.0"
standards: ["Core Web Vitals INP"]
tags: ["filtering", "inp", "catalog", "restraint"]
---

# Calm Zero-Jank Filter Transition for Large Catalogs

> **Domain**: Animations & Motion / Motion Performance · **Difficulty**: Foundational

## Summary

Keep large catalog filtering (100–500+ items) instantaneous without running 400 simultaneous layout morphs that lock the main thread.

## Authoritative Standards & Reference

- **Standards**: Core Web Vitals INP
- **Reference**: https://web.dev/articles/inp
- **Tags**: filtering, inp, catalog, restraint

## Implementation Pattern

```tsx
// Use React useDeferredValue so search input stays 100% responsive while large grids re-filter
const deferredQuery = useDeferredValue(searchQuery);
const filtered = useMemo(() => filterItems(items, deferredQuery), [items, deferredQuery]);
```

## Common Pitfalls to Avoid

- Wrapping 450 catalog cards in animated layout-morph wrappers causes multi-second typing lag on every keystroke
- Debouncing local in-memory search by 500ms makes instant client-side catalogs feel broken

## Verification Checklist

- [ ] Typing in catalog search keeps INP < 50ms even with 450+ records
- [ ] Paginates/slices visible DOM nodes cleanly (e.g., 24–36 cards per page)
