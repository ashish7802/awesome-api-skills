---
name: inline-metric-progress-bar
title: "Quota & Usage Meter Bar (`<meter>` / Progressbar)"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Data Display"
difficulty: Foundational
version: "1.0.0"
standards: ["HTML Meter Element", "WAI-ARIA"]
tags: ["quota", "meter", "usage-bar", "billing-ui"]
---

# Quota & Usage Meter Bar (`<meter>` / Progressbar)

> **Domain**: Modern Interfaces / Data Display · **Difficulty**: Foundational

## Summary

Visualize bounded resource usage (storage, API quota, seats) using clear numerator/denominator labels, threshold color shifts (normal/warning/critical), and accessible value semantics.

## Authoritative Standards & Reference

- **Standards**: HTML Meter Element, WAI-ARIA
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meter
- **Tags**: quota, meter, usage-bar, billing-ui

## Implementation Pattern

```tsx
<div className="space-y-1.5">
  <div className="flex justify-between text-xs font-mono">
    <span className="text-slate-300">Monthly API Calls</span>
    <span className="text-slate-400 tabular-nums">{used.toLocaleString()} / {limit.toLocaleString()}</span>
  </div>
  <div role="progressbar" aria-label="Monthly API Calls" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}
    className="h-2 rounded-full bg-slate-800 overflow-hidden">
    <div className={`h-full rounded-full ${pct > 90 ? 'bg-rose-500' : pct > 75 ? 'bg-amber-400' : 'bg-sky-400'}`} style={{ width: `${Math.min(100, pct)}%` }} />
  </div>
</div>
```

## Common Pitfalls to Avoid

- Rendering a progress bar with zero exact numeric text forces users to guess how close they are to quota
- Allowing `width > 100%` when overage occurs breaks container clipping

## Verification Checklist

- [ ] Bar width is clamped between 0% and 100% while text displays exact overage if exceeded
- [ ] Threshold warnings (>75%, >90%) pair color shift with explicit warning copy
