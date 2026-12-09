---
name: keyboard-accessible-tooltip-trigger
title: "Keyboard & Touch Accessible Info Trigger Pattern"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Overlays & Focus"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.1.1", "WCAG 2.2 SC 1.4.13"]
tags: ["tooltip", "keyboard-access", "info-icon", "wcag"]
---

# Keyboard & Touch Accessible Info Trigger Pattern

> **Domain**: Interactions & Micro-UX / Overlays & Focus · **Difficulty**: Foundational

## Summary

Attach info tooltips/popovers strictly to real `<button type="button">` elements—never to static `<span>` or `<svg>` icons—so keyboard and touch users can read every hint.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.1.1, WCAG 2.2 SC 1.4.13
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html
- **Tags**: tooltip, keyboard-access, info-icon, wcag

## Implementation Pattern

```html
<button type="button" aria-label="About P50 latency" aria-describedby="p50-tip" class="p-1 rounded hover:text-white">
  <svg aria-hidden="true" width="14" height="14">...</svg>
</button>
<span id="p50-tip" role="tooltip">Median response time published in vendor reference benchmarks.</span>
```

## Common Pitfalls to Avoid

- Putting a hover tooltip on a non-focusable `<i>` or `<svg>` locks out keyboard users completely
- Making the tooltip vanish when hovered fails WCAG 1.4.13 for screen-magnifier users

## Verification Checklist

- [ ] Trigger is always a native `<button type="button">` with an accessible label
- [ ] Tooltip activates on both `:hover` and `:focus-visible` and dismisses on Escape
