---
name: unified-pointer-events-handling
title: "Unified Pointer Events (`pointerdown` / `setPointerCapture`)"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Pointer Ergonomics"
difficulty: Intermediate
version: "1.0.0"
standards: ["W3C Pointer Events Level 3"]
tags: ["pointer-events", "set-pointer-capture", "touch", "drag"]
---

# Unified Pointer Events (`pointerdown` / `setPointerCapture`)

> **Domain**: Interactions & Micro-UX / Pointer Ergonomics · **Difficulty**: Intermediate

## Summary

Handle mouse, touch, and stylus uniformly through Pointer Events with `setPointerCapture` so dragging sliders, splitters, or canvas nodes never drops outside element bounds.

## Authoritative Standards & Reference

- **Standards**: W3C Pointer Events Level 3
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Element/setPointerCapture
- **Tags**: pointer-events, set-pointer-capture, touch, drag

## Implementation Pattern

```ts
function onPointerDown(e: React.PointerEvent<HTMLElement>) {
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  e.currentTarget.setPointerCapture(e.pointerId);
  startDrag(e.clientX, e.clientY);
}
```

## Common Pitfalls to Avoid

- Listening to both `mousedown` and `touchstart` without guards fires double handlers on hybrid touch laptops
- Forgetting `touch-action: none` on custom drag handles causes mobile browsers to scroll the page and fire `pointercancel`

## Verification Checklist

- [ ] Custom drag surfaces set `touch-action: none` (or `pan-y` for horizontal-only sliders)
- [ ] Handles both `pointerup` and `pointercancel` to clean up drag state reliably
