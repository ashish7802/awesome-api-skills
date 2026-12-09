---
name: offscreencanvas-worker-rendering
title: "Main-Thread-Free Graphics with `OffscreenCanvas` in Web Workers"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Graphics & Spatial UI"
difficulty: Advanced
version: "1.0.0"
standards: ["HTML Living Standard — OffscreenCanvas"]
tags: ["OffscreenCanvas", "web-worker", "graphics", "frame-rate"]
---

# Main-Thread-Free Graphics with `OffscreenCanvas` in Web Workers

> **Domain**: Advanced Frontend / Graphics & Spatial UI · **Difficulty**: Advanced

## Summary

Transfer heavy data visualizations, waveform scrubbers, or procedural particle scenes to a Web Worker via `canvas.transferControlToOffscreen()` so 60fps graphics stay smooth even while React updates complex UI state.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard — OffscreenCanvas
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas
- **Tags**: OffscreenCanvas, web-worker, graphics, frame-rate

## Implementation Pattern

```ts
if ('transferControlToOffscreen' in canvas) {
  const offscreen = canvas.transferControlToOffscreen();
  worker.postMessage({ type: 'init', canvas: offscreen }, [offscreen]);
}
```

## Common Pitfalls to Avoid

- Calling `canvas.getContext()` on the main thread BEFORE `transferControlToOffscreen()` throws `InvalidStateError`
- Forgetting that `transferControlToOffscreen()` can only be invoked once per `<canvas>` element—React StrictMode double-effects must guard against re-transfer

## Verification Checklist

- [ ] Never acquires a main-thread context on a canvas slated for worker transfer
- [ ] Guards initialization cleanly against React StrictMode double invocation
