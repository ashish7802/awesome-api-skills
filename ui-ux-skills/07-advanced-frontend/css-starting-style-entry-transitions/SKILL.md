---
name: css-starting-style-entry-transitions
title: "Pure-CSS Mount & Top-Layer Entry Transitions (`@starting-style`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Transitions Level 2"]
tags: ["starting-style", "allow-discrete", "dialog", "entry-animation"]
---

# Pure-CSS Mount & Top-Layer Entry Transitions (`@starting-style`)

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Intermediate

## Summary

Animate newly inserted elements, `<dialog>` modals, and `[popover]` panels smoothly from `display: none` without JavaScript double-`requestAnimationFrame` hacks using `@starting-style` and `transition-behavior: allow-discrete`.

## Authoritative Standards & Reference

- **Standards**: CSS Transitions Level 2
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style
- **Tags**: starting-style, allow-discrete, dialog, entry-animation

## Implementation Pattern

```css
dialog[open] {
  opacity: 1;
  transform: scale(1);
  transition: opacity 180ms ease, transform 180ms ease, overlay 180ms allow-discrete, display 180ms allow-discrete;
}
@starting-style {
  dialog[open] { opacity: 0; transform: scale(0.96); }
}
```

## Common Pitfalls to Avoid

- Placing `@starting-style` BEFORE the open state rule gets overridden by cascade order—always place `@starting-style` AFTER the target rule or nested inside it
- Omitting `overlay` and `display` with `allow-discrete` causes exit animations on `<dialog>` to vanish instantaneously

## Verification Checklist

- [ ] Places `@starting-style` after the active state declaration so cascade order works
- [ ] Zero JS `setTimeout` mount-class hacks needed for native `<dialog>`/`popover` animations
