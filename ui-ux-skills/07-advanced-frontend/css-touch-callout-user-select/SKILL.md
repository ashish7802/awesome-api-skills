---
name: css-touch-callout-user-select
title: "Intentional Text Selection Boundaries (`user-select`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Basic User Interface Module Level 4"]
tags: ["user-select", "copy-paste", "micro-polish", "ux"]
---

# Intentional Text Selection Boundaries (`user-select`)

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Foundational

## Summary

Apply `user-select: none` selectively to drag handles, icon buttons, and interactive tabs so double-clicking controls never highlights ugly random chrome—while keeping code blocks, error messages, IDs, and docs 100% selectable.

## Authoritative Standards & Reference

- **Standards**: CSS Basic User Interface Module Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/user-select
- **Tags**: user-select, copy-paste, micro-polish, ux

## Implementation Pattern

```css
.drag-handle, .tab-trigger, .stepper-btn {
  user-select: none;
}
.copyable-id, pre code {
  user-select: text;
}
.one-click-token {
  user-select: all;
}
```

## Common Pitfalls to Avoid

- Setting `user-select: none` globally on `body` prevents users from copying error messages, order numbers, or quotes to search or share with support
- Applying `user-select: all` to multi-line code blocks prevents users from selecting a single line

## Verification Checklist

- [ ] All prose, tables, error codes, and IDs remain freely selectable
- [ ] Uses `user-select: all` sparingly on short single-token strings like API slugs or CLI commands
