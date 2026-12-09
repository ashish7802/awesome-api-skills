---
name: wcag-22-target-size-minimum
title: "WCAG 2.2 Target Size Minimum (24×24px AA / 44×44px AAA)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Motor Accessibility"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.5.8 Target Size (Minimum)"]
tags: ["target-size", "wcag-2-5-8", "touch", "motor"]
---

# WCAG 2.2 Target Size Minimum (24×24px AA / 44×44px AAA)

> **Domain**: Accessibility (a11y) / Motor Accessibility · **Difficulty**: Foundational

## Summary

Ensure interactive buttons, icons, checkboxes, and tabs provide at least 24×24 CSS px hit area (44×44px recommended for touch) or equivalent spacing clearance.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.5.8 Target Size (Minimum)
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- **Tags**: target-size, wcag-2-5-8, touch, motor

## Implementation Pattern

```css
.icon-btn {
  min-width: 36px;
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
@media (pointer: coarse) {
  .icon-btn { min-width: 44px; min-height: 44px; }
}
```

## Common Pitfalls to Avoid

- Clustering 14×14px edit/delete/copy icon buttons 2px apart in table rows causes constant mis-clicks for motor-impaired and touch users
- Rendering tiny 12px pagination page-number links with zero padding

## Verification Checklist

- [ ] All standalone controls meet >= 24×24px on desktop and >= 44×44px on coarse touch pointers
- [ ] Close (`×`) buttons inside modals and banners have generous clickable padding
