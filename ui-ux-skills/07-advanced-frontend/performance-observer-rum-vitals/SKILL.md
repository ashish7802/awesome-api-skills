---
name: performance-observer-rum-vitals
title: "Real-User Bottleneck Telemetry with `PerformanceObserver`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Core Web Vitals"
difficulty: Advanced
version: "1.0.0"
standards: ["W3C Performance Timeline Level 2", "LoAF API"]
tags: ["PerformanceObserver", "loaf", "rum", "web-vitals"]
---

# Real-User Bottleneck Telemetry with `PerformanceObserver`

> **Domain**: Advanced Frontend / Core Web Vitals · **Difficulty**: Advanced

## Summary

Capture Long Animation Frames (`long-animation-frame`), LCP, and layout-shift entries in production using `PerformanceObserver({ buffered: true })` to diagnose real-world UI jank.

## Authoritative Standards & Reference

- **Standards**: W3C Performance Timeline Level 2, LoAF API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/PerformanceObserver
- **Tags**: PerformanceObserver, loaf, rum, web-vitals

## Implementation Pattern

```ts
if ('PerformanceObserver' in window) {
  const po = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.duration > 100) reportSlowFrame(entry.name, entry.duration);
    }
  });
  po.observe({ type: 'long-animation-frame', buffered: true });
}
```

## Common Pitfalls to Avoid

- Forgetting `try/catch` around newer entry types like `long-animation-frame` throws a TypeError in unsupported browsers
- Sending individual network beacons on every layout shift floods the backend—batch and send on `visibilitychange` via `navigator.sendBeacon`

## Verification Checklist

- [ ] Checks `PerformanceObserver.supportedEntryTypes` or wraps `.observe()` in `try/catch`
- [ ] Flushes metrics asynchronously with `navigator.sendBeacon` on `pagehide`/`visibilitychange`
