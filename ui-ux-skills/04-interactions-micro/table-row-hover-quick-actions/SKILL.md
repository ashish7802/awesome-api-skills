---
name: table-row-hover-quick-actions
title: "Keyboard-Accessible Row Reveal Actions"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Productivity UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.1.1", "CSS Focus-Within"]
tags: ["focus-within", "row-actions", "tables", "keyboard"]
---

# Keyboard-Accessible Row Reveal Actions

> **Domain**: Interactions & Micro-UX / Productivity UX · **Difficulty**: Intermediate

## Summary

Reveal secondary row action icons cleanly on both `:hover` AND `:focus-within` (never hover-only!) so dense tables stay calm while remaining 100% keyboard operable.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.1.1, CSS Focus-Within
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-within
- **Tags**: focus-within, row-actions, tables, keyboard

## Implementation Pattern

```css
.row-actions { opacity: 0; transition: opacity 120ms ease; }
.table-row:hover .row-actions,
.table-row:focus-within .row-actions { opacity: 1; }
@media (hover: none) { .row-actions { opacity: 1; } }
```

## Common Pitfalls to Avoid

- Hiding row actions with `display: none` until `:hover` makes them completely unreachable via Tab key
- Hiding row actions on touch screens (`hover: none`) leaves mobile users with no way to trigger them

## Verification Checklist

- [ ] Uses `opacity: 0` + `:focus-within` rather than `display: none`
- [ ] Always visible by default on touch devices (`@media (hover: none)`)
