---
name: switch-thumb-translation
title: "Crisp Toggle Switch Thumb & Track Transition"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Micro-Animations"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA Switch APG"]
tags: ["switch", "toggle", "translatex", "controls"]
---

# Crisp Toggle Switch Thumb & Track Transition

> **Domain**: Animations & Motion / Micro-Animations · **Difficulty**: Foundational

## Summary

Animate toggle switch thumbs via `translateX` on `aria-checked="true"` with fast 150ms easing so binary settings feel unmistakably physical.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Switch APG
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/switch/
- **Tags**: switch, toggle, translatex, controls

## Implementation Pattern

```css
.switch-thumb {
  transform: translateX(2px);
  transition: transform 150ms cubic-bezier(0.2, 0, 0, 1);
}
[role="switch"][aria-checked="true"] .switch-thumb { transform: translateX(20px); }
```

## Common Pitfalls to Avoid

- Using `left: 2px → 20px` instead of `transform: translateX()` causes unnecessary layout work
- Using toggle switches inside forms that require clicking a separate "Save" button—switches imply immediate effect; use checkboxes for deferred submit

## Verification Checklist

- [ ] Uses `role="switch"` with `aria-checked="true|false"`
- [ ] Track contrast clearly differentiates On vs Off even without color
