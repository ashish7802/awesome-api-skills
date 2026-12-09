---
name: kpi-stat-cards-dashboard
title: "Dashboard KPI Stat Cards with Delta Context"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Data Display"
difficulty: Foundational
version: "1.0.0"
standards: ["Data Visualization UX"]
tags: ["kpi", "dashboard", "metrics", "tabular-nums"]
---

# Dashboard KPI Stat Cards with Delta Context

> **Domain**: Modern Interfaces / Data Display · **Difficulty**: Foundational

## Summary

Present headline metrics using tabular numerals, clear unit labels, directional comparison deltas, and an explicit timeframe baseline.

## Authoritative Standards & Reference

- **Standards**: Data Visualization UX
- **Reference**: https://www.nngroup.com/articles/dashboards-preattentive/
- **Tags**: kpi, dashboard, metrics, tabular-nums

## Implementation Pattern

```html
<article class="rounded-xl border border-slate-800 bg-slate-900 p-5">
  <p class="text-xs font-medium text-slate-400">P95 API Latency</p>
  <p class="mt-1 text-3xl font-bold font-mono tabular-nums text-white">142ms</p>
  <p class="mt-2 text-xs text-emerald-400">↓ 18ms faster vs last 7 days</p>
</article>
```

## Common Pitfalls to Avoid

- Showing "+12%" with zero timeframe ("vs yesterday? vs last year?") or polarity context (is +12% error rate good or bad?)
- Using green exclusively for positive numbers when lower is better (e.g. latency, churn, errors)

## Verification Checklist

- [ ] Every KPI card states the metric name, value with unit, and comparison period
- [ ] Delta indicators include directional arrow + text + semantic color (green for improvement, red for regression)
