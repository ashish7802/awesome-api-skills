---
name: url-search-params-shareable-state
title: "Deep-Linkable Filter & View State via `URLSearchParams`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Frontend Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["WHATWG URL Standard", "History API"]
tags: ["url-state", "URLSearchParams", "deep-linking", "ux"]
---

# Deep-Linkable Filter & View State via `URLSearchParams`

> **Domain**: Advanced Frontend / Frontend Architecture · **Difficulty**: Foundational

## Summary

Synchronize active search queries, category tabs, sort orders, and pagination with URL query parameters via `history.replaceState` so users can refresh, bookmark, or share exact filtered views.

## Authoritative Standards & Reference

- **Standards**: WHATWG URL Standard, History API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams
- **Tags**: url-state, URLSearchParams, deep-linking, ux

## Implementation Pattern

```ts
export function syncFilterUrl(params: Record<string, string>) {
  const url = new URL(window.location.href);
  Object.entries(params).forEach(([k, v]) => (v ? url.searchParams.set(k, v) : url.searchParams.delete(k)));
  window.history.replaceState(null, '', url);
}
```

## Common Pitfalls to Avoid

- Calling `history.pushState` on every keystroke inside a search box pollutes the browser Back button with 20 partial query entries—use `replaceState` for live typing
- Trusting URL parameters without validating against allowed enum values can break filters or select boxes

## Verification Checklist

- [ ] Uses `replaceState` for incremental typing and `pushState` for distinct view transitions
- [ ] Sanitizes and validates URL parameters against known filter options on mount
