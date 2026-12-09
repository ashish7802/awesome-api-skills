---
name: wcag-22-motion-flashing-safety
title: "Seizure-Safe Motion & Three-Flashes Guard"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Visual Accessibility"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.3.1 Three Flashes or Below Threshold"]
tags: ["seizure-safety", "wcag-2-3-1", "flashing", "motion-a11y"]
---

# Seizure-Safe Motion & Three-Flashes Guard

> **Domain**: Accessibility (a11y) / Visual Accessibility · **Difficulty**: Foundational

## Summary

Ensure no animation, loading shimmer, or WebGL canvas flashes more than 3 times per second across bright/dark or red luminance boundaries.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.3.1 Three Flashes or Below Threshold
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html
- **Tags**: seizure-safety, wcag-2-3-1, flashing, motion-a11y

## Implementation Pattern

```css
/* Calm pulse >= 1.8s cycle with subtle opacity range (0.55..1) avoids harsh flashing */
@keyframes calm-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.55; } }
.subtle-skeleton { animation: calm-pulse 2s ease-in-out infinite; }
```

## Common Pitfalls to Avoid

- Rapid strobe-like skeleton flashes (`200ms` cycles) or frantic red alarm blinking can trigger photosensitive seizures
- Uncontrolled high-contrast shader loops on landing heroes

## Verification Checklist

- [ ] All pulsing animations stay slow (>= 1.5s cycle) with gentle luminance delta
- [ ] Zero rapid flashing effects exist anywhere in UI or canvas backgrounds
