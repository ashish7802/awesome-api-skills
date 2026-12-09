---
name: overscroll-behavior-containment
title: "Scroll Chaining Prevention (`overscroll-behavior: contain`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Mobile Viewports"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Overscroll Behavior Module Level 1"]
tags: ["overscroll-behavior", "scroll-chaining", "modals", "mobile"]
---

# Scroll Chaining Prevention (`overscroll-behavior: contain`)

> **Domain**: Responsive & Adaptive / Mobile Viewports · **Difficulty**: Foundational

## Summary

Apply `overscroll-behavior: contain` to scrollable modals, drawers, chat panes, and dropdowns so reaching the end of an inner list never scrolls the underlying page.

## Authoritative Standards & Reference

- **Standards**: CSS Overscroll Behavior Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior
- **Tags**: overscroll-behavior, scroll-chaining, modals, mobile

## Implementation Pattern

```css
.modal-body, .drawer-body, .dropdown-list {
  overflow-y: auto;
  overscroll-behavior: contain;
}
```

## Common Pitfalls to Avoid

- Omitting `overscroll-behavior: contain` causes trackpad and mobile thumb scrolls inside a modal to unexpectedly scroll the hidden background document
- Applying `overscroll-behavior-y: none` globally on `<html>` breaks users’ expected native pull-to-refresh on standard content pages

## Verification Checklist

- [ ] Every independent scroll pane inside modals, sidebars, and popovers sets `overscroll-behavior: contain`
- [ ] Native pull-to-refresh stays intact on standard top-level documents
