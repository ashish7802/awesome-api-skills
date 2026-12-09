---
name: wcag-22-pointer-cancellation
title: "WCAG 2.2 Pointer Cancellation (Trigger on Up-Event, Not Down)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Motor Accessibility"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.5.2 Pointer Cancellation"]
tags: ["pointer-cancellation", "wcag-2-5-2", "click", "motor"]
---

# WCAG 2.2 Pointer Cancellation (Trigger on Up-Event, Not Down)

> **Domain**: Accessibility (a11y) / Motor Accessibility · **Difficulty**: Foundational

## Summary

Fire button and menu activations on `click` / `pointerup` rather than `mousedown` / `pointerdown` so users who press the wrong control can drag off and cancel safely.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.5.2 Pointer Cancellation
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html
- **Tags**: pointer-cancellation, wcag-2-5-2, click, motor

## Implementation Pattern

```tsx
// Use standard onClick (up-event) so users can abort accidental presses by sliding off the button
<button type="button" onClick={handleDelete}>Delete item</button>
```

## Common Pitfalls to Avoid

- Binding destructive or navigation actions to `onMouseDown` / `onTouchStart` prevents users with tremors from sliding off to cancel an accidental press
- Only use down-event activation where essential (e.g., virtual piano keys or drawing canvas brush strokes)

## Verification Checklist

- [ ] All standard buttons, links, tabs, and menu items activate on `onClick` (up-event)
- [ ] Drag handles abort cleanly when released outside drop zones or on Escape
