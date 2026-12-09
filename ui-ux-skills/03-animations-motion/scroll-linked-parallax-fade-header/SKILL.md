---
name: scroll-linked-parallax-fade-header
title: "Hero Content Gentle Fade-Out on Scroll"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Scroll Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["Scroll-Driven Animations"]
tags: ["hero-fade", "scroll-timeline", "focus", "editorial"]
---

# Hero Content Gentle Fade-Out on Scroll

> **Domain**: Animations & Motion / Scroll Motion · **Difficulty**: Intermediate

## Summary

Gently attenuate hero ambient backdrops as users scroll into core content using `animation-timeline: scroll()` so reading focus shifts cleanly to dense sections.

## Authoritative Standards & Reference

- **Standards**: Scroll-Driven Animations
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-range
- **Tags**: hero-fade, scroll-timeline, focus, editorial

## Implementation Pattern

```css
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .hero-glow {
      animation: dim-glow linear both;
      animation-timeline: scroll(root block);
      animation-range: 0px 360px;
    }
  }
}
@keyframes dim-glow { from { opacity: 1; } to { opacity: 0.2; } }
```

## Common Pitfalls to Avoid

- Fading primary interactive navigation or hero text completely to 0 before the user finishes reading it
- Animating blur radius `filter: blur(0 → 20px)` on scroll causes severe GPU stalls on integrated graphics

## Verification Checklist

- [ ] Only decorative backgrounds/glows fade on scroll; readable text stays sharp
- [ ] Uses compositor-only `opacity` changes
