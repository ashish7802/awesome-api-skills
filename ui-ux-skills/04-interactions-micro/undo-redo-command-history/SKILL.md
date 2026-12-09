---
name: undo-redo-command-history
title: "Undo/Redo Stack (`Cmd+Z` / `Cmd+Shift+Z`) & Soft-Delete Undo"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "State & Feedback"
difficulty: Intermediate
version: "1.0.0"
standards: ["Nielsen Heuristic #3", "HCI"]
tags: ["undo", "redo", "history-stack", "editing"]
---

# Undo/Redo Stack (`Cmd+Z` / `Cmd+Shift+Z`) & Soft-Delete Undo

> **Domain**: Interactions & Micro-UX / State & Feedback · **Difficulty**: Intermediate

## Summary

Empower fearless editing by maintaining bounded immutable past/future history stacks in editors and timed Undo toasts for list item deletions.

## Authoritative Standards & Reference

- **Standards**: Nielsen Heuristic #3, HCI
- **Reference**: https://www.nngroup.com/articles/user-control-and-freedom/
- **Tags**: undo, redo, history-stack, editing

## Implementation Pattern

```ts
export interface HistoryState<T> { past: T[]; present: T; future: T[]; }
export function undo<T>(h: HistoryState<T>): HistoryState<T> {
  if (h.past.length === 0) return h;
  const previous = h.past[h.past.length - 1];
  return { past: h.past.slice(0, -1), present: previous, future: [h.present, ...h.future] };
}
```

## Common Pitfalls to Avoid

- Storing unbounded full-document clones on every single keystroke leaks gigabytes of RAM—coalesce rapid typing bursts and cap history length (e.g. 50–100 states)
- Intercepting `Cmd+Z` globally while a native `<input>` has focus breaks standard browser text undo

## Verification Checklist

- [ ] Supports both `Cmd+Z` / `Ctrl+Z` (Undo) and `Cmd+Shift+Z` / `Ctrl+Y` (Redo)
- [ ] Shows disabled state clearly when past or future stack is empty
