---
name: swipe-to-dismiss-velocity
title: "Velocity-Aware Swipe-to-Dismiss Gesture Physics"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Physics Motion"
difficulty: Advanced
version: "1.0.0"
standards: ["Pointer Events Level 3"]
tags: ["swipe-to-dismiss", "velocity", "gestures", "pointer-events"]
---

# Velocity-Aware Swipe-to-Dismiss Gesture Physics

> **Domain**: Animations & Motion / Physics Motion · **Difficulty**: Advanced

## Summary

Dismiss toasts, drawers, or mobile sheets when drag distance exceeds 35% width OR flick velocity exceeds a fast threshold, otherwise spring crisply back to origin.

## Authoritative Standards & Reference

- **Standards**: Pointer Events Level 3
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events
- **Tags**: swipe-to-dismiss, velocity, gestures, pointer-events

## Implementation Pattern

```ts
export function shouldDismissSwipe(deltaX: number, velocityPxPerMs: number, width: number): boolean {
  return Math.abs(deltaX) > width * 0.35 || Math.abs(velocityPxPerMs) > 0.45;
}
```

## Common Pitfalls to Avoid

- Evaluating only total pixel distance forces users to drag slowly all the way across the screen instead of honoring a quick flick
- Not calling `setPointerCapture(e.pointerId)` drops the drag if the pointer leaves the element bounds

## Verification Checklist

- [ ] Always pairs swipe-to-dismiss with a visible Close button for single-pointer/keyboard accessibility
- [ ] Fades opacity proportionally with drag progress for clear commit affordance
