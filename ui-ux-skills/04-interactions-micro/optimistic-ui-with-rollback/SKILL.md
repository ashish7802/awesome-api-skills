---
name: optimistic-ui-with-rollback
title: "Optimistic UI Mutations with Safe Error Rollback"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "State & Feedback"
difficulty: Intermediate
version: "1.0.0"
standards: ["React useOptimistic", "Perceived Performance"]
tags: ["optimistic-ui", "rollback", "latency", "mutations"]
---

# Optimistic UI Mutations with Safe Error Rollback

> **Domain**: Interactions & Micro-UX / State & Feedback · **Difficulty**: Intermediate

## Summary

Apply instant local state updates on user actions (likes, bookmarks, status toggles, reorders) and roll back cleanly with an inline error toast if the server request fails.

## Authoritative Standards & Reference

- **Standards**: React useOptimistic, Perceived Performance
- **Reference**: https://react.dev/reference/react/useOptimistic
- **Tags**: optimistic-ui, rollback, latency, mutations

## Implementation Pattern

```ts
export async function toggleBookmarkOptimistic(
  prev: boolean,
  setBookmarked: (v: boolean) => void,
  persist: (next: boolean) => Promise<void>
) {
  const next = !prev;
  setBookmarked(next);
  try {
    await persist(next);
  } catch (err) {
    setBookmarked(prev); // Deterministic rollback on failure
    throw err;
  }
}
```

## Common Pitfalls to Avoid

- Using optimistic UI for irreversible financial charges or permanent deletions where rollback is misleading
- Failing to handle out-of-order responses when users rapidly toggle the same switch 4 times

## Verification Checklist

- [ ] Rollback restores the exact prior snapshot and explains why the change could not be saved
- [ ] In-flight mutations reconcile cleanly against canonical server responses
