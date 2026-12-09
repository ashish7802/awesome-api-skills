---
name: modal-backdrop-scale-choreography
title: "Modal Backdrop Fade + Surface Scale Choreography"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Choreography"
difficulty: Foundational
version: "1.0.0"
standards: ["Material Design 3 Dialog Motion"]
tags: ["modal-animation", "overlay", "scale", "fade"]
---

# Modal Backdrop Fade + Surface Scale Choreography

> **Domain**: Animations & Motion / Motion Choreography · **Difficulty**: Foundational

## Summary

Pair a quick 150ms backdrop opacity fade with a subtle 0.96→1.0 scale + 8px vertical rise on the dialog panel so overlays feel anchored rather than jarring.

## Authoritative Standards & Reference

- **Standards**: Material Design 3 Dialog Motion
- **Reference**: https://m3.material.io/components/dialogs/guidelines
- **Tags**: modal-animation, overlay, scale, fade

## Implementation Pattern

```css
@keyframes modal-panel-in {
  from { opacity: 0; transform: translateY(8px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.modal-panel { animation: modal-panel-in 180ms cubic-bezier(0.16, 1, 0.3, 1); }
```

## Common Pitfalls to Avoid

- Zooming modals in from `scale(0.5)` or spinning them in feels slow and triggers vestibular discomfort
- Delaying focus transfer until after a 400ms entrance animation breaks fast keyboard workflows

## Verification Checklist

- [ ] Entrance completes in <= 200ms with small scale delta (0.96–0.98 to 1.0)
- [ ] Exit animation is slightly faster (~140ms) than entrance
