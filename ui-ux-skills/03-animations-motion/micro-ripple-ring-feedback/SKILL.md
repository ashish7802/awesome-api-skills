---
name: micro-ripple-ring-feedback
title: "Restrained Radial Focus/Click Halo Pulse"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Animations", "Compositor Performance"]
tags: ["pulse", "halo", "feedback", "micro-animation"]
---

# Restrained Radial Focus/Click Halo Pulse

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Foundational

## Summary

Use a single quick expanding ring (`scale(0.8→1.4)` + `opacity: 0.4→0`) strictly for live confirmation beacons or primary canvas actions without distracting continuous loops.

## Authoritative Standards & Reference

- **Standards**: CSS Animations, Compositor Performance
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-iteration-count
- **Tags**: pulse, halo, feedback, micro-animation

## Implementation Pattern

```css
@keyframes one-shot-ring {
  from { transform: scale(0.9); opacity: 0.45; }
  to { transform: scale(1.35); opacity: 0; }
}
.confirm-ring { animation: one-shot-ring 380ms cubic-bezier(0.16, 1, 0.3, 1) 1 forwards; }
```

## Common Pitfalls to Avoid

- Running infinite pulsing halos on 10 static CTA buttons creates overwhelming visual anxiety
- Leaving `pointer-events: auto` on pseudo-element rings intercepts neighboring clicks

## Verification Checklist

- [ ] One-shot confirmations run once (`animation-iteration-count: 1`) with `pointer-events: none`
- [ ] Disabled cleanly under `prefers-reduced-motion: reduce`
