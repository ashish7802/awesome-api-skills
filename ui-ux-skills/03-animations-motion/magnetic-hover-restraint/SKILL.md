---
name: magnetic-hover-restraint
title: "Restrained Magnetic Pointer Micro-Attraction"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Intermediate
version: "1.0.0"
standards: ["Interaction Media Features"]
tags: ["magnetic-button", "hover", "micro-interaction", "pointer-fine"]
---

# Restrained Magnetic Pointer Micro-Attraction

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Intermediate

## Summary

Subtly shift a hero CTA or floating icon by <= 4–6px toward the pointer on fine-pointer desktop devices (`(hover: hover) and (pointer: fine)`), springing smoothly back on leave.

## Authoritative Standards & Reference

- **Standards**: Interaction Media Features
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer
- **Tags**: magnetic-button, hover, micro-interaction, pointer-fine

## Implementation Pattern

```ts
export function computeMagneticShift(clientX: number, clientY: number, rect: DOMRect, maxPx = 5) {
  const rx = ((clientX - rect.left) / rect.width - 0.5) * 2;
  const ry = ((clientY - rect.top) / rect.height - 0.5) * 2;
  return { x: rx * maxPx, y: ry * maxPx };
}
```

## Common Pitfalls to Avoid

- Shifting buttons by 25px+ causes the target to dodge away from the cursor or overlap neighboring elements
- Running magnetic mousemove math on touch screens where hover events fire synthetically on tap

## Verification Checklist

- [ ] Gated strictly behind `(pointer: fine)` and `prefers-reduced-motion: no-preference`
- [ ] Resets cleanly to `translate(0, 0)` on `pointerleave`
