---
name: debounced-abortable-live-search
title: "Debounced Remote Search with `AbortController` Race Prevention"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Search & Navigation"
difficulty: Intermediate
version: "1.0.0"
standards: ["Fetch API", "AbortController"]
tags: ["debounce", "abort-controller", "race-condition", "live-search"]
---

# Debounced Remote Search with `AbortController` Race Prevention

> **Domain**: Interactions & Micro-UX / Search & Navigation · **Difficulty**: Intermediate

## Summary

Debounce network search calls by 200–300ms and cancel superseded requests via `AbortController` so slow earlier responses never overwrite fresh query results.

## Authoritative Standards & Reference

- **Standards**: Fetch API, AbortController
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/AbortController
- **Tags**: debounce, abort-controller, race-condition, live-search

## Implementation Pattern

```ts
useEffect(() => {
  const controller = new AbortController();
  const timer = setTimeout(async () => {
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: controller.signal });
      setResults(await res.json());
    } catch (err) {
      if ((err as Error).name !== 'AbortError') setError('Search failed');
    }
  }, 220);
  return () => { clearTimeout(timer); controller.abort(); };
}, [query]);
```

## Common Pitfalls to Avoid

- Ignoring request ordering lets a slow 900ms response for `"st"` overwrite a fast 120ms response for `"stripe"`
- Treating `AbortError` as a user-facing error flashes red error banners on normal typing

## Verification Checklist

- [ ] Cancels prior in-flight requests cleanly via `AbortController`
- [ ] Silently ignores `AbortError` while surfacing genuine network errors
