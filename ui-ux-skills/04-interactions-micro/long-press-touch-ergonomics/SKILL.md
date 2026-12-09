---
name: long-press-touch-ergonomics
title: "Cancelable Touch Long-Press with Movement Tolerance"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Pointer Ergonomics"
difficulty: Intermediate
version: "1.0.0"
standards: ["Touch Ergonomics", "Pointer Events"]
tags: ["long-press", "touch", "mobile-gestures", "threshold"]
---

# Cancelable Touch Long-Press with Movement Tolerance

> **Domain**: Interactions & Micro-UX / Pointer Ergonomics · **Difficulty**: Intermediate

## Summary

Trigger touch long-press actions only if the finger remains stationary within a 10px radius for ~450ms, canceling immediately if the user begins scrolling.

## Authoritative Standards & Reference

- **Standards**: Touch Ergonomics, Pointer Events
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events
- **Tags**: long-press, touch, mobile-gestures, threshold

## Implementation Pattern

```ts
export function exceededMoveTolerance(startX: number, startY: number, curX: number, curY: number, tolPx = 10): boolean {
  return Math.hypot(curX - startX, curY - startY) > tolPx;
}
```

## Common Pitfalls to Avoid

- Firing long-press during slow reading scroll interrupts the user constantly
- Putting essential functionality exclusively behind hidden long-press gestures with no visible button

## Verification Checklist

- [ ] Cancels timer immediately on >10px pointer drift or `pointercancel`
- [ ] Always has an explicit visible tap/click equivalent
