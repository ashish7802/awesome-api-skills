---
name: keyboard-modal-initial-focus
title: "Safe Initial Focus Placement in Dialogs"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Overlays & Focus"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA APG Dialog Modal"]
tags: ["initial-focus", "dialog", "safety", "keyboard"]
---

# Safe Initial Focus Placement in Dialogs

> **Domain**: Interactions & Micro-UX / Overlays & Focus · **Difficulty**: Foundational

## Summary

Place initial dialog focus thoughtfully: on the primary search input for Search dialogs, on the safe Cancel button for destructive confirmations, or on the dialog heading/container for reading modals.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Dialog Modal
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
- **Tags**: initial-focus, dialog, safety, keyboard

## Implementation Pattern

```ts
// Destructive alertdialog: focus the safe Cancel button, NEVER the destructive Delete button
useEffect(() => {
  if (open) cancelButtonRef.current?.focus();
}, [open]);
```

## Common Pitfalls to Avoid

- Auto-focusing the bottom Close button inside a tall scrollable modal scrolls the entire modal body straight to the bottom on open
- Auto-focusing a red Delete button causes accidental Enter-key deletions

## Verification Checklist

- [ ] Tall informational modals focus the top heading (`tabIndex={-1}`) or close button so users start at the top
- [ ] Destructive dialogs focus Cancel or confirmation input
