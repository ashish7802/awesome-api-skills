---
name: aria-hidden-focusable-guard
title: "Preventing Focusable Descendants Inside `aria-hidden=\"true\"`"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Keyboard & Focus"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA 1.2", "axe aria-hidden-focus"]
tags: ["aria-hidden", "focus-bug", "inert", "axe"]
---

# Preventing Focusable Descendants Inside `aria-hidden="true"`

> **Domain**: Accessibility (a11y) / Keyboard & Focus · **Difficulty**: Foundational

## Summary

Never place focusable buttons, links, or inputs inside an `aria-hidden="true"` container—use `inert` or `hidden` whenever hiding interactive subtrees.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA 1.2, axe aria-hidden-focus
- **Reference**: https://dequeuniversity.com/rules/axe/4.10/aria-hidden-focus
- **Tags**: aria-hidden, focus-bug, inert, axe

## Implementation Pattern

```html
<!-- Correct: inert hides from BOTH assistive tech AND keyboard focus -->
<aside id="closed-drawer" inert>
  <a href="/settings">Settings</a>
</aside>
```

## Common Pitfalls to Avoid

- Setting `aria-hidden="true"` on a closed slide-out menu leaves all its `<a>` links focusable via Tab, causing invisible silent focus stops
- Putting `aria-hidden="true"` on a wrapper while forgetting a nested `tabIndex={0}` SVG or button inside it

## Verification Checklist

- [ ] Hidden interactive panels always use `hidden` or `inert`, never bare `aria-hidden="true"`
- [ ] Zero `aria-hidden-focus` violations in automated axe scans
