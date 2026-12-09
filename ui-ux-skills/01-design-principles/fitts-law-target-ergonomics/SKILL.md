---
name: fitts-law-target-ergonomics
title: "Fitts's Law & Interactive Target Ergonomics"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Foundational
version: "1.0.0"
standards: ["Laws of UX", "WCAG 2.2 SC 2.5.8", "Apple HIG"]
tags: ["fitts-law", "hit-targets", "ergonomics", "buttons"]
---

# Fitts's Law & Interactive Target Ergonomics

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Foundational

## Summary

Size primary actions generously and position them close to the user’s cursor or thumb trajectory to minimize acquisition time and mis-taps.

## Authoritative Standards & Reference

- **Standards**: Laws of UX, WCAG 2.2 SC 2.5.8, Apple HIG
- **Reference**: https://lawsofux.com/fittss-law/
- **Tags**: fitts-law, hit-targets, ergonomics, buttons

## Implementation Pattern

```css
.action-btn {
  min-height: 44px;
  min-width: 44px;
  padding-inline: 1.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
```

## Common Pitfalls to Avoid

- Making only an 14px icon clickable while leaving the surrounding button padding inert causes missed taps
- Placing destructive "Delete" actions directly adjacent to "Save" increases accidental error rates

## Verification Checklist

- [ ] Touch targets meet >= 44x44px (Apple HIG) or >= 24x24px minimum with spacing (WCAG 2.2 AA)
- [ ] Primary submit actions sit close to the last interacted form field or sticky footer
