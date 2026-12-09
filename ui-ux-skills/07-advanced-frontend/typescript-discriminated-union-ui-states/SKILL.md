---
name: typescript-discriminated-union-ui-states
title: "Impossible-State-Proof Async UI with Discriminated Unions"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Frontend Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["TypeScript Handbook — Narrowing & Discriminated Unions"]
tags: ["typescript", "state-machines", "discriminated-unions", "async-ui"]
---

# Impossible-State-Proof Async UI with Discriminated Unions

> **Domain**: Advanced Frontend / Frontend Architecture · **Difficulty**: Foundational

## Summary

Model async view states as a TypeScript discriminated union (`idle | loading | error | success`) instead of 4 independent booleans (`isLoading`, `isError`, `data`, `error`) so contradictory states like showing both a spinner and an error banner are compile-time impossible.

## Authoritative Standards & Reference

- **Standards**: TypeScript Handbook — Narrowing & Discriminated Unions
- **Reference**: https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions
- **Tags**: typescript, state-machines, discriminated-unions, async-ui

## Implementation Pattern

```ts
export type AsyncViewState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; data: T };
```

## Common Pitfalls to Avoid

- Tracking separate `isLoading` and `error` flags routinely forgets to clear `error` on retry or forgets to clear `isLoading` in `catch` blocks
- Using `data?: T` forces defensive optional chaining everywhere even after the success branch is verified

## Verification Checklist

- [ ] Exhaustive `switch (state.status)` handles loading, error, empty, and ready states explicitly
- [ ] Impossible combinations (e.g., `loading` + `error` simultaneously) cannot compile
