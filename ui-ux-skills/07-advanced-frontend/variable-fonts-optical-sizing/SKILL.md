---
name: variable-fonts-optical-sizing
title: "Variable Fonts & Optical Sizing (`font-optical-sizing`, `wght`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Typography Engineering"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Fonts Module Level 4", "OpenType Variable Fonts"]
tags: ["variable-fonts", "optical-sizing", "woff2", "typography"]
---

# Variable Fonts & Optical Sizing (`font-optical-sizing`, `wght`)

> **Domain**: Advanced Frontend / Typography Engineering · **Difficulty**: Intermediate

## Summary

Replace 5 separate static font files with a single variable WOFF2 font supporting continuous `font-weight: 100 900` and `font-optical-sizing: auto` so small captions gain sturdier strokes while large display titles stay crisp.

## Authoritative Standards & Reference

- **Standards**: CSS Fonts Module Level 4, OpenType Variable Fonts
- **Reference**: https://web.dev/articles/variable-fonts
- **Tags**: variable-fonts, optical-sizing, woff2, typography

## Implementation Pattern

```css
@font-face {
  font-family: 'Inter Variable';
  src: url('/fonts/inter-var.woff2') format('woff2-variations');
  font-weight: 100 900;
  font-display: swap;
}
body { font-family: 'Inter Variable', sans-serif; font-optical-sizing: auto; }
```

## Common Pitfalls to Avoid

- Animating `font-weight` continuously on hover shifts adjacent word widths and causes neighboring nav links to jitter—reserve width or animate `color`/`opacity` instead
- Using `font-variation-settings` when high-level properties (`font-weight`, `font-optical-sizing`) exist overrides inherited axes unexpectedly

## Verification Checklist

- [ ] Declares weight range (`font-weight: 100 900`) in `@font-face` rather than a single weight
- [ ] Prefers high-level CSS properties over raw `font-variation-settings` for standard axes
