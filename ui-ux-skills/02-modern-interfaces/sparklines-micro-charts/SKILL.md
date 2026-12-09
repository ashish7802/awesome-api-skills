---
name: sparklines-micro-charts
title: "Inline Sparklines & Micro-Charts"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Data Display"
difficulty: Intermediate
version: "1.0.0"
standards: ["Edward Tufte Sparklines", "SVG"]
tags: ["sparkline", "svg", "trends", "micro-charts"]
---

# Inline Sparklines & Micro-Charts

> **Domain**: Modern Interfaces / Data Display · **Difficulty**: Intermediate

## Summary

Embed lightweight word-sized SVG trend lines inside table rows and KPI tiles to show trajectory without full chart axes.

## Authoritative Standards & Reference

- **Standards**: Edward Tufte Sparklines, SVG
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/SVG/Element/polyline
- **Tags**: sparkline, svg, trends, micro-charts

## Implementation Pattern

```tsx
export function Sparkline({ points, label }: { points: number[]; label: string }) {
  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const coords = points
    .map((v, i) => `${(i / Math.max(1, points.length - 1)) * 100},${24 - ((v - min) / Math.max(1, max - min)) * 20}`)
    .join(' ');
  return (
    <svg viewBox="0 0 100 28" className="w-24 h-7" role="img" aria-label={label}>
      <polyline fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" points={coords} />
    </svg>
  );
}
```

## Common Pitfalls to Avoid

- Truncating Y-axes aggressively on volatile metrics can exaggerate tiny 0.1% noise into scary spikes
- Rendering sparklines without an `aria-label` summary leaves screen reader users missing trend direction

## Verification Checklist

- [ ] Sparkline uses crisp `viewBox` coordinates and smooth stroke caps
- [ ] Includes concise `aria-label` summarizing start, end, and trend direction
