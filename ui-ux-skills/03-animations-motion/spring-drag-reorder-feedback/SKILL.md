---
name: spring-drag-reorder-feedback
title: "Tactile Drag-and-Drop Lift, Shadow & Drop-Slot Preview"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Physics Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["Pointer Events", "WCAG 2.2 SC 2.5.7"]
tags: ["drag-and-drop", "reorder", "lift", "drop-slot"]
---

# Tactile Drag-and-Drop Lift, Shadow & Drop-Slot Preview

> **Domain**: Animations & Motion / Physics Motion · **Difficulty**: Intermediate

## Summary

Elevate dragged items with subtle `scale(1.02)`, elevated shadow, and a crisp placeholder slot showing exact insertion geometry before drop.

## Authoritative Standards & Reference

- **Standards**: Pointer Events, WCAG 2.2 SC 2.5.7
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
- **Tags**: drag-and-drop, reorder, lift, drop-slot

## Implementation Pattern

```css
.sortable-item[data-dragging="true"] {
  transform: scale(1.02);
  box-shadow: 0 20px 44px rgb(0 0 0 / 45%);
  z-index: 30;
  cursor: grabbing;
}
.drop-slot { border: 2px dashed var(--accent); background: rgb(56 189 248 / 8%); border-radius: 0.75rem; }
```

## Common Pitfalls to Avoid

- Rotating dragged cards wildly (`rotate(8deg)`) makes text unreadable and obscures drop targets
- Providing drag-only reordering with no Up/Down keyboard reorder buttons violates WCAG 2.2 SC 2.5.7

## Verification Checklist

- [ ] Clear drop target slot highlights before release and snaps cleanly on drop
- [ ] Full keyboard reordering works with live screen-reader announcements ("Moved item 2 to position 4")
