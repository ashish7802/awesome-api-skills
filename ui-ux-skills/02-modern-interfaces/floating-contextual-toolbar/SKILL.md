---
name: floating-contextual-toolbar
title: "Floating Contextual Formatting Toolbar"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Workspace Patterns"
difficulty: Advanced
version: "1.0.0"
standards: ["Selection API", "CSS Anchor Positioning"]
tags: ["floating-toolbar", "rich-text", "selection", "editor"]
---

# Floating Contextual Formatting Toolbar

> **Domain**: Modern Interfaces / Workspace Patterns · **Difficulty**: Advanced

## Summary

Anchor a compact formatting or action bar near highlighted text or selected canvas objects without obscuring the selection itself.

## Authoritative Standards & Reference

- **Standards**: Selection API, CSS Anchor Positioning
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Window/getSelection
- **Tags**: floating-toolbar, rich-text, selection, editor

## Implementation Pattern

```ts
export function getSelectionRect(): DOMRect | null {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null;
  return sel.getRangeAt(0).getBoundingClientRect();
}
```

## Common Pitfalls to Avoid

- Positioning the floating toolbar off-screen when selected text is near the top or right viewport edge
- Stealing focus on `mousedown` clears the user’s text selection before the Bold/Link command runs

## Verification Checklist

- [ ] Toolbar clamps within viewport bounds and flips below selection if near top edge
- [ ] Buttons prevent default mousedown focus theft when operating on text selections
