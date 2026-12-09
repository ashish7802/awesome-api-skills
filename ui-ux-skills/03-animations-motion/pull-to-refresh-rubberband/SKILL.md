---
name: pull-to-refresh-rubberband
title: "Damped Rubber-Band Overscroll & Pull-to-Refresh"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Physics Motion"
difficulty: Advanced
version: "1.0.0"
standards: ["Touch Ergonomics", "CSS Overscroll Behavior"]
tags: ["pull-to-refresh", "rubberband", "mobile-motion", "overscroll"]
---

# Damped Rubber-Band Overscroll & Pull-to-Refresh

> **Domain**: Animations & Motion / Physics Motion · **Difficulty**: Advanced

## Summary

Apply logarithmic resistance to pull distance beyond `scrollTop === 0`, trigger refresh past threshold with haptic/visual lock, and settle smoothly on completion.

## Authoritative Standards & Reference

- **Standards**: Touch Ergonomics, CSS Overscroll Behavior
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior
- **Tags**: pull-to-refresh, rubberband, mobile-motion, overscroll

## Implementation Pattern

```ts
export function rubberBandOffset(pullPx: number, maxPull = 96): number {
  if (pullPx <= 0) return 0;
  return maxPull * (1 - Math.exp(-pullPx / (maxPull * 1.6)));
}
```

## Common Pitfalls to Avoid

- Forgetting `overscroll-behavior-y: contain` causes custom pull-to-refresh to collide with Chrome/Safari native browser reload
- Triggering pull-to-refresh when the user is mid-scroll (`scrollTop > 0`) ruins upward scrolling

## Verification Checklist

- [ ] Activates strictly when scroll container is at `scrollTop === 0`
- [ ] Provides a standard Refresh button alternative for desktop and assistive tech
