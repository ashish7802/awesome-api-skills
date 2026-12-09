---
name: flip-layout-animation-technique
title: "FLIP Technique (First, Last, Invert, Play)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Layout Motion"
difficulty: Advanced
version: "1.0.0"
standards: ["Web Animations API", "Rendering Performance"]
tags: ["flip", "layout-animation", "reorder", "60fps"]
---

# FLIP Technique (First, Last, Invert, Play)

> **Domain**: Animations & Motion / Layout Motion · **Difficulty**: Advanced

## Summary

Animate expensive layout changes (reordering lists, expanding cards, moving active tabs) at 60fps by measuring start/end rects, inverting via `transform`, and playing back to identity.

## Authoritative Standards & Reference

- **Standards**: Web Animations API, Rendering Performance
- **Reference**: https://aerotwist.com/blog/flip-your-animations/
- **Tags**: flip, layout-animation, reorder, 60fps

## Implementation Pattern

```ts
export function animateFlip(el: HTMLElement, mutateDom: () => void) {
  const first = el.getBoundingClientRect();
  mutateDom();
  const last = el.getBoundingClientRect();
  const dx = first.left - last.left;
  const dy = first.top - last.top;
  el.animate(
    [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0, 0)' }],
    { duration: 240, easing: 'cubic-bezier(0.2, 0, 0, 1)' }
  );
}
```

## Common Pitfalls to Avoid

- Forgetting to read `getBoundingClientRect()` for ALL moving siblings before mutating the DOM triggers interleaved layout thrashing
- Applying non-uniform `scaleX`/`scaleY` FLIP to text containers squishes typography visibly unless counter-scaled

## Verification Checklist

- [ ] Batches all `First` reads before DOM mutation and all `Last` reads before starting animations
- [ ] Skips FLIP motion when `prefers-reduced-motion: reduce` is active
