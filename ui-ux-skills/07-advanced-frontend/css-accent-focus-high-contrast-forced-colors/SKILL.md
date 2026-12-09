---
name: css-accent-focus-high-contrast-forced-colors
title: "Windows High Contrast & Forced Colors Resilience (`forced-colors`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Color Adjustment Module Level 1", "WCAG 2.2 SC 1.4.11"]
tags: ["forced-colors", "high-contrast", "system-colors", "accessibility"]
---

# Windows High Contrast & Forced Colors Resilience (`forced-colors`)

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Intermediate

## Summary

Ensure custom buttons, focus rings, toggle switches, and SVG icons remain unmistakably visible when OS `forced-colors: active` strips background fills and box-shadows by using transparent `1px solid transparent` borders and system keywords.

## Authoritative Standards & Reference

- **Standards**: CSS Color Adjustment Module Level 1, WCAG 2.2 SC 1.4.11
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors
- **Tags**: forced-colors, high-contrast, system-colors, accessibility

## Implementation Pattern

```css
.pill-button {
  border: 1px solid transparent; /* becomes visible system border in Forced Colors mode */
}
.pill-button:focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: 2px;
}
@media (forced-colors: active) {
  .status-dot { forced-color-adjust: none; background: CanvasText; }
}
```

## Common Pitfalls to Avoid

- Relying solely on `box-shadow` for focus outlines or button boundaries makes controls disappear completely in Windows High Contrast Mode because forced colors strips `box-shadow`
- Applying `forced-color-adjust: none` globally defeats the user’s accessibility preference

## Verification Checklist

- [ ] Every interactive button/card uses a real `border` (even `transparent`) and native `outline` for focus
- [ ] Tested in Chrome DevTools Rendering panel with `Emulate CSS media feature forced-colors: active`
