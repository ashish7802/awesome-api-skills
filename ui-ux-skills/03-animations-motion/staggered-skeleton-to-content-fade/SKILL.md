---
name: staggered-skeleton-to-content-fade
title: "Smooth Skeleton-to-Content Crossfade"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Choreography"
difficulty: Foundational
version: "1.0.0"
standards: ["Perceived Performance"]
tags: ["skeleton", "crossfade", "loading-transition", "polish"]
---

# Smooth Skeleton-to-Content Crossfade

> **Domain**: Animations & Motion / Motion Choreography · **Difficulty**: Foundational

## Summary

Fade resolved real content cleanly in over 160ms once data loads so transitioning from skeleton placeholders to live cards feels seamless rather than flickering.

## Authoritative Standards & Reference

- **Standards**: Perceived Performance
- **Reference**: https://web.dev/articles/cls
- **Tags**: skeleton, crossfade, loading-transition, polish

## Implementation Pattern

```css
@keyframes content-settle {
  from { opacity: 0; }
  to { opacity: 1; }
}
.loaded-grid { animation: content-settle 160ms ease-out; }
```

## Common Pitfalls to Avoid

- Adding vertical `translateY(24px)` movement when swapping skeletons for live data makes the layout look like it shifted
- Running fade-in on already-cached instant renders causes unnecessary flash

## Verification Checklist

- [ ] Uses subtle pure opacity settle (`0 → 1`) with zero positional shift
- [ ] Skips fade when data is already hydrated synchronously
