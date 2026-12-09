---
name: drawer-backdrop-coordination
title: "Off-Canvas Drawer Slide & Background Isolation"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Choreography"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Inert Attribute", "CSS Transforms"]
tags: ["drawer-motion", "off-canvas", "inert", "scroll-lock"]
---

# Off-Canvas Drawer Slide & Background Isolation

> **Domain**: Animations & Motion / Motion Choreography · **Difficulty**: Intermediate

## Summary

Slide side drawers off-screen with `translateX(±100%)`, synchronize scrim fade, lock background scroll cleanly without layout shift, and mark background `inert`.

## Authoritative Standards & Reference

- **Standards**: HTML Inert Attribute, CSS Transforms
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert
- **Tags**: drawer-motion, off-canvas, inert, scroll-lock

## Implementation Pattern

```css
html { scrollbar-gutter: stable; } /* Prevents page jump when locking body scroll */
.side-drawer {
  transform: translateX(100%);
  transition: transform 240ms cubic-bezier(0.16, 1, 0.3, 1);
}
.side-drawer[data-open="true"] { transform: translateX(0); }
```

## Common Pitfalls to Avoid

- Setting `overflow: hidden` on `<body>` without `scrollbar-gutter: stable` makes the whole page shift sideways by 15px on Windows every time a drawer opens
- Leaving closed off-canvas drawers focusable via Tab key

## Verification Checklist

- [ ] Closed drawer sets `inert` or `visibility: hidden` so Tab never enters off-screen links
- [ ] Page does not jump horizontally when scroll lock engages
