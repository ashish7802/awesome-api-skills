---
name: toast-stack-entrance-choreography
title: "Stacked Notification Entrance & Collapse Motion"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Choreography"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA Live Regions"]
tags: ["toast-motion", "stacking", "notifications", "choreography"]
---

# Stacked Notification Entrance & Collapse Motion

> **Domain**: Animations & Motion / Motion Choreography · **Difficulty**: Intermediate

## Summary

Slide new notifications into a viewport corner with gentle scale+translateY while collapsing dismissed slots smoothly so remaining toasts glide into place.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Live Regions
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/alert/
- **Tags**: toast-motion, stacking, notifications, choreography

## Implementation Pattern

```css
@keyframes toast-in {
  from { opacity: 0; transform: translateY(12px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.toast-item { animation: toast-in 200ms cubic-bezier(0.16, 1, 0.3, 1); }
```

## Common Pitfalls to Avoid

- Stacking 8 simultaneous toasts covers the entire right half of the screen—cap visible stack at 3 and collapse older entries
- Animating toasts from outside the viewport width (`translateX(100vw)`) triggers horizontal scrollbars unless the container clips overflow

## Verification Checklist

- [ ] Visible toast queue caps cleanly at 3 items with safe viewport margin
- [ ] Toast container never creates horizontal page overflow
