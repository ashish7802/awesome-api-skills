---
name: swipe-gesture-axis-locking
title: "Swipe Gesture Axis Locking (Horizontal vs Vertical Scroll)"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Pointer Ergonomics"
difficulty: Advanced
version: "1.0.0"
standards: ["Touch Ergonomics"]
tags: ["axis-locking", "swipe", "scroll-conflict", "touch"]
---

# Swipe Gesture Axis Locking (Horizontal vs Vertical Scroll)

> **Domain**: Interactions & Micro-UX / Pointer Ergonomics · **Difficulty**: Advanced

## Summary

Lock gesture direction on the first 8–12px of pointer delta so vertical page scrolling never triggers accidental horizontal swipe-to-delete row gestures.

## Authoritative Standards & Reference

- **Standards**: Touch Ergonomics
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action
- **Tags**: axis-locking, swipe, scroll-conflict, touch

## Implementation Pattern

```ts
export function detectSwipeAxis(dx: number, dy: number, deadzone = 10): 'x' | 'y' | null {
  if (Math.abs(dx) < deadzone && Math.abs(dy) < deadzone) return null;
  return Math.abs(dx) > Math.abs(dy) * 1.25 ? 'x' : 'y';
}
```

## Common Pitfalls to Avoid

- Intercepting diagonal 45-degree thumb scrolls as horizontal swipes makes vertical lists feel sticky and broken
- Calling `e.preventDefault()` on passive touch listeners throws console errors—use CSS `touch-action: pan-y`

## Verification Checklist

- [ ] Sets `touch-action: pan-y` on horizontally swipeable rows
- [ ] Requires clear horizontal dominance (`|dx| > |dy| * 1.25`) before engaging swipe
