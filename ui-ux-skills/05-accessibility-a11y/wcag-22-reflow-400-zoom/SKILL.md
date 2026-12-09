---
name: wcag-22-reflow-400-zoom
title: "WCAG 2.2 Reflow at 400% Zoom (320 CSS px Width)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Responsive Accessibility"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.10 Reflow"]
tags: ["reflow", "wcag-1-4-10", "zoom", "320px"]
---

# WCAG 2.2 Reflow at 400% Zoom (320 CSS px Width)

> **Domain**: Accessibility (a11y) / Responsive Accessibility · **Difficulty**: Intermediate

## Summary

Verify the entire app reflows cleanly down to 320px CSS viewport width (1280px at 400% zoom) with zero horizontal scrolling or clipped controls.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.10 Reflow
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
- **Tags**: reflow, wcag-1-4-10, zoom, 320px

## Implementation Pattern

```css
/* Fluid grid prevents forced horizontal overflow even at 320px */
.responsive-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(260px, 100%), 1fr));
  gap: 1rem;
}
```

## Common Pitfalls to Avoid

- Writing `minmax(340px, 1fr)` without `min(340px, 100%)` overflows a 320px screen horizontally
- Setting fixed pixel widths (`width: 500px`) on modals or search inputs clips off-screen at 400% zoom

## Verification Checklist

- [ ] Zero unintended horizontal scrollbar at 320px width / 400% browser zoom
- [ ] Code blocks and wide data tables scroll horizontally within their own container without pushing page width
