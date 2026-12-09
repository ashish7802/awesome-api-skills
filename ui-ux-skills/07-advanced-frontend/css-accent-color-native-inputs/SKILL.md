---
name: css-accent-color-native-inputs
title: "Branded Native Form Controls with `accent-color`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Color"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Basic User Interface Module Level 4"]
tags: ["accent-color", "checkbox", "radio", "forms"]
---

# Branded Native Form Controls with `accent-color`

> **Domain**: Advanced Frontend / Modern CSS Color · **Difficulty**: Foundational

## Summary

Brand native `<input type="checkbox">`, radio buttons, range sliders, and `<progress>` bars in one CSS line (`accent-color: #0ea5e9;`) while preserving native accessibility, keyboard focus, and contrast.

## Authoritative Standards & Reference

- **Standards**: CSS Basic User Interface Module Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/accent-color
- **Tags**: accent-color, checkbox, radio, forms

## Implementation Pattern

```css
:root {
  accent-color: #38bdf8;
}
input[type='checkbox'],
input[type='radio'] {
  cursor: pointer;
}
```

## Common Pitfalls to Avoid

- Replacing native checkboxes with custom `<div>` controls often breaks Spacebar toggling, indeterminate states, and Windows High Contrast mode
- Picking a very low-contrast accent color reduces checkbox checkmark visibility in browsers that compute foreground contrast automatically

## Verification Checklist

- [ ] Uses `accent-color` before building custom form control replacements
- [ ] Verifies checkmark legibility in both light and dark color schemes
