---
name: aria-apg-disclosure-button
title: "Simple Accessible Disclosure (`aria-expanded` & `aria-controls`)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "WAI-ARIA Widgets"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA APG Disclosure"]
tags: ["disclosure", "aria-expanded", "aria-controls", "simple-a11y"]
---

# Simple Accessible Disclosure (`aria-expanded` & `aria-controls`)

> **Domain**: Accessibility (a11y) / WAI-ARIA Widgets · **Difficulty**: Foundational

## Summary

Prefer the lightweight Disclosure pattern (`<button aria-expanded="false" aria-controls="id">`) for dropdown navs, filter drawers, and expandable help over heavy ARIA menus.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Disclosure
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
- **Tags**: disclosure, aria-expanded, aria-controls, simple-a11y

## Implementation Pattern

```tsx
<button type="button" aria-expanded={open} aria-controls="more-filters" onClick={() => setOpen((v) => !v)}>
  More filters
</button>
<div id="more-filters" hidden={!open}>...</div>
```

## Common Pitfalls to Avoid

- Applying complex `role="menu"` semantics to a filter popover containing checkboxes and search inputs
- Changing `aria-expanded` on an outer `<div>` instead of the `<button>` itself

## Verification Checklist

- [ ] `aria-expanded` sits directly on the `<button>` and matches visible panel state
- [ ] Closed panel uses `hidden` so Tab skips smoothly past hidden controls
