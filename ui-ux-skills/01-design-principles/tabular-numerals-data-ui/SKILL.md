---
name: tabular-numerals-data-ui
title: "Tabular Numerals (`tabular-nums`) for Data UI"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Typography"
difficulty: Foundational
version: "1.0.0"
standards: ["OpenType Features", "CSS Fonts Module"]
tags: ["tabular-nums", "tables", "kpis", "numbers"]
---

# Tabular Numerals (`tabular-nums`) for Data UI

> **Domain**: Design Principles / Typography · **Difficulty**: Foundational

## Summary

Apply `font-variant-numeric: tabular-nums` to tables, counters, prices, timers, and KPIs so digits align vertically without jitter.

## Authoritative Standards & Reference

- **Standards**: OpenType Features, CSS Fonts Module
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric
- **Tags**: tabular-nums, tables, kpis, numbers

## Implementation Pattern

```css
.kpi-value, td.numeric, .countdown-timer {
  font-variant-numeric: tabular-nums;
  text-align: right;
}
```

## Common Pitfalls to Avoid

- Using proportional digits in live countdown timers or financial tables causes horizontal jitter and misaligned decimal points
- Forgetting to right-align numeric columns makes magnitude comparison slow

## Verification Checklist

- [ ] All financial amounts, latency numbers, and counters enable `tabular-nums`
- [ ] Numeric table columns are right-aligned along with their column headers
