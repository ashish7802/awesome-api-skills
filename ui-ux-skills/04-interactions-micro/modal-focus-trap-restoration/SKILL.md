---
name: modal-focus-trap-restoration
title: "Modal Focus Trap & Trigger Focus Restoration"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Keyboard UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA APG Dialog Modal", "HTML Dialog"]
tags: ["focus-trap", "focus-restoration", "modal", "keyboard"]
---

# Modal Focus Trap & Trigger Focus Restoration

> **Domain**: Interactions & Micro-UX / Keyboard UX · **Difficulty**: Intermediate

## Summary

Move focus into newly opened dialogs, cycle Tab/Shift+Tab strictly within modal controls, and restore focus to the invoking trigger button upon close.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Dialog Modal, HTML Dialog
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
- **Tags**: focus-trap, focus-restoration, modal, keyboard

## Implementation Pattern

```ts
export function useRestoreFocus(isOpen: boolean) {
  const previousRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (isOpen) {
      previousRef.current = document.activeElement as HTMLElement | null;
      return () => { previousRef.current?.focus(); };
    }
  }, [isOpen]);
}
```

## Common Pitfalls to Avoid

- Closing a modal without restoring focus drops keyboard users all the way back to `<body>` at the top of the document
- Allowing Tab to escape behind a dark modal backdrop into hidden page links

## Verification Checklist

- [ ] Prefer native `<dialog>.showModal()` or mark sibling app root `inert` while modal is open
- [ ] Closing via Escape, Close button, or backdrop click restores focus to the opener
