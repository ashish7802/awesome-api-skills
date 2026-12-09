---
name: accessible-charts-data-alternatives
title: "Accessible Charts & Data Visualization Alternatives"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Media & Graphics"
difficulty: Intermediate
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.1.1", "WCAG 2.2 SC 1.4.1"]
tags: ["charts-a11y", "data-viz", "alt-text", "table-toggle"]
---

# Accessible Charts & Data Visualization Alternatives

> **Domain**: Accessibility (a11y) / Media & Graphics · **Difficulty**: Intermediate

## Summary

Provide a concise summary caption (`aria-label`), keyboard-navigable data points or toggleable HTML `<table>` view, and color-blind safe patterns for every chart.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.1.1, WCAG 2.2 SC 1.4.1
- **Reference**: https://www.w3.org/WAI/tutorials/images/complex/
- **Tags**: charts-a11y, data-viz, alt-text, table-toggle

## Implementation Pattern

```tsx
<figure>
  <figcaption className="flex items-center justify-between text-sm font-semibold">
    <span>Skills by Domain (466 total)</span>
    <button type="button" onClick={() => setShowTable((v) => !v)} className="text-xs text-sky-400">
      {showTable ? 'Show chart' : 'View data table'}
    </button>
  </figcaption>
  {showTable ? <DomainDataTable data={data} /> : <DomainBarChart data={data} />}
</figure>
```

## Common Pitfalls to Avoid

- Rendering a `<canvas>` or `<svg>` chart with zero text summary or underlying data table makes trends invisible to blind users
- Hover-only chart tooltips cannot be inspected by keyboard or screen-reader users

## Verification Checklist

- [ ] Every complex chart states key takeaway in caption and offers an accessible data table view
- [ ] Series are distinguishable by label/pattern/shape as well as color
