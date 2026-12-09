---
name: html-popover-api-top-layer
title: "Zero-Z-Index Popovers with the Native HTML Popover API"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern Web Platform"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Living Standard — Popover API"]
tags: ["popover-api", "top-layer", "light-dismiss", "z-index"]
---

# Zero-Z-Index Popovers with the Native HTML Popover API

> **Domain**: Advanced Frontend / Modern Web Platform · **Difficulty**: Intermediate

## Summary

Render dropdowns, hint cards, and menus in the browser Top Layer using `popover="auto"` and `popovertarget`, gaining built-in light-dismiss, Escape handling, and zero `z-index` stacking bugs.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard — Popover API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API
- **Tags**: popover-api, top-layer, light-dismiss, z-index

## Implementation Pattern

```html
<button popovertarget="filter-popover" popovertargetaction="toggle">Filters</button>
<div id="filter-popover" popover="auto" class="rounded-xl bg-slate-900 border border-slate-700 p-4">
  <p class="text-sm text-slate-200">Choose active domains</p>
</div>
```

## Common Pitfalls to Avoid

- Using `popover="auto"` for blocking confirmations instead of `<dialog>.showModal()`—popovers are non-modal and do not trap focus
- Forgetting that `:popover-open` animates nicely only when paired with `@starting-style` and `transition-behavior: allow-discrete`

## Verification Checklist

- [ ] Uses `popover="auto"` for light-dismiss menus and `<dialog>` for true modal workflows
- [ ] Renders cleanly above `overflow: hidden` ancestors without `z-index: 9999` hacks
