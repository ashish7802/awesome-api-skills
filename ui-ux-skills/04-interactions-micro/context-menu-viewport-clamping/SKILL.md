---
name: context-menu-viewport-clamping
title: "Custom Context Menu with Viewport Boundary Clamping"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Overlays & Focus"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA Menu Pattern"]
tags: ["context-menu", "right-click", "clamping", "positioning"]
---

# Custom Context Menu with Viewport Boundary Clamping

> **Domain**: Interactions & Micro-UX / Overlays & Focus · **Difficulty**: Intermediate

## Summary

Clamp right-click context menu coordinates inside viewport bounds, close on Escape/scroll/outside-click, and always preserve an accessible non-right-click trigger button.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Menu Pattern
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/
- **Tags**: context-menu, right-click, clamping, positioning

## Implementation Pattern

```ts
export function clampMenuPosition(x: number, y: number, menuW: number, menuH: number, pad = 12) {
  return {
    left: Math.max(pad, Math.min(x, window.innerWidth - menuW - pad)),
    top: Math.max(pad, Math.min(y, window.innerHeight - menuH - pad)),
  };
}
```

## Common Pitfalls to Avoid

- Hiding critical actions exclusively behind right-click makes them invisible on touch devices and undiscoverable for keyboard users
- Overriding the browser’s native right-click menu globally blocks Inspect, Copy, and Spellcheck

## Verification Checklist

- [ ] Every custom context menu action is also reachable via a visible `⋯` button
- [ ] Clamps cleanly within viewport edges near bottom-right corners
