---
name: devtools-animation-audit-workflow
title: "DevTools 6x CPU Throttle & Layers Motion Audit"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Performance"
difficulty: Intermediate
version: "1.0.0"
standards: ["Chrome DevTools Performance"]
tags: ["devtools", "paint-flashing", "frame-pacing", "profiling"]
---

# DevTools 6x CPU Throttle & Layers Motion Audit

> **Domain**: Animations & Motion / Motion Performance · **Difficulty**: Intermediate

## Summary

Verify every animation under Chrome DevTools 4x–6x CPU throttling with Paint Flashing and Layout Shift Regions enabled to guarantee smooth real-world mobile frame pacing.

## Authoritative Standards & Reference

- **Standards**: Chrome DevTools Performance
- **Reference**: https://developer.chrome.com/docs/devtools/rendering/performance
- **Tags**: devtools, paint-flashing, frame-pacing, profiling

## Implementation Pattern

```ts
// Quick programmatic frame-drop monitor during local QA
let prev = performance.now();
export function checkFrameBudget(now: number) {
  const frameMs = now - prev;
  prev = now;
  if (frameMs > 24) console.warn(`Dropped frame detected: ${frameMs.toFixed(1)}ms`);
}
```

## Common Pitfalls to Avoid

- Testing animations exclusively on an M3/M4 desktop hides 20fps jank suffered by mid-tier Android phones
- Ignoring "Recalculate Style" spikes caused by animating CSS variables on `document.documentElement`

## Verification Checklist

- [ ] Zero green paint flashes appear during idle/hover/drawer animations on GPU-composited elements
- [ ] Frame times remain under 16.6ms even under 4x CPU slowdown
