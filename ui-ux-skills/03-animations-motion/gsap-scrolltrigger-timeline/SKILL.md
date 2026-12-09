---
name: gsap-scrolltrigger-timeline
title: "GSAP ScrollTrigger Cleanup with `gsap.context()` & `matchMedia()`"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Libraries"
difficulty: Advanced
version: "1.0.0"
standards: ["GSAP 3 Best Practices"]
tags: ["gsap", "scrolltrigger", "react-cleanup", "timelines"]
---

# GSAP ScrollTrigger Cleanup with `gsap.context()` & `matchMedia()`

> **Domain**: Animations & Motion / Motion Libraries · **Difficulty**: Advanced

## Summary

Scope GSAP timelines cleanly inside `gsap.context()` / `gsap.matchMedia()` so React StrictMode double-mounts and reduced-motion preferences revert cleanly with zero leaks.

## Authoritative Standards & Reference

- **Standards**: GSAP 3 Best Practices
- **Reference**: https://gsap.com/resources/React/
- **Tags**: gsap, scrolltrigger, react-cleanup, timelines

## Implementation Pattern

```ts
// Always scope GSAP effects to a container and respect prefers-reduced-motion
const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.metric-card', { y: 20, opacity: 0, stagger: 0.06, duration: 0.45 });
});
// Cleanup on unmount: return () => mm.revert();
```

## Common Pitfalls to Avoid

- Calling `gsap.from(..., { opacity: 0 })` without reverting in React 18 StrictMode leaves elements permanently stuck at `opacity: 0`
- Forgetting `ScrollTrigger.refresh()` after dynamic accordion or image height changes misaligns trigger markers

## Verification Checklist

- [ ] All GSAP animations live inside `gsap.matchMedia()` or `useGSAP()` with automatic cleanup
- [ ] ScrollTrigger timelines gracefully skip under `prefers-reduced-motion: reduce`
