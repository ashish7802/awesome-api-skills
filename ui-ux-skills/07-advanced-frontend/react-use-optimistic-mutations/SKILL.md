---
name: react-use-optimistic-mutations
title: "Instant Mutation Feedback with React `useOptimistic`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "React Concurrent UI"
difficulty: Advanced
version: "1.0.0"
standards: ["React 19 Actions & Optimistic UI"]
tags: ["useOptimistic", "optimistic-ui", "react", "mutations"]
---

# Instant Mutation Feedback with React `useOptimistic`

> **Domain**: Advanced Frontend / React Concurrent UI · **Difficulty**: Advanced

## Summary

Display immediate optimistic UI updates for bookmarks, checklist toggles, and comment submissions via `useOptimistic`, automatically reverting cleanly if the async server action fails.

## Authoritative Standards & Reference

- **Standards**: React 19 Actions & Optimistic UI
- **Reference**: https://react.dev/reference/react/useOptimistic
- **Tags**: useOptimistic, optimistic-ui, react, mutations

## Implementation Pattern

```tsx
const [optimisticSaved, setOptimisticSaved] = useOptimistic(
  saved,
  (_current: boolean, next: boolean) => next
);
async function toggleSave() {
  setOptimisticSaved(!optimisticSaved);
  await savePreference(!saved);
}
```

## Common Pitfalls to Avoid

- Showing an optimistic success toast without handling rollback errors silently drops user data on network failure
- Firing duplicate mutations when users double-click rapidly instead of disabling or coalescing in-flight requests

## Verification Checklist

- [ ] UI responds in `< 16ms` and automatically reconciles or displays an actionable retry on error
- [ ] Distinguishes pending optimistic items cleanly when needed
