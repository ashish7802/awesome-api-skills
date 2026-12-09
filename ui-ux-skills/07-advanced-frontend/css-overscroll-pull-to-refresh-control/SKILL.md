---
name: css-overscroll-pull-to-refresh-control
title: "Preventing Scroll Chaining in Modals & Drawers (`overscroll-behavior`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Overscroll Behavior Module Level 1"]
tags: ["overscroll-behavior", "scroll-chaining", "modals", "drawers"]
---

# Preventing Scroll Chaining in Modals & Drawers (`overscroll-behavior`)

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Foundational

## Summary

Stop scroll momentum inside modals, dropdown menus, and sidebars from leaking out to scroll the background document by applying `overscroll-behavior: contain` on every internal scrollable pane.

## Authoritative Standards & Reference

- **Standards**: CSS Overscroll Behavior Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior
- **Tags**: overscroll-behavior, scroll-chaining, modals, drawers

## Implementation Pattern

```css
.modal-scroll-body,
.sidebar-scroll-list {
  overflow-y: auto;
  overscroll-behavior: contain;
}
```

## Common Pitfalls to Avoid

- Setting `overscroll-behavior-y: none` on `html` disables mobile browser pull-to-refresh everywhere, frustrating mobile users expecting refresh
- Using JS `touchmove` `preventDefault()` listeners to stop scroll chaining blocks compositor scrolling and hurts INP

## Verification Checklist

- [ ] Every scrollable modal body, drawer, and popover list sets `overscroll-behavior: contain`
- [ ] Never blocks native pull-to-refresh on standard scrolling pages unnecessarily
