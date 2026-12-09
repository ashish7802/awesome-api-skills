---
name: structured-clone-immutable-state
title: "Safe Deep State Cloning with Native `structuredClone()`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Frontend Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["HTML Living Standard — Structured Clone Algorithm"]
tags: ["structuredClone", "immutability", "undo-redo", "forms"]
---

# Safe Deep State Cloning with Native `structuredClone()`

> **Domain**: Advanced Frontend / Frontend Architecture · **Difficulty**: Foundational

## Summary

Create deep immutable snapshots for undo/redo history stacks, form draft resets, and playground config editors using built-in `structuredClone()` without `JSON.parse(JSON.stringify())` data loss or lodash bloat.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard — Structured Clone Algorithm
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone
- **Tags**: structuredClone, immutability, undo-redo, forms

## Implementation Pattern

```ts
export function pushHistory<T>(stack: T[], current: T, max = 30): T[] {
  const snapshot = structuredClone(current);
  return [...stack.slice(-(max - 1)), snapshot];
}
```

## Common Pitfalls to Avoid

- Passing objects containing functions, DOM nodes, or React elements into `structuredClone()` throws `DataCloneError`—clone pure serializable state data only
- Mutating nested arrays inside React state without cloning breaks shallow equality checks and hides re-renders

## Verification Checklist

- [ ] Separates serializable UI draft state from class instances/callbacks before cloning
- [ ] Caps undo/redo snapshot stacks to a bounded length (e.g., 30–50 entries)
