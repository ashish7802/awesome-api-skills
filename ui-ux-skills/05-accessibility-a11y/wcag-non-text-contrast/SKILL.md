---
name: wcag-non-text-contrast
title: "WCAG 2.2 Non-Text Contrast (3:1 for UI Controls & Charts)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Visual Accessibility"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.11 Non-text Contrast"]
tags: ["non-text-contrast", "wcag-1-4-11", "inputs", "borders"]
---

# WCAG 2.2 Non-Text Contrast (3:1 for UI Controls & Charts)

> **Domain**: Accessibility (a11y) / Visual Accessibility · **Difficulty**: Intermediate

## Summary

Ensure input borders, toggle tracks, checkboxes, focus rings, standalone icons, and meaningful chart graphics maintain >= 3:1 contrast against adjacent backgrounds.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.11 Non-text Contrast
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- **Tags**: non-text-contrast, wcag-1-4-11, inputs, borders

## Implementation Pattern

```css
input, select, textarea {
  background: #0f172a;
  border: 1px solid #475569; /* Strong enough boundary contrast against #090d16 / #0f172a */
}
input:focus-visible { border-color: #38bdf8; outline: 2px solid #38bdf8; outline-offset: 2px; }
```

## Common Pitfalls to Avoid

- Drawing ultra-faint `#e5e7eb` input borders on `#ffffff` backgrounds makes text fields nearly invisible to low-vision users (~1.2:1 contrast)
- Making inactive checkbox borders blend invisibly into dark card surfaces

## Verification Checklist

- [ ] Interactive form boundaries (inputs, checkboxes, switches, focus rings) pass >= 3:1 contrast
- [ ] Active tab underlines and selected indicator dots clearly stand out at >= 3:1
