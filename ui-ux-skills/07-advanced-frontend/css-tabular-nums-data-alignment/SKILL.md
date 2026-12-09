---
name: css-tabular-nums-data-alignment
title: "Jitter-Free Live Counters & Price Columns (`font-variant-numeric: tabular-nums`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Typography Engineering"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Fonts Module Level 4"]
tags: ["tabular-nums", "typography", "kpi", "tables"]
---

# Jitter-Free Live Counters & Price Columns (`font-variant-numeric: tabular-nums`)

> **Domain**: Advanced Frontend / Typography Engineering · **Difficulty**: Foundational

## Summary

Lock numeric glyphs to uniform character widths using `font-variant-numeric: tabular-nums` on timers, KPI counters, table numbers, and pagination badges so digits never wobble horizontally when updating.

## Authoritative Standards & Reference

- **Standards**: CSS Fonts Module Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric
- **Tags**: tabular-nums, typography, kpi, tables

## Implementation Pattern

```css
.kpi-value, .numeric-cell, .timer-readout {
  font-variant-numeric: tabular-nums lining-nums;
}
```

## Common Pitfalls to Avoid

- Using proportional digits inside ticking benchmarks or right-aligned financial tables makes columns zigzag unevenly
- Switching entire tables to monospace font instead of `tabular-nums` degrades prose readability in adjacent text columns

## Verification Checklist

- [ ] Every right-aligned numeric table column, countdown, and metric uses `tabular-nums`
- [ ] Decimal points align vertically down financial and latency tables
