---
name: motion-duration-scale-tokens
title: "Semantic Motion Duration Token Scale"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Foundations"
difficulty: Foundational
version: "1.0.0"
standards: ["Material Design 3 Motion Tokens"]
tags: ["duration-tokens", "timing", "design-tokens", "motion-system"]
---

# Semantic Motion Duration Token Scale

> **Domain**: Animations & Motion / Motion Foundations · **Difficulty**: Foundational

## Summary

Standardize UI animation timing into a crisp 4-step duration scale (instant 100ms, fast 160ms, normal 240ms, slow 360ms) scaled proportionally to travel distance.

## Authoritative Standards & Reference

- **Standards**: Material Design 3 Motion Tokens
- **Reference**: https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
- **Tags**: duration-tokens, timing, design-tokens, motion-system

## Implementation Pattern

```css
:root {
  --dur-micro: 110ms;  /* Button press, checkbox tick, hover tint */
  --dur-fast: 170ms;   /* Popover, tooltip, tab indicator, modal exit */
  --dur-base: 240ms;   /* Modal enter, drawer slide, accordion expand */
  --dur-slow: 360ms;   /* Full-screen route transition, complex morph */
}
```

## Common Pitfalls to Avoid

- Giving small hover buttons 500ms transitions makes the entire product feel muddy and unresponsive
- Using identical 300ms duration for both a 16px checkbox and a full-viewport side sheet breaks physical proportionality

## Verification Checklist

- [ ] Micro-interactions stay <= 150ms; large panel transitions stay <= 320ms
- [ ] All animations reference semantic duration tokens instead of ad-hoc magic numbers
