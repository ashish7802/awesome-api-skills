---
name: progress-indeterminate-sweep
title: "Compositor Indeterminate Linear Progress Bar"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Foundational
version: "1.0.0"
standards: ["Material Design 3 Progress Indicators"]
tags: ["progress-bar", "indeterminate", "loading", "gpu"]
---

# Compositor Indeterminate Linear Progress Bar

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Foundational

## Summary

Communicate unknown-duration background syncs cleanly along container top edges using a dual-transform `translateX` + `scaleX` sweep.

## Authoritative Standards & Reference

- **Standards**: Material Design 3 Progress Indicators
- **Reference**: https://m3.material.io/components/progress-indicators/overview
- **Tags**: progress-bar, indeterminate, loading, gpu

## Implementation Pattern

```css
.indeterminate-fill {
  width: 45%; height: 100%; background: var(--accent);
  animation: sweep 1.3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
@keyframes sweep {
  0% { transform: translateX(-100%) scaleX(0.6); }
  50% { transform: translateX(90%) scaleX(1.1); }
  100% { transform: translateX(240%) scaleX(0.6); }
}
```

## Common Pitfalls to Avoid

- Omitting `role="progressbar"` and `aria-label` leaves screen readers oblivious to background loading
- Using an indeterminate spinner when exact percentage progress is actually known (e.g., file upload bytes)

## Verification Checklist

- [ ] Uses indeterminate bar strictly when duration/total is unknown; switches to determinate as soon as total is known
- [ ] Pauses or simplifies to a subtle steady pulse under `prefers-reduced-motion`
