---
name: css-multi-column-editorial-flow
title: "Intrinsic Multi-Column Editorial Text Flow (`columns`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Fluid Layouts"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Multi-column Layout Module Level 1"]
tags: ["multi-column", "columns", "break-inside", "editorial"]
---

# Intrinsic Multi-Column Editorial Text Flow (`columns`)

> **Domain**: Responsive & Adaptive / Fluid Layouts · **Difficulty**: Intermediate

## Summary

Use CSS Multi-column Layout (`columns: 28ch 3; column-gap: 2.5rem`) with `break-inside: avoid` for glossary lists, link directories, and print-inspired layouts that naturally collapse to 1 column on narrow screens.

## Authoritative Standards & Reference

- **Standards**: CSS Multi-column Layout Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_multicol_layout
- **Tags**: multi-column, columns, break-inside, editorial

## Implementation Pattern

```css
.directory-index {
  columns: 18rem 3;
  column-gap: 2rem;
}
.directory-group {
  break-inside: avoid;
  margin-bottom: 1.5rem;
}
```

## Common Pitfalls to Avoid

- Applying multi-column layout to very tall scrolling articles forces users to scroll down and back up repeatedly to read the next column
- Omitting `break-inside: avoid` splits cards or headings awkwardly across column boundaries

## Verification Checklist

- [ ] Restricts multi-column flow to compact scannable directories or sections fitting within one viewport height
- [ ] Applies `break-inside: avoid` on grouped items and `break-after: avoid` on headings
