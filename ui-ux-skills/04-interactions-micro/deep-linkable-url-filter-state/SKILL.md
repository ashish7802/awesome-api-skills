---
name: deep-linkable-url-filter-state
title: "Shareable URL Query-Param State Sync"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Search & Navigation"
difficulty: Intermediate
version: "1.0.0"
standards: ["URLSearchParams API", "History API"]
tags: ["url-state", "deep-linking", "filters", "history"]
---

# Shareable URL Query-Param State Sync

> **Domain**: Interactions & Micro-UX / Search & Navigation · **Difficulty**: Intermediate

## Summary

Sync active tabs, search queries, filters, and sort orders to URL query parameters (`URLSearchParams`) using `replaceState` so links are shareable and Back works naturally.

## Authoritative Standards & Reference

- **Standards**: URLSearchParams API, History API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams
- **Tags**: url-state, deep-linking, filters, history

## Implementation Pattern

```ts
export function syncFilterUrl(params: Record<string, string>) {
  const url = new URL(window.location.href);
  for (const [k, v] of Object.entries(params)) {
    if (v && v !== 'All') url.searchParams.set(k, v);
    else url.searchParams.delete(k);
  }
  window.history.replaceState(null, '', url.toString());
}
```

## Common Pitfalls to Avoid

- Calling `history.pushState` on every search keystroke pollutes browser history with 20 broken Back entries
- Leaving default `"All"` or empty params in URLs creates messy links

## Verification Checklist

- [ ] Uses `replaceState` for live typing/filters and `pushState` for distinct view transitions
- [ ] Reloading or pasting a filtered URL restores the exact view cleanly
