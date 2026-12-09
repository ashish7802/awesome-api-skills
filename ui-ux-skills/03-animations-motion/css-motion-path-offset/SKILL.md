---
name: css-motion-path-offset
title: "CSS Motion Path (`offset-path` & `offset-distance`)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "SVG & Vector Motion"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Motion Path Module Level 1"]
tags: ["offset-path", "motion-path", "diagrams", "css"]
---

# CSS Motion Path (`offset-path` & `offset-distance`)

> **Domain**: Animations & Motion / SVG & Vector Motion · **Difficulty**: Advanced

## Summary

Guide indicators, data packets, or diagram nodes smoothly along curved SVG trajectories natively in CSS using `offset-path: path(...)` and `offset-distance`.

## Authoritative Standards & Reference

- **Standards**: CSS Motion Path Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/offset-path
- **Tags**: offset-path, motion-path, diagrams, css

## Implementation Pattern

```css
.packet-dot {
  offset-path: path('M 10 40 Q 110 0 210 40');
  offset-rotate: auto;
  animation: travel 2.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
@keyframes travel { from { offset-distance: 0%; } to { offset-distance: 100%; } }
```

## Common Pitfalls to Avoid

- Hardcoding pixel `path()` coordinates inside a fluidly scaled container causes the dot to drift off the visual line
- Running decorative path animations continuously without pausing under `prefers-reduced-motion`

## Verification Checklist

- [ ] Matches coordinate space cleanly with its diagram container or SVG viewBox
- [ ] Pauses when off-screen or when reduced motion is preferred
