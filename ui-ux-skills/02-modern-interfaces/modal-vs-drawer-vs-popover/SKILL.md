---
name: modal-vs-drawer-vs-popover
title: "Overlay Selection: Modal Dialog vs Side Drawer vs Popover"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Feedback & Overlays"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA Dialog APG", "HTML Popover API"]
tags: ["modal", "drawer", "popover", "overlays"]
---

# Overlay Selection: Modal Dialog vs Side Drawer vs Popover

> **Domain**: Modern Interfaces / Feedback & Overlays · **Difficulty**: Intermediate

## Summary

Use modal dialogs for focused blocking decisions, slide-over drawers for contextual secondary editing/inspection, and light-dismiss popovers for quick menus.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Dialog APG, HTML Popover API
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
- **Tags**: modal, drawer, popover, overlays

## Implementation Pattern

```html
<!-- Native light-dismiss popover for non-blocking quick controls -->
<button popovertarget="filter-menu">Filter options</button>
<div id="filter-menu" popover class="rounded-xl border border-slate-700 bg-slate-900 p-4 shadow-2xl">
  ...
</div>
```

## Common Pitfalls to Avoid

- Stacking a modal on top of another modal traps users in disorienting nested backdrop layers
- Putting long multi-section forms inside tiny centered modals instead of a dedicated route or spacious drawer

## Verification Checklist

- [ ] Only one modal overlay is open at any moment
- [ ] All overlays dismiss cleanly via Escape key, backdrop click, and an explicit Close button
