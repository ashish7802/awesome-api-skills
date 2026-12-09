---
name: card-hover-elevation-restraint
title: "Restrained Hover Lift & Border Illumination"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Media Queries Level 4"]
tags: ["hover-lift", "cards", "pointer", "micro-interaction"]
---

# Restrained Hover Lift & Border Illumination

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Foundational

## Summary

Signal interactive cards with a subtle `-2px` vertical lift, crisp border contrast shift, and hover-gated transitions scoped to `@media (hover: hover)`.

## Authoritative Standards & Reference

- **Standards**: CSS Media Queries Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover
- **Tags**: hover-lift, cards, pointer, micro-interaction

## Implementation Pattern

```css
@media (hover: hover) and (pointer: fine) {
  .interactive-card { transition: transform 160ms ease, border-color 160ms ease; }
  .interactive-card:hover { transform: translateY(-2px); border-color: var(--accent-border); }
}
```

## Common Pitfalls to Avoid

- Applying hover lifts globally causes "sticky hover" states on iOS/Android after tapping a card
- Lifting cards by `-10px` causes the card bottom edge to leave the pointer and flicker endlessly

## Verification Checklist

- [ ] Hover lifts stay subtle (1–3px) and are gated behind `@media (hover: hover)`
- [ ] Keyboard `:focus-visible` receives equally prominent border/ring elevation
