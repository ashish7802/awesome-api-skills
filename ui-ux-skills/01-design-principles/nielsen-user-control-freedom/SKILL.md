---
name: nielsen-user-control-freedom
title: "Heuristic #3: User Control and Freedom"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Usability Heuristics"
difficulty: Foundational
version: "1.0.0"
standards: ["Nielsen 10 Heuristics"]
tags: ["heuristics", "undo", "cancel", "navigation"]
---

# Heuristic #3: User Control and Freedom

> **Domain**: Design Principles / Usability Heuristics · **Difficulty**: Foundational

## Summary

Provide clearly marked emergency exits—Cancel, Back, Undo, and Reset—so users explore confidently without fear of getting trapped.

## Authoritative Standards & Reference

- **Standards**: Nielsen 10 Heuristics
- **Reference**: https://www.nngroup.com/articles/user-control-and-freedom/
- **Tags**: heuristics, undo, cancel, navigation

## Implementation Pattern

```tsx
function DeleteWithUndoToast({ onUndo }: { onUndo: () => void }) {
  return (
    <div role="status" className="flex items-center gap-3 rounded-lg bg-slate-900 px-4 py-2.5">
      <span>Item moved to trash</span>
      <button type="button" onClick={onUndo} className="font-semibold text-sky-400 underline">Undo</button>
    </div>
  );
}
```

## Common Pitfalls to Avoid

- Opening multi-step modals or drawers without a clear Close/Cancel exit or Escape support
- Permanently deleting user work on a single click without Undo or confirmation

## Verification Checklist

- [ ] Reversible destructive actions prefer Undo toasts over annoying confirmation dialogs
- [ ] Irreversible destructive actions require explicit typed or named confirmation
