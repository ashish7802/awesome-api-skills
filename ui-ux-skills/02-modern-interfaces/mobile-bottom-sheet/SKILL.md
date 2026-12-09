---
name: mobile-bottom-sheet
title: "Mobile Bottom Sheet Drawer Pattern"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Feedback & Overlays"
difficulty: Intermediate
version: "1.0.0"
standards: ["Material Design 3 Bottom Sheets", "Apple HIG Sheets"]
tags: ["bottom-sheet", "mobile-ui", "drawer", "thumb-zone"]
---

# Mobile Bottom Sheet Drawer Pattern

> **Domain**: Modern Interfaces / Feedback & Overlays · **Difficulty**: Intermediate

## Summary

Present mobile menus, filter selectors, and share actions in a thumb-reachable bottom sheet with a drag handle, rounded top corners, and safe-area padding.

## Authoritative Standards & Reference

- **Standards**: Material Design 3 Bottom Sheets, Apple HIG Sheets
- **Reference**: https://m3.material.io/components/bottom-sheets/overview
- **Tags**: bottom-sheet, mobile-ui, drawer, thumb-zone

## Implementation Pattern

```css
.bottom-sheet {
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  max-height: 85dvh;
  border-radius: 1.25rem 1.25rem 0 0;
  padding-bottom: max(1rem, env(safe-area-inset-bottom));
  overflow-y: auto;
  overscroll-behavior: contain;
}
```

## Common Pitfalls to Avoid

- Forgetting `overscroll-behavior: contain` causes background page scroll chaining when scrolling inside the sheet
- Omitting a visible Close button for users who cannot perform swipe-down gestures

## Verification Checklist

- [ ] Bottom sheet caps height at <= 85dvh so top backdrop tap-to-close remains reachable
- [ ] Bottom padding honors `env(safe-area-inset-bottom)` on gesture-bar phones
