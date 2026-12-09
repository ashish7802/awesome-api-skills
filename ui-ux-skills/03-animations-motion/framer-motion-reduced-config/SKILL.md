---
name: framer-motion-reduced-config
title: "Global `<MotionConfig reducedMotion=\"user\">` Guard"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Libraries"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.3.3", "Motion for React"]
tags: ["framer-motion", "motion-config", "reduced-motion", "react"]
---

# Global `<MotionConfig reducedMotion="user">` Guard

> **Domain**: Animations & Motion / Motion Libraries · **Difficulty**: Foundational

## Summary

Wrap React motion applications in `<MotionConfig reducedMotion="user">` so every transform/layout motion automatically honors OS accessibility settings.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.3.3, Motion for React
- **Reference**: https://motion.dev/docs/react-motion-config
- **Tags**: framer-motion, motion-config, reduced-motion, react

## Implementation Pattern

```tsx
import { MotionConfig } from 'motion/react';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
```

## Common Pitfalls to Avoid

- Leaving `reducedMotion` unconfigured forces manual `useReducedMotion()` boilerplate inside every single animated component
- Relying on `reducedMotion="user"` alone without verifying infinite looping canvas/SVG keyframes

## Verification Checklist

- [ ] Root app shell enforces global OS reduced-motion policy
- [ ] Opacity/color feedback remains intact while positional motion disables
