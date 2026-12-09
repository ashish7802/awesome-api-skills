---
name: loading-spinner-delayed-appearance
title: "Delayed Spinner Appearance (Avoiding Sub-300ms Flash)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Choreography"
difficulty: Foundational
version: "1.0.0"
standards: ["Doherty Threshold", "Perceived Performance"]
tags: ["spinner", "loading-delay", "perceived-speed", "flash"]
---

# Delayed Spinner Appearance (Avoiding Sub-300ms Flash)

> **Domain**: Animations & Motion / Motion Choreography · **Difficulty**: Foundational

## Summary

Delay rendering loading spinners by 250–300ms so fast responses feel instantaneous without a disorienting single-frame spinner flash.

## Authoritative Standards & Reference

- **Standards**: Doherty Threshold, Perceived Performance
- **Reference**: https://www.nngroup.com/articles/progress-indicators/
- **Tags**: spinner, loading-delay, perceived-speed, flash

## Implementation Pattern

```css
.delayed-spinner {
  opacity: 0;
  animation: show-spinner 150ms ease 280ms forwards, spin 750ms linear infinite;
}
@keyframes show-spinner { to { opacity: 1; } }
@keyframes spin { to { transform: rotate(360deg); } }
```

## Common Pitfalls to Avoid

- Showing a spinner for 80ms makes users consciously register a wait that felt instant otherwise
- Removing a spinner immediately after 50ms of visibility causes an awkward flicker—if shown, keep visible for >= 250ms or smoothly cross-fade

## Verification Checklist

- [ ] Spinner waits ~250–300ms before fading in
- [ ] Includes `role="status"` and visually hidden loading text
