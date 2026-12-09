---
name: optimistic-tab-prefetch-hover
title: "Intentional Data Prefetch on Hover/Focus Intent"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Search & Navigation"
difficulty: Intermediate
version: "1.0.0"
standards: ["Perceived Performance"]
tags: ["prefetch", "hover-intent", "perceived-speed", "navigation"]
---

# Intentional Data Prefetch on Hover/Focus Intent

> **Domain**: Interactions & Micro-UX / Search & Navigation · **Difficulty**: Intermediate

## Summary

Warm detail payloads or route chunks cleanly on `pointerenter` (after ~80ms intent) or `focus` so clicking feels instantaneous without wasting bandwidth on drive-by hovers.

## Authoritative Standards & Reference

- **Standards**: Perceived Performance
- **Reference**: https://web.dev/articles/speculative-loading
- **Tags**: prefetch, hover-intent, perceived-speed, navigation

## Implementation Pattern

```ts
export function createIntentPrefetch(load: () => void, delayMs = 80) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return {
    onPointerEnter: () => { timer = setTimeout(load, delayMs); },
    onPointerLeave: () => { clearTimeout(timer); },
    onFocus: () => { load(); },
  };
}
```

## Common Pitfalls to Avoid

- Prefetching heavy endpoints unconditionally on every card mouseover during fast scrolling floods the server with 40 wasted requests
- Prefetching on `navigator.connection?.saveData === true` wastes metered mobile user bandwidth

## Verification Checklist

- [ ] Respects `navigator.connection?.saveData` and deduplicates already-cached keys
- [ ] Uses a short 60–100ms dwell delay before firing network prefetch
