---
name: responsive-mobile-bottom-sheet
title: "Adaptive Mobile Bottom Sheet to Desktop Popover"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Adaptive Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["Apple HIG Sheets", "Material 3 Bottom Sheets"]
tags: ["bottom-sheet", "adaptive-ui", "mobile-ux", "popover"]
---

# Adaptive Mobile Bottom Sheet to Desktop Popover

> **Domain**: Responsive & Adaptive / Adaptive Patterns · **Difficulty**: Intermediate

## Summary

Render contextual filters and action menus as an anchored popover on pointer-fine desktop screens and automatically adapt them into a thumb-friendly bottom sheet on compact mobile viewports.

## Authoritative Standards & Reference

- **Standards**: Apple HIG Sheets, Material 3 Bottom Sheets
- **Reference**: https://m3.material.io/components/bottom-sheets/overview
- **Tags**: bottom-sheet, adaptive-ui, mobile-ux, popover

## Implementation Pattern

```css
.adaptive-panel {
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  max-height: 82dvh;
  border-radius: 1rem 1rem 0 0;
  padding-bottom: calc(1rem + env(safe-area-inset-bottom));
}
@media (min-width: 48rem) {
  .adaptive-panel {
    position: absolute;
    inset: calc(100% + 0.5rem) auto auto 0;
    width: 20rem;
    max-height: 26rem;
    border-radius: 0.75rem;
    padding-bottom: 1rem;
  }
}
```

## Common Pitfalls to Avoid

- Omitting `env(safe-area-inset-bottom)` places primary sheet action buttons directly under the iOS home indicator bar
- Allowing a bottom sheet to expand to 100dvh without a visible close button traps mobile users

## Verification Checklist

- [ ] Provides an explicit close button and Escape/backdrop dismissal in both mobile and desktop modes
- [ ] Caps mobile sheet height at `<= 85dvh` with internal `overflow-y: auto` scrolling
