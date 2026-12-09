---
name: interactive-data-legend-filter
title: "Interactive Chart Legend & Series Toggle"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Data Display"
difficulty: Intermediate
version: "1.0.0"
standards: ["Data Visualization Accessibility"]
tags: ["charts", "legend", "filtering", "data-viz"]
---

# Interactive Chart Legend & Series Toggle

> **Domain**: Modern Interfaces / Data Display · **Difficulty**: Intermediate

## Summary

Turn chart legends into focusable toggle buttons so users isolate or compare individual series cleanly without cluttering the visualization.

## Authoritative Standards & Reference

- **Standards**: Data Visualization Accessibility
- **Reference**: https://www.w3.org/WAI/tutorials/images/complex/
- **Tags**: charts, legend, filtering, data-viz

## Implementation Pattern

```tsx
<div className="flex flex-wrap gap-2" role="group" aria-label="Toggle chart series">
  {series.map((s) => (
    <button key={s.id} type="button" aria-pressed={visible.has(s.id)} onClick={() => toggleSeries(s.id)}
      className={`inline-flex items-center gap-2 px-2.5 py-1 rounded text-xs ${visible.has(s.id) ? 'text-white' : 'text-slate-500 line-through'}`}>
      <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: s.color }} aria-hidden="true" />
      <span>{s.label}</span>
    </button>
  ))}
</div>
```

## Common Pitfalls to Avoid

- Using 12 nearly identical shades of blue across chart series makes legend matching impossible
- Placing legends far from the chart forces constant back-and-forth eye travel

## Verification Checklist

- [ ] Disabled series strike through text and dim swatch cleanly
- [ ] Direct end-of-line labels are preferred when charting <= 4 lines
