---
name: fluid-breakpoint-text-truncation
title: "Graceful Multi-Line Clamping & Flex `min-w-0` Overflow Guard"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Responsive Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Overflow Module Level 4", "Defensive CSS"]
tags: ["min-w-0", "line-clamp", "overflow-wrap", "truncation"]
---

# Graceful Multi-Line Clamping & Flex `min-w-0` Overflow Guard

> **Domain**: Responsive & Adaptive / Responsive Architecture · **Difficulty**: Foundational

## Summary

Pair `min-width: 0` on flex/grid children with `line-clamp` and `overflow-wrap: anywhere` so long technical identifiers, URLs, and German/Finnish compound words never break mobile widths.

## Authoritative Standards & Reference

- **Standards**: CSS Overflow Module Level 4, Defensive CSS
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap
- **Tags**: min-w-0, line-clamp, overflow-wrap, truncation

## Implementation Pattern

```css
.flex-text-slot { min-width: 0; flex: 1; }
.url-token { overflow-wrap: anywhere; }
.clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
```

## Common Pitfalls to Avoid

- Forgetting `min-w-0` on a flex child prevents `text-overflow: ellipsis` from truncating and forces horizontal page scroll
- Truncating critical error messages or warning copy with `line-clamp-1` hides the actual fix

## Verification Checklist

- [ ] Every truncated flex/grid child includes `min-w-0`
- [ ] Error messages and headings wrap naturally instead of clipping critical meaning
