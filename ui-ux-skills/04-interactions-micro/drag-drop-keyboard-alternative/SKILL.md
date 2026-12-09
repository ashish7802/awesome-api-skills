---
name: drag-drop-keyboard-alternative
title: "Single-Pointer & Keyboard Alternative to Drag-and-Drop"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Keyboard UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.5.7 Dragging Movements"]
tags: ["dragging-movements", "wcag-2-5-7", "reorder", "keyboard"]
---

# Single-Pointer & Keyboard Alternative to Drag-and-Drop

> **Domain**: Interactions & Micro-UX / Keyboard UX · **Difficulty**: Intermediate

## Summary

Satisfy WCAG 2.2 SC 2.5.7 by pairing every drag-and-drop list, slider, or Kanban board with simple single-click Move Up / Move Down / Move To controls.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.5.7 Dragging Movements
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
- **Tags**: dragging-movements, wcag-2-5-7, reorder, keyboard

## Implementation Pattern

```tsx
<div className="flex items-center gap-1">
  <button type="button" disabled={idx === 0} onClick={() => moveItem(idx, idx - 1)} aria-label={`Move ${item.name} up`}>↑</button>
  <button type="button" disabled={idx === list.length - 1} onClick={() => moveItem(idx, idx + 1)} aria-label={`Move ${item.name} down`}>↓</button>
</div>
```

## Common Pitfalls to Avoid

- Shipping a drag-only sortable list fails WCAG 2.2 AA and frustrates trackpad/voice/switch-control users
- Moving an item via button click without announcing the new position in an `aria-live="polite"` region

## Verification Checklist

- [ ] Every drag operation can be completed with single clicks/taps and keyboard arrows
- [ ] Reordering preserves focus on the moved control and announces its new position
