---
name: abort-controller-race-free-fetching
title: "Race-Condition-Free Typeahead & Async UI with `AbortController`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Frontend Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["WHATWG Fetch Standard — AbortController"]
tags: ["AbortController", "race-condition", "fetch", "typeahead"]
---

# Race-Condition-Free Typeahead & Async UI with `AbortController`

> **Domain**: Advanced Frontend / Frontend Architecture · **Difficulty**: Intermediate

## Summary

Cancel stale in-flight `fetch()` requests using `AbortController` inside `useEffect` cleanup so an older slow search response never overwrites newer search results.

## Authoritative Standards & Reference

- **Standards**: WHATWG Fetch Standard — AbortController
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/AbortController
- **Tags**: AbortController, race-condition, fetch, typeahead

## Implementation Pattern

```ts
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: controller.signal })
    .then((r) => r.json())
    .then(setResults)
    .catch((err) => { if (err.name !== 'AbortError') setError(err.message); });
  return () => controller.abort();
}, [query]);
```

## Common Pitfalls to Avoid

- Treating intentional `AbortError` rejections as user-visible network error banners flashes red error alerts while typing
- Ignoring request cancellation allows a 900ms response for `"re"` to overwrite a 120ms response for `"react"`

## Verification Checklist

- [ ] Every parameter-dependent async effect cancels prior requests on change and unmount
- [ ] Silently ignores `AbortError` while surfacing genuine HTTP/network failures
