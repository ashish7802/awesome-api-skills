---
name: css-popover-backdrop-fade
title: "Smooth Native `::backdrop` Transition for `<dialog>`"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Browser Native Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Dialog Element", "CSS Transitions Level 2"]
tags: ["backdrop", "dialog", "starting-style", "top-layer"]
---

# Smooth Native `::backdrop` Transition for `<dialog>`

> **Domain**: Animations & Motion / Browser Native Motion · **Difficulty**: Intermediate

## Summary

Animate the native top-layer `dialog::backdrop` opacity cleanly alongside the modal panel using `@starting-style` and `allow-discrete`.

## Authoritative Standards & Reference

- **Standards**: HTML Dialog Element, CSS Transitions Level 2
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/::backdrop
- **Tags**: backdrop, dialog, starting-style, top-layer

## Implementation Pattern

```css
dialog::backdrop {
  background: rgb(9 13 22 / 0%);
  transition: background-color 180ms ease, display 180ms allow-discrete, overlay 180ms allow-discrete;
}
dialog[open]::backdrop { background: rgb(9 13 22 / 75%); }
@starting-style { dialog[open]::backdrop { background: rgb(9 13 22 / 0%); } }
```

## Common Pitfalls to Avoid

- Forgetting that `::backdrop` does NOT inherit CSS custom properties from `:root` in older browsers—declare tokens directly or use explicit color values
- Animating `backdrop-filter: blur(0px → 12px)` per frame is GPU-heavy; prefer static blur + fading opacity/alpha

## Verification Checklist

- [ ] Backdrop opacity animates cleanly in and out with zero jarring pop
- [ ] Respects `prefers-reduced-motion: reduce`
