---
name: click-outside-dismiss-hook
title: "Reliable Outside-Click & Escape Dismissal Hook"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Overlays & Focus"
difficulty: Foundational
version: "1.0.0"
standards: ["DOM Events"]
tags: ["click-outside", "escape", "dropdown", "hooks"]
---

# Reliable Outside-Click & Escape Dismissal Hook

> **Domain**: Interactions & Micro-UX / Overlays & Focus · **Difficulty**: Foundational

## Summary

Dismiss non-modal dropdowns and popovers reliably on `pointerdown` outside the container or Escape key while ignoring clicks inside trigger and portaled content.

## Authoritative Standards & Reference

- **Standards**: DOM Events
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Node/contains
- **Tags**: click-outside, escape, dropdown, hooks

## Implementation Pattern

```ts
export function useDismissOnOutside(ref: React.RefObject<HTMLElement | null>, open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [ref, open, onClose]);
}
```

## Common Pitfalls to Avoid

- Listening to `click` instead of `pointerdown` allows a click on the trigger button that unmounts itself to misbehave or reopen immediately
- Leaving listeners attached even while `open === false`

## Verification Checklist

- [ ] Attaches listeners strictly when `open === true` and cleans up on unmount
- [ ] Escape key stops propagation when closing a nested popover inside a modal
