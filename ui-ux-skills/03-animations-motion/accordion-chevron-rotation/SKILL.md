---
name: accordion-chevron-rotation
title: "Synchronized Disclosure Chevron Rotation"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Transforms", "WAI-ARIA"]
tags: ["chevron", "accordion", "disclosure", "rotation"]
---

# Synchronized Disclosure Chevron Rotation

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Foundational

## Summary

Rotate disclosure chevrons cleanly 180deg (or 90deg for tree nodes) tied directly to `[aria-expanded="true"]` or `details[open]` for clear spatial orientation.

## Authoritative Standards & Reference

- **Standards**: CSS Transforms, WAI-ARIA
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details
- **Tags**: chevron, accordion, disclosure, rotation

## Implementation Pattern

```css
.chevron { transition: transform 180ms cubic-bezier(0.2, 0, 0, 1); }
button[aria-expanded="true"] .chevron, details[open] > summary .chevron { transform: rotate(180deg); }
```

## Common Pitfalls to Avoid

- Pointing a chevron upward when closed and downward when open inverts standard spatial expectation
- Animating chevron rotation out of sync with panel open state

## Verification Checklist

- [ ] Rotation binds declaratively to `aria-expanded="true"` or `details[open]`
- [ ] Icon is marked `aria-hidden="true"`
