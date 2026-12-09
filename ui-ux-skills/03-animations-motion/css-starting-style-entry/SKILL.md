---
name: css-starting-style-entry
title: "CSS `@starting-style` Entry Animations from `display: none`"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Browser Native Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Transitions Level 2"]
tags: ["starting-style", "allow-discrete", "dialog", "popover"]
---

# CSS `@starting-style` Entry Animations from `display: none`

> **Domain**: Animations & Motion / Browser Native Motion · **Difficulty**: Intermediate

## Summary

Animate native `<dialog>`, `[popover]`, and newly mounted elements directly from `display: none` into view using `@starting-style` and `transition-behavior: allow-discrete`.

## Authoritative Standards & Reference

- **Standards**: CSS Transitions Level 2
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style
- **Tags**: starting-style, allow-discrete, dialog, popover

## Implementation Pattern

```css
dialog[open] {
  opacity: 1;
  transform: scale(1);
  transition: opacity 180ms ease, transform 220ms cubic-bezier(0.2, 0, 0, 1), display 180ms allow-discrete, overlay 180ms allow-discrete;
}
@starting-style {
  dialog[open] { opacity: 0; transform: scale(0.96); }
}
```

## Common Pitfalls to Avoid

- Omitting `overlay 180ms allow-discrete` causes top-layer dialogs/popovers to vanish immediately before their exit fade finishes
- Placing `@starting-style` before the open-state rule loses specificity order

## Verification Checklist

- [ ] Includes `transition-behavior: allow-discrete` (or shorthand `allow-discrete`) on `display` and `overlay`
- [ ] Works cleanly even in browsers without `@starting-style` (snaps open without breaking)
