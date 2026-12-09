---
name: css-color-scheme-native-controls
title: "Dark-Aware Native Controls & Scrollbars via `color-scheme`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Color"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Color Adjustment Module Level 1"]
tags: ["color-scheme", "native-controls", "scrollbars", "dark-mode"]
---

# Dark-Aware Native Controls & Scrollbars via `color-scheme`

> **Domain**: Advanced Frontend / Modern CSS Color · **Difficulty**: Foundational

## Summary

Set `color-scheme: dark` (or `light dark`) on `:root` so browser-painted scrollbars, `<select>` dropdowns, date pickers, checkboxes, and initial paint canvas match the app theme with zero white flash.

## Authoritative Standards & Reference

- **Standards**: CSS Color Adjustment Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme
- **Tags**: color-scheme, native-controls, scrollbars, dark-mode

## Implementation Pattern

```css
:root {
  color-scheme: dark;
  background-color: #090d16;
  color: #f8fafc;
}
```

## Common Pitfalls to Avoid

- Styling a dark page without `color-scheme: dark` leaves bright white native scrollbars and glaring white `<option>` menus on Windows/Linux
- Adding `color-scheme` only inside a JS-injected class instead of the initial `<meta name="color-scheme">` causes a white FOUC flash

## Verification Checklist

- [ ] Includes `<meta name="color-scheme" content="dark">` or matching CSS `:root { color-scheme }`
- [ ] Native `<select>`, `<input type="date">`, and scrollbars blend seamlessly with the UI surface
