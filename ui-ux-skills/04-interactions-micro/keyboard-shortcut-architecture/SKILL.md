---
name: keyboard-shortcut-architecture
title: "Safe Global Keyboard Shortcut Architecture"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Keyboard UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.1.4 Character Key Shortcuts"]
tags: ["shortcuts", "keyboard", "hotkeys", "wcag-2-1-4"]
---

# Safe Global Keyboard Shortcut Architecture

> **Domain**: Interactions & Micro-UX / Keyboard UX · **Difficulty**: Intermediate

## Summary

Design ergonomic keyboard shortcuts that ignore editable targets (`input`, `textarea`, `select`, `contentEditable`), respect OS modifier conventions, and expose a discoverable `?` legend.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.1.4 Character Key Shortcuts
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html
- **Tags**: shortcuts, keyboard, hotkeys, wcag-2-1-4

## Implementation Pattern

```ts
export function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
}
```

## Common Pitfalls to Avoid

- Triggering single-letter shortcuts while the user is typing inside a search box or form field
- Shipping single-character shortcuts without a way to disable or remap them violates WCAG 2.2 SC 2.1.4

## Verification Checklist

- [ ] Global shortcut listener exits immediately when `isEditableTarget(e.target)` is true
- [ ] Mod+K uses `e.metaKey || e.ctrlKey` so both macOS and Windows/Linux work naturally
