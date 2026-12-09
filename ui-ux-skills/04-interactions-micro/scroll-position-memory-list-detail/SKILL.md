---
name: scroll-position-memory-list-detail
title: "Scroll Position Preservation on Back Navigation"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Search & Navigation"
difficulty: Intermediate
version: "1.0.0"
standards: ["History API", "Catalog UX"]
tags: ["scroll-restoration", "back-navigation", "catalog", "ux"]
---

# Scroll Position Preservation on Back Navigation

> **Domain**: Interactions & Micro-UX / Search & Navigation · **Difficulty**: Intermediate

## Summary

Restore the user’s exact catalog scroll offset and loaded page count when closing an inspector or returning from a detail route so they never lose their place.

## Authoritative Standards & Reference

- **Standards**: History API, Catalog UX
- **Reference**: https://www.nngroup.com/articles/infinite-scrolling-tips/
- **Tags**: scroll-restoration, back-navigation, catalog, ux

## Implementation Pattern

```ts
// Save and restore list scroll offset keyed by route/tab
const savedOffsets = new Map<string, number>();
export function saveScroll(key: string) { savedOffsets.set(key, window.scrollY); }
export function restoreScroll(key: string) {
  const y = savedOffsets.get(key) ?? 0;
  requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior }));
}
```

## Common Pitfalls to Avoid

- Resetting a 400-item catalog back to card #1 after inspecting card #180 forces infuriating re-scrolling
- Restoring scroll offset before async list items finish rendering clamps scroll to 0

## Verification Checklist

- [ ] Closing a detail modal keeps the exact underlying scroll position untouched
- [ ] Returning from detail routes restores both loaded slice count and scroll offset
