---
name: webgl-context-loss-resilience
title: "WebGL Context-Loss Recovery & Graceful 2D/Static Fallback"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Graphics & Spatial UI"
difficulty: Advanced
version: "1.0.0"
standards: ["Khronos WebGL Specification"]
tags: ["webgl", "context-lost", "threejs", "gpu-memory"]
---

# WebGL Context-Loss Recovery & Graceful 2D/Static Fallback

> **Domain**: Advanced Frontend / Graphics & Spatial UI · **Difficulty**: Advanced

## Summary

Handle `webglcontextlost` and `webglcontextrestored` events on 3D/WebGL canvases, dispose geometries/textures on unmount, and render a crisp static fallback when GPU acceleration is unavailable.

## Authoritative Standards & Reference

- **Standards**: Khronos WebGL Specification
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/webglcontextlost_event
- **Tags**: webgl, context-lost, threejs, gpu-memory

## Implementation Pattern

```ts
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  cancelAnimationFrame(rafId);
});
canvas.addEventListener('webglcontextrestored', () => {
  initSceneResources();
  startLoop();
});
```

## Common Pitfalls to Avoid

- Omitting `e.preventDefault()` inside `webglcontextlost` tells the browser never to attempt context restoration
- Leaking WebGL contexts across SPA navigation hits the browser ~16-context limit and blanks older canvases

## Verification Checklist

- [ ] Disposes geometries, materials, textures, and renderers on component unmount
- [ ] Pauses animation loop when `document.hidden` is true to save battery
