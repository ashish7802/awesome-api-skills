---
name: spring-physics-dynamics
title: "Interruptible Spring Physics (Stiffness, Damping, Mass)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Physics Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["Apple HIG Motion", "Framer Motion / React Spring"]
tags: ["spring-physics", "interruptible", "velocity", "damping"]
---

# Interruptible Spring Physics (Stiffness, Damping, Mass)

> **Domain**: Animations & Motion / Physics Motion · **Difficulty**: Intermediate

## Summary

Configure velocity-preserving springs so rapid user interruptions (canceling a drag or toggling a menu mid-flight) redirect smoothly without teleporting.

## Authoritative Standards & Reference

- **Standards**: Apple HIG Motion, Framer Motion / React Spring
- **Reference**: https://developer.apple.com/design/human-interface-guidelines/motion
- **Tags**: spring-physics, interruptible, velocity, damping

## Implementation Pattern

```ts
export const UI_SPRINGS = {
  snappy: { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.8 },
  gentle: { type: 'spring' as const, stiffness: 220, damping: 26, mass: 1.0 },
  tactile: { type: 'spring' as const, stiffness: 520, damping: 28, mass: 0.6 },
};
```

## Common Pitfalls to Avoid

- Setting low damping (<15) makes panels wobble endlessly and delays pointer targeting after settle
- Duration-based timelines reset velocity to zero on mid-flight reversal instead of preserving momentum

## Verification Checklist

- [ ] Interactive gestures (drag, swipe, toggle) preserve release velocity into spring settle
- [ ] Critically damped or slightly under-damped springs settle cleanly in <= 350ms
