---
name: autosave-dirty-state-guard
title: "Debounced Autosave & Unsaved Changes Navigation Guard"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML beforeunload Event"]
tags: ["autosave", "dirty-state", "beforeunload", "data-loss"]
---

# Debounced Autosave & Unsaved Changes Navigation Guard

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Intermediate

## Summary

Persist document edits automatically after brief idle pause (600–1000ms) with a live status indicator, and warn via `beforeunload` only when dirty unsaved edits exist.

## Authoritative Standards & Reference

- **Standards**: HTML beforeunload Event
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event
- **Tags**: autosave, dirty-state, beforeunload, data-loss

## Implementation Pattern

```ts
useEffect(() => {
  if (!isDirty) return;
  const onBeforeUnload = (e: BeforeUnloadEvent) => {
    e.preventDefault();
    e.returnValue = '';
  };
  window.addEventListener('beforeunload', onBeforeUnload);
  return () => window.removeEventListener('beforeunload', onBeforeUnload);
}, [isDirty]);
```

## Common Pitfalls to Avoid

- Leaving a `beforeunload` listener registered unconditionally disables browser back-forward cache (bfcache) and annoys users leaving clean pages
- Auto-saving on every keystroke without debouncing floods API endpoints and races older responses against newer edits

## Verification Checklist

- [ ] Registers `beforeunload` strictly when `isDirty === true` and unregisters immediately on save
- [ ] Displays clear Saving / Saved / Save Failed status indicator
