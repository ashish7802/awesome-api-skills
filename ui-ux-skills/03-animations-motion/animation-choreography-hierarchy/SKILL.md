---
name: animation-choreography-hierarchy
title: "Directional Continuity & Spatial Origin Mapping"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Motion Choreography"
difficulty: Foundational
version: "1.0.0"
standards: ["Material Design 3 Spatial Motion", "Apple HIG"]
tags: ["transform-origin", "spatial-continuity", "menus", "choreography"]
---

# Directional Continuity & Spatial Origin Mapping

> **Domain**: Animations & Motion / Motion Choreography · **Difficulty**: Foundational

## Summary

Anchor every popover, menu, and drawer to the spatial edge or trigger that spawned it (`transform-origin`) so users maintain mental continuity.

## Authoritative Standards & Reference

- **Standards**: Material Design 3 Spatial Motion, Apple HIG
- **Reference**: https://m3.material.io/styles/motion/overview
- **Tags**: transform-origin, spatial-continuity, menus, choreography

## Implementation Pattern

```css
.dropdown-top-right { transform-origin: top right; }
.dropdown-bottom-left { transform-origin: bottom left; }
@keyframes menu-pop { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
.dropdown-menu { animation: menu-pop 140ms cubic-bezier(0.16, 1, 0.3, 1); }
```

## Common Pitfalls to Avoid

- Opening a top-right account menu from `transform-origin: center` makes it feel detached from the avatar button that triggered it
- Sliding a "Previous Step" wizard panel in from the right instead of the left confuses directional progress

## Verification Checklist

- [ ] Dropdowns set `transform-origin` matching their anchor corner
- [ ] Wizard/carousel transitions slide directionally matching forward vs backward navigation
