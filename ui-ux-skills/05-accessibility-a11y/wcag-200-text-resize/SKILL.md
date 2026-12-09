---
name: wcag-200-text-resize
title: "200% Text Resize Resilience (`rem` Typography & Flexible Containers)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Responsive Accessibility"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.4 Resize Text", "WCAG 2.2 SC 1.4.12 Text Spacing"]
tags: ["text-resize", "rem", "wcag-1-4-4", "typography"]
---

# 200% Text Resize Resilience (`rem` Typography & Flexible Containers)

> **Domain**: Accessibility (a11y) / Responsive Accessibility · **Difficulty**: Foundational

## Summary

Author typography in `rem` units and avoid rigid fixed-height text boxes so increasing browser font size to 200% never clips or overlaps labels.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.4 Resize Text, WCAG 2.2 SC 1.4.12 Text Spacing
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
- **Tags**: text-resize, rem, wcag-1-4-4, typography

## Implementation Pattern

```css
/* Prefer min-height over fixed height on cards, headers, and buttons */
.action-pill { min-height: 2.5rem; padding: 0.5rem 1rem; font-size: 0.875rem; line-height: 1.3; }
```

## Common Pitfalls to Avoid

- Setting `height: 36px; overflow: hidden;` on buttons or nav items chops text vertically at 200% text size
- Setting `html { font-size: 16px; }` in pixels overrides the user’s OS/browser default font-size preference (keep root unset or percentage)

## Verification Checklist

- [ ] Font sizes use `rem` rather than hard `px` overrides on root
- [ ] Buttons and cards use `min-height` so scaled text expands gracefully
