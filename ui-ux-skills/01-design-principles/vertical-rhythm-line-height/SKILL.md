---
name: vertical-rhythm-line-height
title: "Line-Height & Vertical Rhythm Pairing"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Typography"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.4.12", "CSS Typography"]
tags: ["line-height", "leading", "vertical-rhythm", "typography"]
---

# Line-Height & Vertical Rhythm Pairing

> **Domain**: Design Principles / Typography · **Difficulty**: Foundational

## Summary

Use tight unitless line-heights (1.05–1.25) for large display headings and generous line-heights (1.5–1.7) for multi-line body copy.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.4.12, CSS Typography
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/line-height
- **Tags**: line-height, leading, vertical-rhythm, typography

## Implementation Pattern

```css
h1, h2 { line-height: 1.15; letter-spacing: -0.02em; }
p, li { line-height: 1.6; }
p + p { margin-top: 1em; }
```

## Common Pitfalls to Avoid

- Setting pixel line-heights (e.g. `line-height: 20px`) causes text to collide vertically when users zoom font size
- Using `line-height: 1.6` on a 56px hero title leaves huge awkward vertical gaps between wrapped lines

## Verification Checklist

- [ ] All `line-height` declarations use unitless numbers rather than fixed pixels
- [ ] Body paragraphs satisfy WCAG 1.4.12 (>= 1.5 line-height, >= 2x paragraph spacing)
