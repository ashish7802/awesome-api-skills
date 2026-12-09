---
name: mobile-first-min-width-breakpoints
title: "Mobile-First Progressive `min-width` Breakpoints"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Responsive Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Media Queries Level 4"]
tags: ["mobile-first", "breakpoints", "min-width", "responsive"]
---

# Mobile-First Progressive `min-width` Breakpoints

> **Domain**: Responsive & Adaptive / Responsive Architecture · **Difficulty**: Foundational

## Summary

Author single-column mobile styles as the clean default and layer multi-column enhancements via ascending `min-width` media queries aligned to content needs.

## Authoritative Standards & Reference

- **Standards**: CSS Media Queries Level 4
- **Reference**: https://web.dev/learn/design/media-queries
- **Tags**: mobile-first, breakpoints, min-width, responsive

## Implementation Pattern

```css
.catalog-grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }
@media (min-width: 40rem) { .catalog-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 64rem) { .catalog-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
```

## Common Pitfalls to Avoid

- Writing desktop-first `max-width` overrides forces mobile devices to download and undo complex multi-column rules
- Hardcoding breakpoints to specific phone brand pixel widths instead of where the content genuinely needs more room

## Verification Checklist

- [ ] Layout renders cleanly with zero horizontal overflow at 320px, 390px, 768px, 1024px, and 1440px
- [ ] Uses `em`/`rem` or consistent Tailwind breakpoint tokens uniformly
