---
name: roving-tabindex-pattern
title: "Roving `tabindex` Composite Widget Navigation"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Keyboard UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA APG Keyboard Interface"]
tags: ["roving-tabindex", "toolbar", "tabs", "arrow-keys"]
---

# Roving `tabindex` Composite Widget Navigation

> **Domain**: Interactions & Micro-UX / Keyboard UX · **Difficulty**: Intermediate

## Summary

Keep composite controls (toolbars, tab lists, radio groups, grids) as a single Tab stop (`tabIndex={0}` on active item, `-1` on siblings) traversed via Arrow keys, Home, and End.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Keyboard Interface
- **Reference**: https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/
- **Tags**: roving-tabindex, toolbar, tabs, arrow-keys

## Implementation Pattern

```tsx
function onKeyDown(e: React.KeyboardEvent, idx: number, count: number) {
  let next = idx;
  if (e.key === 'ArrowRight') next = (idx + 1) % count;
  else if (e.key === 'ArrowLeft') next = (idx - 1 + count) % count;
  else if (e.key === 'Home') next = 0;
  else if (e.key === 'End') next = count - 1;
  else return;
  e.preventDefault();
  setActiveIndex(next);
  itemRefs.current[next]?.focus();
}
```

## Common Pitfalls to Avoid

- Leaving 20 toolbar buttons all at `tabIndex="0"` forces keyboard users to press Tab 20 times just to reach main content
- Forgetting `e.preventDefault()` on ArrowUp/ArrowDown scrolls the entire page behind the menu

## Verification Checklist

- [ ] Exactly one item in the composite group has `tabIndex={0}` at any time
- [ ] Supports Arrow keys, Home, and End cleanly
