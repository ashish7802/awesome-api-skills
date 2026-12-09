---
name: wcag-text-contrast-aa-aaa
title: "WCAG 2.2 Text Contrast (4.5:1 AA / 3:1 Large / 7:1 AAA)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Visual Accessibility"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.3 Contrast (Minimum)", "WCAG 2.2 SC 1.4.6"]
tags: ["contrast", "wcag-1-4-3", "color", "readability"]
---

# WCAG 2.2 Text Contrast (4.5:1 AA / 3:1 Large / 7:1 AAA)

> **Domain**: Accessibility (a11y) / Visual Accessibility · **Difficulty**: Foundational

## Summary

Verify foreground/background luminance contrast reaches >= 4.5:1 for normal body text (<24px or <18.66px bold) and >= 3:1 for large display headings.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.3 Contrast (Minimum), WCAG 2.2 SC 1.4.6
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- **Tags**: contrast, wcag-1-4-3, color, readability

## Implementation Pattern

```css
/* On #090d16 dark canvas: #94a3b8 (slate-400) = ~7.4:1; #f8fafc = ~18.5:1 */
:root {
  --bg-page: #090d16;
  --text-primary: #f8fafc;
  --text-muted: #94a3b8; /* Avoid #475569 (slate-600) for readable body text */
}
```

## Common Pitfalls to Avoid

- Using low-contrast `text-slate-500` or light gray placeholder text on dark or white surfaces fails 4.5:1
- Forgetting to check contrast of colored text inside tinted alert pills (e.g., bright yellow text on white or dark blue text on dark slate)

## Verification Checklist

- [ ] All normal copy, labels, and links pass >= 4.5:1 against their immediate surface
- [ ] Placeholder hints, timestamps, and disabled-exempt labels are audited cleanly
