---
name: resize-observer-responsive-widgets
title: "Zero-Reflow Element Measurement with `ResizeObserver`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Browser Observer APIs"
difficulty: Intermediate
version: "1.0.0"
standards: ["W3C Resize Observer Specification"]
tags: ["ResizeObserver", "canvas", "charts", "observers"]
---

# Zero-Reflow Element Measurement with `ResizeObserver`

> **Domain**: Advanced Frontend / Browser Observer APIs · **Difficulty**: Intermediate

## Summary

Observe real element box changes for Canvas charts, virtualized grids, and split panes with `ResizeObserver` (`borderBoxSize` / `contentBoxSize`) instead of polling `window.resize` or `getBoundingClientRect()`.

## Authoritative Standards & Reference

- **Standards**: W3C Resize Observer Specification
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver
- **Tags**: ResizeObserver, canvas, charts, observers

## Implementation Pattern

```ts
const observer = new ResizeObserver(([entry]) => {
  const { inlineSize, blockSize } = entry.contentBoxSize[0];
  resizeChart(Math.round(inlineSize), Math.round(blockSize));
});
observer.observe(containerEl);
// Always disconnect on unmount: observer.disconnect();
```

## Common Pitfalls to Avoid

- Mutating the observed element’s own size synchronously inside the callback triggers `ResizeObserver loop completed with undelivered notifications`
- Forgetting `observer.disconnect()` inside `useEffect` cleanup leaks memory across route changes

## Verification Checklist

- [ ] Always disconnects the observer in cleanup
- [ ] Reads `entry.contentBoxSize` rather than triggering forced synchronous reflow via `offsetWidth`
