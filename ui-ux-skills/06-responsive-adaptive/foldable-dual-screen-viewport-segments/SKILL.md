---
name: foldable-dual-screen-viewport-segments
title: "Foldable & Dual-Screen Hinge Awareness (`horizontal-viewport-segments`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Adaptive Patterns"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Viewport Segments Media Features"]
tags: ["foldable", "dual-screen", "viewport-segments", "adaptive"]
---

# Foldable & Dual-Screen Hinge Awareness (`horizontal-viewport-segments`)

> **Domain**: Responsive & Adaptive / Adaptive Patterns · **Difficulty**: Advanced

## Summary

Keep modals and primary text off the physical fold hinge on dual-screen devices by spanning master-detail panes cleanly across `env(viewport-segment-width 0 0)`.

## Authoritative Standards & Reference

- **Standards**: CSS Viewport Segments Media Features
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/horizontal-viewport-segments
- **Tags**: foldable, dual-screen, viewport-segments, adaptive

## Implementation Pattern

```css
@media (horizontal-viewport-segments: 2) {
  .workspace-split {
    display: grid;
    grid-template-columns: env(viewport-segment-width 0 0) 1fr;
    column-gap: calc(env(viewport-segment-left 1 0) - env(viewport-segment-right 0 0));
  }
}
```

## Common Pitfalls to Avoid

- Centering a narrow dialog directly across the hinge splits buttons and text down the middle on foldable devices
- Using viewport-segment variables without standard responsive fallback rules

## Verification Checklist

- [ ] Progressively enhances standard 2-column CSS Grid layouts for dual-screen foldables
- [ ] Never splits a single focal control across the center fold gap
