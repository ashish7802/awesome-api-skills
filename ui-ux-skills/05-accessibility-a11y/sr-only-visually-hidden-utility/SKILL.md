---
name: sr-only-visually-hidden-utility
title: "Accessible Visually Hidden (`.sr-only`) Utility Pattern"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Screen Readers"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2", "Screen Reader Engineering"]
tags: ["sr-only", "visually-hidden", "screen-readers", "css"]
---

# Accessible Visually Hidden (`.sr-only`) Utility Pattern

> **Domain**: Accessibility (a11y) / Screen Readers · **Difficulty**: Foundational

## Summary

Hide text visually while keeping it fully accessible to screen readers using clip-path/1px clipping rather than `display: none` or `visibility: hidden`.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2, Screen Reader Engineering
- **Reference**: https://www.a11yproject.com/posts/how-to-hide-content/
- **Tags**: sr-only, visually-hidden, screen-readers, css

## Implementation Pattern

```css
.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
}
```

## Common Pitfalls to Avoid

- Using `display: none`, `visibility: hidden`, or `aria-hidden="true"` hides the label from screen readers too
- Using `position: fixed` or leaving `white-space: normal` can cause single-character line breaks that screen readers spell awkwardly

## Verification Checklist

- [ ] Uses `.sr-only` for screen-reader-only headings, skip links, and icon context
- [ ] Never puts `.sr-only` on interactive buttons without revealing them on `:focus` (`.focus:not-sr-only`)
