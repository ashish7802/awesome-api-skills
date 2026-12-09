---
name: rolling-number-counter-motion
title: "Rolling Tabular Number Counter Transition"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Intermediate
version: "1.0.0"
standards: ["OpenType Tabular Numerals", "WAI-ARIA"]
tags: ["counter", "numbers", "kpi-motion", "tabular-nums"]
---

# Rolling Tabular Number Counter Transition

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Intermediate

## Summary

Interpolate numeric metric changes smoothly with ease-out timing and `tabular-nums` so live dashboard counters update cleanly without horizontal width jitter.

## Authoritative Standards & Reference

- **Standards**: OpenType Tabular Numerals, WAI-ARIA
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric
- **Tags**: counter, numbers, kpi-motion, tabular-nums

## Implementation Pattern

```ts
export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
}
```

## Common Pitfalls to Avoid

- Updating an `aria-live` region on every single animation frame spams screen readers with 60 numbers per second
- Animating counters for 3 full seconds delays users from reading the actual final metric

## Verification Checklist

- [ ] Duration stays crisp (350–600ms) and jumps straight to final value under `prefers-reduced-motion`
- [ ] Screen reader live region announces only the settled final value
