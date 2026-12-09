---
name: css-text-wrap-balance-pretty
title: "Balanced Headings & Orphan-Free Paragraphs (`text-wrap`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Typography Engineering"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Text Module Level 4"]
tags: ["text-wrap", "balance", "pretty", "typography"]
---

# Balanced Headings & Orphan-Free Paragraphs (`text-wrap`)

> **Domain**: Advanced Frontend / Typography Engineering · **Difficulty**: Foundational

## Summary

Eliminate awkward single-word orphans at the end of headings and body copy using `text-wrap: balance` on multi-line titles (<= 6 lines) and `text-wrap: pretty` on body paragraphs.

## Authoritative Standards & Reference

- **Standards**: CSS Text Module Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap
- **Tags**: text-wrap, balance, pretty, typography

## Implementation Pattern

```css
h1, h2, h3, .card-title {
  text-wrap: balance;
}
p, li {
  text-wrap: pretty;
}
```

## Common Pitfalls to Avoid

- Applying `text-wrap: balance` to long multi-paragraph body text wastes layout CPU and hits browser line-count caps (~6 lines)
- Expecting `text-wrap: balance` to shrink the element’s box width—it balances line breaks inside the existing box without changing its computed inline width

## Verification Checklist

- [ ] Restricts `text-wrap: balance` to headings, captions, and short callouts
- [ ] Applies `text-wrap: pretty` to readable body copy blocks
