---
name: html-native-dialog-modal
title: "Accessible Top-Layer Modals with Native `<dialog>`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern Web Platform"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Living Standard — dialog element"]
tags: ["dialog", "modal", "top-layer", "backdrop", "inert"]
---

# Accessible Top-Layer Modals with Native `<dialog>`

> **Domain**: Advanced Frontend / Modern Web Platform · **Difficulty**: Intermediate

## Summary

Use `<dialog>` with `showModal()`, `::backdrop`, and `closedby="any"` (or backdrop click handler) to get automatic top-layer rendering, inert background documents, Escape dismissal, and focus restoration.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard — dialog element
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog
- **Tags**: dialog, modal, top-layer, backdrop, inert

## Implementation Pattern

```tsx
useEffect(() => {
  const el = dialogRef.current;
  if (!el) return;
  if (open && !el.open) el.showModal();
  if (!open && el.open) el.close();
}, [open]);
```

## Common Pitfalls to Avoid

- Calling `dialog.show()` or setting the `open` attribute directly opens a non-modal dialog without backdrop, Escape close, or background inertness
- Not syncing the native `onCancel`/`onClose` event back to React `open` state leaves the component out of sync after pressing Escape

## Verification Checklist

- [ ] Always invokes `showModal()` for modal dialogs and syncs `onClose` back to state
- [ ] Styles `dialog::backdrop` with translucent dark scrim and supports Escape dismissal
