---
name: web-worker-offload-search-indexing
title: "Off-Main-Thread Search & Parsing with Web Workers"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Rendering Performance"
difficulty: Advanced
version: "1.0.0"
standards: ["HTML Living Standard — Web Workers"]
tags: ["web-workers", "fuzzy-search", "off-main-thread", "inp"]
---

# Off-Main-Thread Search & Parsing with Web Workers

> **Domain**: Advanced Frontend / Rendering Performance · **Difficulty**: Advanced

## Summary

Move heavy client-side fuzzy indexing, Markdown/AST parsing, or CSV imports over 10,000+ rows into a dedicated Web Worker so typing, scrolling, and hover states stay locked at 60fps.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard — Web Workers
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers
- **Tags**: web-workers, fuzzy-search, off-main-thread, inp

## Implementation Pattern

```ts
const worker = new Worker(new URL('./search.worker.ts', import.meta.url), { type: 'module' });
worker.postMessage({ type: 'query', term, requestId });
worker.onmessage = (e) => {
  if (e.data.requestId === latestRequestId) setResults(e.data.hits);
};
```

## Common Pitfalls to Avoid

- Posting a 10MB JSON object via `postMessage()` on every keystroke spends more time in structured cloning than searching—load the index once inside the worker and only pass query strings
- Forgetting `requestId` guards lets an older worker response overwrite a newer query

## Verification Checklist

- [ ] Keeps large datasets resident inside the worker and passes only compact query/ID messages
- [ ] Terminates worker cleanly (`worker.terminate()`) on unmount
