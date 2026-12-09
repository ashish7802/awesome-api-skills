---
name: passive-event-listeners-scroll-perf
title: "Zero-Jank Touch & Wheel Handling with Passive Event Listeners"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Rendering Performance"
difficulty: Foundational
version: "1.0.0"
standards: ["WHATWG DOM Standard — AddEventListenerOptions"]
tags: ["passive-listeners", "scroll-performance", "compositor", "touch"]
---

# Zero-Jank Touch & Wheel Handling with Passive Event Listeners

> **Domain**: Advanced Frontend / Rendering Performance · **Difficulty**: Foundational

## Summary

Pass `{ passive: true }` to `scroll`, `wheel`, and `touchstart`/`touchmove` listeners whenever `preventDefault()` is not required so the browser compositor can scroll immediately without waiting on JavaScript.

## Authoritative Standards & Reference

- **Standards**: WHATWG DOM Standard — AddEventListenerOptions
- **Reference**: https://developer.chrome.com/docs/lighthouse/best-practices/uses-passive-event-listeners
- **Tags**: passive-listeners, scroll-performance, compositor, touch

## Implementation Pattern

```ts
useEffect(() => {
  const onScroll = () => setElevated(window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
}, []);
```

## Common Pitfalls to Avoid

- Attaching non-passive `wheel` or `touchmove` listeners on `window` stalls every scroll frame by waiting for the main thread to respond
- Calling `e.preventDefault()` inside a passive listener logs console warnings and has no effect

## Verification Checklist

- [ ] All read-only `scroll`, `wheel`, and `touch*` listeners specify `{ passive: true }`
- [ ] Prefer `IntersectionObserver` over `scroll` listeners whenever detecting sticky elevation or reveal
