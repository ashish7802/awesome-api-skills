---
name: smart-form-autofocus-discipline
title: "Contextual `autoFocus` Discipline (Modals vs Page Load)"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Overlays & Focus"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2", "Mobile Virtual Keyboard UX"]
tags: ["autofocus", "focus-management", "mobile-keyboard", "modals"]
---

# Contextual `autoFocus` Discipline (Modals vs Page Load)

> **Domain**: Interactions & Micro-UX / Overlays & Focus · **Difficulty**: Foundational

## Summary

Auto-focus search inputs when a user explicitly opens a search modal (`Cmd+K`), but avoid hijacking initial focus on general multi-section landing pages.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2, Mobile Virtual Keyboard UX
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/autofocus
- **Tags**: autofocus, focus-management, mobile-keyboard, modals

## Implementation Pattern

```tsx
useEffect(() => {
  if (isOpen) {
    // Wait one frame for dialog visibility before focusing search input
    requestAnimationFrame(() => searchInputRef.current?.focus());
  }
}, [isOpen]);
```

## Common Pitfalls to Avoid

- Putting `autoFocus` on an input halfway down a page scrolls users past the hero header on load
- Auto-focusing inputs on initial mobile page load pops up the OS virtual keyboard, covering half the viewport

## Verification Checklist

- [ ] Focuses input cleanly inside explicitly user-triggered dialogs (`SearchModal`, `CreateModal`)
- [ ] Never pops up a mobile virtual keyboard unexpectedly on initial landing page load
