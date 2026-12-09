---
name: dark-mode-elevation-surfaces
title: "Dark Mode Elevation & Desaturated Accents"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Color Theory"
difficulty: Intermediate
version: "1.0.0"
standards: ["Material Design 3", "Apple HIG"]
tags: ["dark-mode", "elevation", "surfaces", "halation"]
---

# Dark Mode Elevation & Desaturated Accents

> **Domain**: Design Principles / Color Theory · **Difficulty**: Intermediate

## Summary

Express depth in dark themes by stepping surface lightness upward (rather than heavy black shadows) and slightly desaturating bright accents.

## Authoritative Standards & Reference

- **Standards**: Material Design 3, Apple HIG
- **Reference**: https://m3.material.io/styles/elevation/overview
- **Tags**: dark-mode, elevation, surfaces, halation

## Implementation Pattern

```css
:root[data-theme="dark"] {
  --surface-0: #090d16; /* Base canvas (not pure #000 to reduce halation) */
  --surface-1: #0f172a; /* Cards */
  --surface-2: #162036; /* Popovers & dropdowns */
  --ink-primary: #f1f5f9; /* Slightly softened white to reduce eye strain */
  --ink-muted: #94a3b8;
}
```

## Common Pitfalls to Avoid

- Using pure #FFFFFF text on pure #000000 causes astigmatic halation and eye fatigue
- Keeping pure saturated neon colors on dark backgrounds makes text vibrate visually

## Verification Checklist

- [ ] Higher z-index layers (modals, menus) use noticeably lighter surface tones plus subtle hairline borders
- [ ] Body and muted text both pass WCAG 4.5:1 against their specific surface step
