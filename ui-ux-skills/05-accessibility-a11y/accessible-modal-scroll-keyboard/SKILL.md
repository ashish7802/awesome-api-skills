---
name: accessible-modal-scroll-keyboard
title: "Keyboard Scrollable Modal Content Regions"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Keyboard & Focus"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.1.1"]
tags: ["modal-scroll", "keyboard", "scrollable-region", "a11y"]
---

# Keyboard Scrollable Modal Content Regions

> **Domain**: Accessibility (a11y) / Keyboard & Focus · **Difficulty**: Foundational

## Summary

Give long scrollable modal bodies `tabIndex={0}` or ensure focus starts inside the scrollable region so keyboard users can scroll long guides with ArrowDown/PageDown.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.1.1
- **Reference**: https://dequeuniversity.com/rules/axe/4.10/scrollable-region-focusable
- **Tags**: modal-scroll, keyboard, scrollable-region, a11y

## Implementation Pattern

```html
<div role="dialog" aria-modal="true" aria-labelledby="doc-title" class="max-h-[90vh] flex flex-col">
  <h2 id="doc-title">Specification</h2>
  <div tabindex="0" class="flex-1 overflow-y-auto p-6 focus-visible:outline-sky-400">...</div>
</div>
```

## Common Pitfalls to Avoid

- A long read-only Terms or SKILL.md modal with no focusable elements inside the body makes it impossible for keyboard users to scroll down
- Setting `overflow: hidden` on the modal container without `flex-1 min-h-0` on the inner body cuts off content permanently on small laptop screens

## Verification Checklist

- [ ] Long scrollable modal body scrolls smoothly with ArrowDown/PageDown via keyboard
- [ ] Footer Close button stays anchored and reachable without scrolling 10 screens
