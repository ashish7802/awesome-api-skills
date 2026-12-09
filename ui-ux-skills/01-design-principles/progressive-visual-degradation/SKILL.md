---
name: progressive-visual-degradation
title: "Graceful Visual Fallback & Content Resilience"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Visual Craft"
difficulty: Intermediate
version: "1.0.0"
standards: ["Defensive CSS", "WCAG 2.2"]
tags: ["defensive-css", "truncation", "resilience", "edge-cases"]
---

# Graceful Visual Fallback & Content Resilience

> **Domain**: Design Principles / Visual Craft · **Difficulty**: Intermediate

## Summary

Ensure layouts survive missing images, ultra-long titles, zero-item arrays, and 200% zoom without broken geometry or clipped buttons.

## Authoritative Standards & Reference

- **Standards**: Defensive CSS, WCAG 2.2
- **Reference**: https://ishadeed.com/article/defensive-css/
- **Tags**: defensive-css, truncation, resilience, edge-cases

## Implementation Pattern

```css
.card-title {
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.avatar { object-fit: cover; background: var(--surface-2); flex-shrink: 0; }
```

## Common Pitfalls to Avoid

- Designing cards exclusively around short 2-word placeholder titles that explode when real 60-character names arrive
- Omitting `min-w-0` on flex children prevents `truncate` / `text-overflow: ellipsis` from working

## Verification Checklist

- [ ] Flex children with truncation include `min-w-0`
- [ ] Long unbroken strings (URLs, tokens) wrap cleanly via `overflow-wrap: anywhere` or horizontal code scroll
