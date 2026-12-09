---
name: tooltip-hover-delay-choreography
title: "Warm-Up & Instant-Follow Tooltip Timing"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.13", "Radix Tooltip Pattern"]
tags: ["tooltip-delay", "warmup", "toolbar", "choreography"]
---

# Warm-Up & Instant-Follow Tooltip Timing

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Intermediate

## Summary

Delay the first tooltip by ~300ms to prevent accidental flicker during cursor travel, then reveal sibling toolbar tooltips instantaneously within a 400ms warm-up window.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.13, Radix Tooltip Pattern
- **Reference**: https://www.radix-ui.com/primitives/docs/components/tooltip
- **Tags**: tooltip-delay, warmup, toolbar, choreography

## Implementation Pattern

```ts
let lastClosedAt = 0;
export function getTooltipOpenDelay(now = Date.now()): number {
  return now - lastClosedAt < 400 ? 0 : 300;
}
export function markTooltipClosed(now = Date.now()) { lastClosedAt = now; }
```

## Common Pitfalls to Avoid

- Using 0ms delay on every tooltip causes flickering popups every time a user moves their mouse across a toolbar
- Using 600ms delay on every adjacent icon makes scanning a 6-icon toolbar painfully slow

## Verification Checklist

- [ ] Initial hover waits ~250–350ms; consecutive sibling hovers open immediately
- [ ] Keyboard `:focus-visible` opens the tooltip immediately without artificial hover delay
