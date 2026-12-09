---
name: responsive-dialog-viewport-padding
title: "Safe Scrollable Modal Sizing Across Short Laptop Viewports"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Mobile Viewports"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Flexbox", "Responsive Overlays"]
tags: ["modal-height", "min-h-0", "short-viewport", "responsive"]
---

# Safe Scrollable Modal Sizing Across Short Laptop Viewports

> **Domain**: Responsive & Adaptive / Mobile Viewports · **Difficulty**: Foundational

## Summary

Constrain centered modals with `max-h-[90dvh] flex flex-col overflow-hidden` and an inner `flex-1 min-h-0 overflow-y-auto` body so short 720px laptops never clip headers or footers.

## Authoritative Standards & Reference

- **Standards**: CSS Flexbox, Responsive Overlays
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/min-height
- **Tags**: modal-height, min-h-0, short-viewport, responsive

## Implementation Pattern

```html
<div class="max-h-[90dvh] w-full max-w-4xl flex flex-col overflow-hidden rounded-2xl">
  <header class="shrink-0 p-5 border-b border-slate-800">...</header>
  <div class="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5">...</div>
  <footer class="shrink-0 p-4 border-t border-slate-800">...</footer>
</div>
```

## Common Pitfalls to Avoid

- Setting a fixed `height: 750px` on a modal chops off the bottom Close button on 13-inch MacBook Air screens (`1280×720` viewport)
- Omitting `min-h-0` on flex scroll children can prevent inner vertical scrolling in Safari/Firefox

## Verification Checklist

- [ ] Modal header and footer stay pinned (`shrink-0`) while middle content scrolls smoothly
- [ ] Verified cleanly on short (`1280×680`) and phone (`390×844`) viewports
