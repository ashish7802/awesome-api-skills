---
name: optimistic-checkmark-celebration
title: "Restrained Task Completion Motion (Strike + Tick)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Foundational
version: "1.0.0"
standards: ["Micro-Interaction Craft"]
tags: ["checklist", "completion", "micro-interaction", "delight"]
---

# Restrained Task Completion Motion (Strike + Tick)

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Foundational

## Summary

Reward checklist or todo completion with an instant SVG tick draw and subtle muted text transition so repeated completions feel gratifying without slowing rapid batch checking.

## Authoritative Standards & Reference

- **Standards**: Micro-Interaction Craft
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/transition
- **Tags**: checklist, completion, micro-interaction, delight

## Implementation Pattern

```css
.check-box { transition: background-color 140ms ease, border-color 140ms ease, transform 120ms ease; }
.check-box[data-checked="true"] { background: #10b981; border-color: #34d399; transform: scale(1.04); }
```

## Common Pitfalls to Avoid

- Launching a 3-second full-screen confetti explosion on every single routine checklist tick annoys power users
- Removing completed items instantaneously before the user sees their checkmark confirm the click

## Verification Checklist

- [ ] Visual check confirmation fires immediately (<150ms) and stays calm for high-frequency tasks
- [ ] Uses `aria-pressed` or native `<input type="checkbox">` semantics
