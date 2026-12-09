---
name: pinch-zoom-viewport-respect
title: "Preserving Native Pinch-to-Zoom & Canvas Zoom Controls"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Pointer Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.4 Resize Text"]
tags: ["pinch-zoom", "viewport", "canvas-zoom", "wcag-1-4-4"]
---

# Preserving Native Pinch-to-Zoom & Canvas Zoom Controls

> **Domain**: Interactions & Micro-UX / Pointer Ergonomics · **Difficulty**: Foundational

## Summary

Never disable page pinch-to-zoom (`user-scalable=no`); for interactive maps/graphs, pair `ctrlKey` wheel/pinch zoom with explicit `+`, `−`, and `Reset` buttons.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.4 Resize Text
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
- **Tags**: pinch-zoom, viewport, canvas-zoom, wcag-1-4-4

## Implementation Pattern

```html
<!-- Always allow user scaling -->
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<!-- Provide single-click zoom controls for interactive diagrams -->
<div role="group" aria-label="Canvas zoom controls">
  <button type="button" aria-label="Zoom out">−</button>
  <button type="button" aria-label="Reset zoom">100%</button>
  <button type="button" aria-label="Zoom in">+</button>
</div>
```

## Common Pitfalls to Avoid

- Adding `maximum-scale=1, user-scalable=no` in `<meta name="viewport">` violates WCAG 2.2 AA and locks out low-vision mobile users
- Hijacking normal page wheel scrolling over an embedded map/graph traps users mid-page

## Verification Checklist

- [ ] Viewport meta tag never restricts scaling
- [ ] Interactive zoomable canvases require Cmd/Ctrl+Wheel or explicit zoom buttons so normal page scrolling works unobstructed
