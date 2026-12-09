---
name: raf-delta-time-loop
title: "Frame-Rate Independent `requestAnimationFrame` Delta Loop"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Canvas & JS Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Timing API"]
tags: ["raf", "delta-time", "120fps", "animation-loop"]
---

# Frame-Rate Independent `requestAnimationFrame` Delta Loop

> **Domain**: Animations & Motion / Canvas & JS Motion · **Difficulty**: Intermediate

## Summary

Scale physics and procedural animations by clamped elapsed `dt` milliseconds so motion runs identically across 60Hz, 120Hz ProMotion, and 144Hz monitors.

## Authoritative Standards & Reference

- **Standards**: HTML Timing API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame
- **Tags**: raf, delta-time, 120fps, animation-loop

## Implementation Pattern

```ts
let last = performance.now();
let rafId = 0;
function tick(now: number) {
  const dt = Math.min((now - last) / 1000, 0.05); // Clamp dt <= 50ms after background tab resume
  last = now;
  stepSimulation(dt);
  rafId = requestAnimationFrame(tick);
}
rafId = requestAnimationFrame(tick);
```

## Common Pitfalls to Avoid

- Incrementing `x += 4` per frame runs twice as fast on 120Hz displays compared to 60Hz displays
- Not clamping `dt` causes physics objects to teleport wildly when users return from a backgrounded browser tab

## Verification Checklist

- [ ] Delta time is clamped (`<= 50ms`) and `cancelAnimationFrame(rafId)` runs cleanly on unmount
- [ ] Loop pauses automatically when tab visibility changes (`document.hidden`) or element leaves viewport
