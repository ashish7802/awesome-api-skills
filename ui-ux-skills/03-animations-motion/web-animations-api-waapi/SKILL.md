---
name: web-animations-api-waapi
title: "Web Animations API (`element.animate()`) Control & Playback"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Browser Native Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["W3C Web Animations API"]
tags: ["waapi", "element-animate", "javascript-motion", "promises"]
---

# Web Animations API (`element.animate()`) Control & Playback

> **Domain**: Animations & Motion / Browser Native Motion · **Difficulty**: Intermediate

## Summary

Orchestrate cancelable, reversible, promise-awaited compositor animations directly in TypeScript via `element.animate()` with `.finished`, `.reverse()`, and `.cancel()`.

## Authoritative Standards & Reference

- **Standards**: W3C Web Animations API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API
- **Tags**: waapi, element-animate, javascript-motion, promises

## Implementation Pattern

```ts
export async function fadeOutAndRemove(el: HTMLElement): Promise<void> {
  const anim = el.animate(
    [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-8px)' }],
    { duration: 160, easing: 'ease-in', fill: 'forwards' }
  );
  await anim.finished;
  el.remove();
}
```

## Common Pitfalls to Avoid

- Leaving `fill: "forwards"` animations lingering on permanent elements locks properties at higher cascade priority than CSS hover rules—call `anim.commitStyles(); anim.cancel()` instead
- Forgetting to catch rejected `.finished` promises when an animation is canceled mid-flight causes unhandled promise rejections

## Verification Checklist

- [ ] Handles `.finished.catch(() => {})` gracefully on interruption
- [ ] Cleans up `fill: "forwards"` or commits styles cleanly after completion
