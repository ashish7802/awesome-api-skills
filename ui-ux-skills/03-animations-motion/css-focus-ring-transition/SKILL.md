---
name: css-focus-ring-transition
title: "Crisp Focus-Visible Outline Appearance"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.4.11", "CSS Selectors Level 4"]
tags: ["focus-visible", "outline", "keyboard", "responsiveness"]
---

# Crisp Focus-Visible Outline Appearance

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Foundational

## Summary

Keep keyboard focus rings instantaneous and unmistakable with crisp `outline-offset` spacing rather than slow fading rings that lag behind rapid Tab pressing.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.4.11, CSS Selectors Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible
- **Tags**: focus-visible, outline, keyboard, responsiveness

## Implementation Pattern

```css
:where(button, a, input, select, textarea, [tabindex]):focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: 2px;
  transition: outline-offset 90ms ease;
}
```

## Common Pitfalls to Avoid

- Adding a 300ms `transition: all` on buttons makes keyboard focus rings blur and trail sluggishly behind fast Tabbing
- Using `transition: all` accidentally animates unexpected properties like layout width or font size

## Verification Checklist

- [ ] Never use `transition: all`—always enumerate exact properties (`color, background-color, border-color, transform`)
- [ ] Focus rings appear immediately and pass >= 3:1 contrast against adjacent backgrounds
