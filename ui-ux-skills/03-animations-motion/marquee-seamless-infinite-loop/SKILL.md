---
name: marquee-seamless-infinite-loop
title: "Seamless GPU Marquee with Hover/Focus Pause"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Choreography"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.2.2 Pause, Stop, Hide"]
tags: ["marquee", "infinite-scroll", "wcag-2-2-2", "gpu"]
---

# Seamless GPU Marquee with Hover/Focus Pause

> **Domain**: Animations & Motion / Motion Choreography · **Difficulty**: Intermediate

## Summary

Duplicate a track once and translate from `0%` to `-50%` cleanly on the compositor while pausing automatically on `:hover`, `:focus-within`, and `prefers-reduced-motion`.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.2.2 Pause, Stop, Hide
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- **Tags**: marquee, infinite-scroll, wcag-2-2-2, gpu

## Implementation Pattern

```css
.marquee-track {
  display: flex; width: max-content; gap: 2rem;
  animation: marquee 28s linear infinite;
}
.marquee:hover .marquee-track, .marquee:focus-within .marquee-track { animation-play-state: paused; }
@keyframes marquee { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .marquee-track { animation: none; flex-wrap: wrap; width: auto; } }
```

## Common Pitfalls to Avoid

- Omitting a pause mechanism on auto-scrolling content moving longer than 5 seconds fails WCAG 2.2 SC 2.2.2
- Exposing duplicated marquee items to screen readers repeats every logo twice—mark the cloned set `aria-hidden="true"`

## Verification Checklist

- [ ] Duplicated track carries `aria-hidden="true"` and removes interactive links from tab order (`inert`)
- [ ] Pauses on hover, focus-within, or explicit Pause button and stops under reduced motion
