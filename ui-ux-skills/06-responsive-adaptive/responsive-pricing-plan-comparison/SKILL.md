---
name: responsive-pricing-plan-comparison
title: "Responsive Pricing & Feature Comparison Matrix"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Adaptive Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["Baymard Responsive Tables Research"]
tags: ["pricing-table", "comparison-matrix", "mobile-tabs", "responsive"]
---

# Responsive Pricing & Feature Comparison Matrix

> **Domain**: Responsive & Adaptive / Adaptive Patterns · **Difficulty**: Intermediate

## Summary

Transform wide desktop multi-tier comparison tables into focused mobile tier tabs or stacked summary cards with sticky tier headers so users can compare plans without disorienting horizontal dragging.

## Authoritative Standards & Reference

- **Standards**: Baymard Responsive Tables Research
- **Reference**: https://baymard.com/blog/mobile-comparison-tables
- **Tags**: pricing-table, comparison-matrix, mobile-tabs, responsive

## Implementation Pattern

```tsx
export function PricingTierTabs({ tiers, active, onSelect }: { tiers: string[]; active: string; onSelect: (t: string) => void }) {
  return (
    <div role="tablist" aria-label="Compare plans" className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-900 md:hidden">
      {tiers.map((tier) => (
        <button key={tier} role="tab" aria-selected={active === tier} onClick={() => onSelect(tier)}
          className="py-2 text-xs font-semibold rounded-md aria-selected:bg-sky-600 aria-selected:text-white">
          {tier}
        </button>
      ))}
    </div>
  );
}
```

## Common Pitfalls to Avoid

- Rendering a 5-column comparison table verbatim on a 375px phone forces horizontal scrolling where the feature label scrolls out of view
- Hiding key plan limits on mobile causes users to abandon checkout due to missing information

## Verification Checklist

- [ ] Mobile users can inspect every plan tier and feature row without losing row labels
- [ ] Desktop matrix keeps tier header and CTA sticky while scrolling long feature lists
