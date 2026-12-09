---
name: pricing-comparison-matrix
title: "Pricing Tier Cards & Feature Comparison Matrix"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Marketing & Conversion UI"
difficulty: Intermediate
version: "1.0.0"
standards: ["Conversion UX", "HTML Tables"]
tags: ["pricing", "comparison-table", "saas", "cards"]
---

# Pricing Tier Cards & Feature Comparison Matrix

> **Domain**: Modern Interfaces / Marketing & Conversion UI · **Difficulty**: Intermediate

## Summary

Structure 3–4 clear plans with a monthly/annual billing toggle, one highlighted recommended tier, aligned CTA baselines, and collapsible detailed comparison rows.

## Authoritative Standards & Reference

- **Standards**: Conversion UX, HTML Tables
- **Reference**: https://www.nngroup.com/articles/comparison-tables/
- **Tags**: pricing, comparison-table, saas, cards

## Implementation Pattern

```css
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
  align-items: stretch;
}
.pricing-card { display: flex; flex-direction: column; }
.pricing-cta { margin-top: auto; }
```

## Common Pitfalls to Avoid

- Misaligned CTA buttons across pricing cards because one plan has 2 more bullet points than its neighbor
- Hiding billing frequency switches so users mistakenly think annual monthly-equivalent pricing is billed monthly

## Verification Checklist

- [ ] Billing toggle clearly updates both price and billing cadence copy simultaneously
- [ ] Feature comparison table uses sticky column headers and real `✓`/`—` with screen-reader text ("Included"/"Not included")
