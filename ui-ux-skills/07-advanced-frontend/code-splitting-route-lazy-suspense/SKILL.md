---
name: code-splitting-route-lazy-suspense
title: "Route & Heavy-Widget Code Splitting (`React.lazy` + `Suspense`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Rendering Performance"
difficulty: Intermediate
version: "1.0.0"
standards: ["ECMAScript Dynamic import()", "React Suspense"]
tags: ["code-splitting", "react-lazy", "suspense", "bundle-size"]
---

# Route & Heavy-Widget Code Splitting (`React.lazy` + `Suspense`)

> **Domain**: Advanced Frontend / Rendering Performance · **Difficulty**: Intermediate

## Summary

Keep the initial JavaScript bundle lean by lazy-loading heavy secondary views (interactive graphs, code editors, markdown previewers) with `React.lazy()` wrapped in a layout-matched `<Suspense>` skeleton.

## Authoritative Standards & Reference

- **Standards**: ECMAScript Dynamic import(), React Suspense
- **Reference**: https://react.dev/reference/react/lazy
- **Tags**: code-splitting, react-lazy, suspense, bundle-size

## Implementation Pattern

```tsx
const KnowledgeGraphView = React.lazy(() =>
  import('./components/KnowledgeGraphView').then((m) => ({ default: m.KnowledgeGraphView }))
);
// Wrap in <Suspense fallback={<GraphSkeleton />}> inside the view switch
```

## Common Pitfalls to Avoid

- Calling `React.lazy()` inside a component body instead of at module top-level recreates the lazy component on every render and unmounts state
- Splitting tiny 2KB components adds extra HTTP waterfalls that make navigation slower than bundling them

## Verification Checklist

- [ ] Declares `React.lazy()` imports strictly at top-level module scope
- [ ] Matches `<Suspense fallback>` dimensions to the loaded view to prevent CLS
