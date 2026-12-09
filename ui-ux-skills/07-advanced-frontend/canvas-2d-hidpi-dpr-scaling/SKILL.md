---
name: canvas-2d-hidpi-dpr-scaling
title: "Razor-Sharp HiDPI Canvas 2D Scaling (`devicePixelRatio`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Graphics & Spatial UI"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Living Standard — Canvas 2D Context"]
tags: ["canvas", "hidpi", "devicePixelRatio", "retina"]
---

# Razor-Sharp HiDPI Canvas 2D Scaling (`devicePixelRatio`)

> **Domain**: Advanced Frontend / Graphics & Spatial UI · **Difficulty**: Intermediate

## Summary

Multiply the `<canvas>` backing buffer (`width`/`height`) by `window.devicePixelRatio` while keeping CSS layout size in logical pixels and applying `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)` so Retina displays render razor-sharp strokes and labels.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard — Canvas 2D Context
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio
- **Tags**: canvas, hidpi, devicePixelRatio, retina

## Implementation Pattern

```ts
export function resizeHiDpiCanvas(canvas: HTMLCanvasElement, cssW: number, cssH: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  canvas.style.width = `${cssW}px`;
  canvas.style.height = `${cssH}px`;
  const ctx = canvas.getContext('2d');
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}
```

## Common Pitfalls to Avoid

- Drawing to a canvas without DPR scaling produces blurry, smeared text on every MacBook, iPhone, and modern Android screen
- Using `ctx.scale(dpr, dpr)` repeatedly on every resize instead of `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)` compounds the scale exponentially

## Verification Checklist

- [ ] Caps DPR at `2` on huge canvases to avoid excessive GPU fill-rate memory usage on 3x phones
- [ ] Uses `setTransform` (not cumulative `scale`) whenever resizing the canvas
