---
name: adaptive-modal-fullscreen-mobile
title: "Adaptive Modal (Centered Dialog on Desktop → Full-Height Sheet on Mobile)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Adaptive Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["Material Design 3 Dialogs", "Apple HIG"]
tags: ["responsive-modal", "mobile-sheet", "adaptive", "dialogs"]
---

# Adaptive Modal (Centered Dialog on Desktop → Full-Height Sheet on Mobile)

> **Domain**: Responsive & Adaptive / Adaptive Patterns · **Difficulty**: Intermediate

## Summary

Maximize precious mobile screen space by rendering inspector modals as bottom/full-height sheets on `<640px` screens while keeping centered framed dialogs on desktop.

## Authoritative Standards & Reference

- **Standards**: Material Design 3 Dialogs, Apple HIG
- **Reference**: https://m3.material.io/components/dialogs/guidelines
- **Tags**: responsive-modal, mobile-sheet, adaptive, dialogs

## Implementation Pattern

```css
.adaptive-dialog {
  width: 100%; height: 100dvh; border-radius: 0;
}
@media (min-width: 40rem) {
  .adaptive-dialog { max-width: 52rem; height: auto; max-height: 90dvh; border-radius: 1rem; }
}
```

## Common Pitfalls to Avoid

- Leaving thick `p-8` backdrop margins around a narrow modal on a 375px phone squeezes form inputs into cramped 260px boxes
- Forgetting sticky top Close bar on full-screen mobile modals leaves users scrolling to find the exit

## Verification Checklist

- [ ] Header with Close button stays pinned at top while body scrolls cleanly inside
- [ ] Uses `100dvh` so mobile URL bar does not hide footer actions
