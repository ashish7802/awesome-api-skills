---
name: cwv-inp-main-thread-yielding
title: "Interaction to Next Paint (INP <= 200ms) & Main-Thread Yielding"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Core Web Vitals"
difficulty: Advanced
version: "1.0.0"
standards: ["Web Vitals — INP Specification", "Prioritized Task Scheduling API"]
tags: ["inp", "core-web-vitals", "scheduler-yield", "responsiveness"]
---

# Interaction to Next Paint (INP <= 200ms) & Main-Thread Yielding

> **Domain**: Advanced Frontend / Core Web Vitals · **Difficulty**: Advanced

## Summary

Keep clicks, keystrokes, and filter toggles snappy (< 200ms INP) by breaking long synchronous loops (> 50ms) with `scheduler.yield()` (with `setTimeout(0)` fallback) and deferring non-urgent rendering.

## Authoritative Standards & Reference

- **Standards**: Web Vitals — INP Specification, Prioritized Task Scheduling API
- **Reference**: https://web.dev/articles/optimize-inp
- **Tags**: inp, core-web-vitals, scheduler-yield, responsiveness

## Implementation Pattern

```ts
export async function yieldToMain(): Promise<void> {
  const sched = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  if (typeof sched?.yield === 'function') {
    return sched.yield();
  }
  return new Promise((resolve) => setTimeout(resolve, 0));
}
```

## Common Pitfalls to Avoid

- Running heavy synchronous search indexing, JSON parsing, or analytics flushes directly inside an `onClick` handler before React can paint button feedback
- Using `requestAnimationFrame` for heavy work delays the frame paint instead of yielding after paint

## Verification Checklist

- [ ] Click and input handlers paint visual state feedback within one animation frame (< 16ms)
- [ ] Chunked batch operations yield back to the browser main thread every ~30–50ms
