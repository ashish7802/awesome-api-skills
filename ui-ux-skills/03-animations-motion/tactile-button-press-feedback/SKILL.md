---
name: tactile-button-press-feedback
title: "Tactile Button Press Micro-Compression"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Foundational
version: "1.0.0"
standards: ["Apple HIG", "CSS Transforms"]
tags: ["tactile", "button-press", "scale", "micro-interaction"]
---

# Tactile Button Press Micro-Compression

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Foundational

## Summary

Deliver immediate physical press feedback using a crisp `scale(0.97–0.98)` active transform that releases smoothly without delaying click execution.

## Authoritative Standards & Reference

- **Standards**: Apple HIG, CSS Transforms
- **Reference**: https://developer.apple.com/design/human-interface-guidelines/buttons
- **Tags**: tactile, button-press, scale, micro-interaction

## Implementation Pattern

```css
.btn-tactile {
  transition: transform 110ms cubic-bezier(0.2, 0, 0, 1), background-color 140ms ease;
}
.btn-tactile:active:not(:disabled) { transform: scale(0.975); }
```

## Common Pitfalls to Avoid

- Scaling large full-width cards down to `0.90` on click feels spongy and shifts cursor hits off inner buttons
- Applying `:active` transform to disabled buttons gives misleading press feedback

## Verification Checklist

- [ ] Compression is subtle (`0.97–0.985`) and scoped to `:not(:disabled)`
- [ ] Never delays click handler invocation waiting for animation completion
