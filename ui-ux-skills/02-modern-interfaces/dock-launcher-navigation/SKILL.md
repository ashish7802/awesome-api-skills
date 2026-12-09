---
name: dock-launcher-navigation
title: "Floating Bottom Dock & Quick Switcher"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Navigation Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["Spatial Workspace UI"]
tags: ["dock", "canvas-ui", "toolbar", "floating-nav"]
---

# Floating Bottom Dock & Quick Switcher

> **Domain**: Modern Interfaces / Navigation Patterns · **Difficulty**: Intermediate

## Summary

Anchor a compact floating tool dock for canvas/creative workspaces with crisp active state dots, keyboard shortcuts, and non-blocking viewport clearance.

## Authoritative Standards & Reference

- **Standards**: Spatial Workspace UI
- **Reference**: https://developer.apple.com/design/human-interface-guidelines/toolbars
- **Tags**: dock, canvas-ui, toolbar, floating-nav

## Implementation Pattern

```css
.canvas-dock {
  position: fixed;
  bottom: max(1rem, env(safe-area-inset-bottom));
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem;
  border-radius: 0.875rem;
  background: rgb(15 23 42 / 90%);
  backdrop-filter: blur(12px);
  border: 1px solid rgb(255 255 255 / 12%);
}
```

## Common Pitfalls to Avoid

- Letting a floating dock overlap bottom pagination controls or form submit buttons on short viewports
- Adding exaggerated macOS-style magnification scaling on hover that shifts neighboring icon targets away from the cursor

## Verification Checklist

- [ ] Main content adds sufficient bottom padding so nothing scrolls hidden behind the dock
- [ ] Each tool button shows active state, tooltip, and single-key shortcut hint
