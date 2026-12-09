---
name: hover-intent-safe-triangle
title: "Safe Triangle & Hover-Intent Delay for Nested Submenus"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Pointer Ergonomics"
difficulty: Advanced
version: "1.0.0"
standards: ["Pointer Ergonomics", "HCI"]
tags: ["safe-triangle", "hover-intent", "submenu", "menus"]
---

# Safe Triangle & Hover-Intent Delay for Nested Submenus

> **Domain**: Interactions & Micro-UX / Pointer Ergonomics · **Difficulty**: Advanced

## Summary

Prevent nested flyout menus from snapping closed when users move diagonally from a parent item toward a submenu item by applying a brief exit grace delay or geometric safe triangle.

## Authoritative Standards & Reference

- **Standards**: Pointer Ergonomics, HCI
- **Reference**: https://bjk5.com/post/44698559168/breaking-down-amazons-mega-dropdown
- **Tags**: safe-triangle, hover-intent, submenu, menus

## Implementation Pattern

```ts
// Grace timer allows diagonal cursor movement across adjacent rows into open submenu
let closeTimer: ReturnType<typeof setTimeout> | undefined;
export function scheduleSubmenuClose(cb: () => void, delayMs = 180) {
  clearTimeout(closeTimer);
  closeTimer = setTimeout(cb, delayMs);
}
export function cancelSubmenuClose() { clearTimeout(closeTimer); }
```

## Common Pitfalls to Avoid

- Zero-tolerance `:hover` submenus force users to navigate strict 90-degree L-shaped mouse corridors
- Relying exclusively on hover locks out touch-screen and keyboard users

## Verification Checklist

- [ ] Diagonal pointer travel from parent trigger into child submenu stays open reliably
- [ ] Click and ArrowRight/Enter also open submenus cleanly
