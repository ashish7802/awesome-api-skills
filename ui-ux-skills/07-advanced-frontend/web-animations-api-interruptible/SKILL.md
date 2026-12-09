---
name: web-animations-api-interruptible
title: "Controllable Programmatic Motion with the Web Animations API (WAAPI)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern Web Platform"
difficulty: Advanced
version: "1.0.0"
standards: ["W3C Web Animations Level 1"]
tags: ["waapi", "element-animate", "animations", "compositor"]
---

# Controllable Programmatic Motion with the Web Animations API (WAAPI)

> **Domain**: Advanced Frontend / Modern Web Platform · **Difficulty**: Advanced

## Summary

Orchestrate cancelable, reversible, and speed-adjustable compositor animations in JavaScript using `element.animate()` (`playbackRate`, `.reverse()`, `.cancel()`, `.finished`) without third-party runtime bloat.

## Authoritative Standards & Reference

- **Standards**: W3C Web Animations Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API
- **Tags**: waapi, element-animate, animations, compositor

## Implementation Pattern

```ts
const anim = panel.animate(
  [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
  { duration: 200, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
);
await anim.finished;
```

## Common Pitfalls to Avoid

- Leaving `fill: "forwards"` indefinitely without calling `anim.commitStyles()` + `anim.cancel()` keeps animations in memory and overrides later CSS class hover styles
- Forgetting to check `matchMedia("(prefers-reduced-motion: reduce)").matches` before calling `element.animate()`

## Verification Checklist

- [ ] Respects `prefers-reduced-motion` by setting `duration: 0` or skipping transforms
- [ ] Cancels in-flight animations cleanly when reversing direction mid-flight
