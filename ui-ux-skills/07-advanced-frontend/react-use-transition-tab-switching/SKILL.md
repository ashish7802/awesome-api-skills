---
name: react-use-transition-tab-switching
title: "Interruptible View & Filter Transitions with `useTransition`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "React Concurrent UI"
difficulty: Intermediate
version: "1.0.0"
standards: ["React 18/19 Concurrent Rendering"]
tags: ["useTransition", "react", "interruptible-ui", "tabs"]
---

# Interruptible View & Filter Transitions with `useTransition`

> **Domain**: Advanced Frontend / React Concurrent UI · **Difficulty**: Intermediate

## Summary

Wrap expensive tab switches, domain filter clicks, and large table sorts in `startTransition` so React remains immediately interruptible if the user clicks a different tab mid-render.

## Authoritative Standards & Reference

- **Standards**: React 18/19 Concurrent Rendering
- **Reference**: https://react.dev/reference/react/useTransition
- **Tags**: useTransition, react, interruptible-ui, tabs

## Implementation Pattern

```tsx
const [isPending, startTransition] = useTransition();
const selectDomain = (domainId: string) => {
  startTransition(() => {
    setSelectedDomain(domainId);
    setVisibleCount(36);
  });
};
```

## Common Pitfalls to Avoid

- Wrapping controlled `<input value={val}>` state updates inside `startTransition` breaks cursor position and input responsiveness
- Forgetting to surface `isPending` indicator on slow async/heavy transitions makes the UI appear frozen

## Verification Checklist

- [ ] Controlled text input state stays urgent; heavy list/tab switches run inside `startTransition`
- [ ] Rapidly clicking between tabs never locks the browser UI
