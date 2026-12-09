---
name: adaptive-charts-mobile-simplification
title: "Responsive Chart Simplification on Small Viewports"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Adaptive Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["Data Visualization Responsive UX"]
tags: ["responsive-charts", "compact-numbers", "mobile-data", "intl"]
---

# Responsive Chart Simplification on Small Viewports

> **Domain**: Responsive & Adaptive / Adaptive Patterns · **Difficulty**: Intermediate

## Summary

Reduce X-axis tick density, move side legends above/below the plot, and format large numbers compactly (`12.4k` via `Intl.NumberFormat` compact notation) on narrow screens.

## Authoritative Standards & Reference

- **Standards**: Data Visualization Responsive UX
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat
- **Tags**: responsive-charts, compact-numbers, mobile-data, intl

## Implementation Pattern

```ts
export const formatCompact = (n: number) =>
  new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
// 14250 -> "14.3K" (keeps Y-axis labels crisp on 390px screens)
```

## Common Pitfalls to Avoid

- Drawing 30 overlapping tilted date labels along a 320px chart X-axis turns the axis into an unreadable smudge
- Placing a 180px right-hand legend beside a 360px chart crushes the actual chart plot to 140px

## Verification Checklist

- [ ] Moves legends horizontally above or below charts on mobile widths
- [ ] Uses compact number formatting and reduced tick count on narrow viewports
