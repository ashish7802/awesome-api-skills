---
name: css-linear-spring-easing
title: "CSS `linear()` Multi-Point Spring & Bounce Easing"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Foundations"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Easing Functions Level 2"]
tags: ["linear-easing", "spring", "css-motion", "zero-js"]
---

# CSS `linear()` Multi-Point Spring & Bounce Easing

> **Domain**: Animations & Motion / Motion Foundations · **Difficulty**: Intermediate

## Summary

Express authentic damped spring curves natively in pure CSS via the `linear()` easing function without shipping a JavaScript physics runtime.

## Authoritative Standards & Reference

- **Standards**: CSS Easing Functions Level 2
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/linear
- **Tags**: linear-easing, spring, css-motion, zero-js

## Implementation Pattern

```css
:root {
  --ease-spring: linear(
    0, 0.009, 0.035 2.1%, 0.141, 0.281 6.7%, 0.723 12.9%, 0.938 16.7%,
    1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%,
    1.129 32.8%, 1.051 39.6%, 1.017 43.1%, 0.991, 0.977 51%, 0.974 53.8%,
    0.975 57.1%, 0.997 69.8%, 1.003 76.9%, 1.004 83.8%, 1
  );
}
.popover-enter { transition: transform 420ms var(--ease-spring); }
```

## Common Pitfalls to Avoid

- Using overly bouncy under-damped springs on utilitarian enterprise dropdowns feels cartoonish
- Forgetting a graceful `cubic-bezier` fallback declaration before `linear()` for older browsers

## Verification Checklist

- [ ] Includes a standard `cubic-bezier` fallback prior to `linear()`
- [ ] Spring overshoot stays subtle (<= 4%) for everyday productivity controls
