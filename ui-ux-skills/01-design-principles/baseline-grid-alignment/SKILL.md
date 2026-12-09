---
name: baseline-grid-alignment
title: "Baseline Alignment for Mixed Typography & Controls"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Typography"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Flexbox", "Typography"]
tags: ["baseline", "alignment", "typography", "kpis"]
---

# Baseline Alignment for Mixed Typography & Controls

> **Domain**: Design Principles / Typography · **Difficulty**: Intermediate

## Summary

Align mixed-size text (e.g., KPI numbers with units, form labels with inline hints) on their typographic baseline rather than bounding-box center.

## Authoritative Standards & Reference

- **Standards**: CSS Flexbox, Typography
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/align-items
- **Tags**: baseline, alignment, typography, kpis

## Implementation Pattern

```css
.price-lockup {
  display: inline-flex;
  align-items: baseline;
  gap: 0.25rem;
}
.price-amount { font-size: 2.25rem; font-weight: 800; line-height: 1; }
.price-period { font-size: 0.875rem; color: var(--fg-muted); }
```

## Common Pitfalls to Avoid

- Using `align-items: center` on "$49 / month" makes "/ month" float awkwardly in the middle of the digits
- Misaligned inline icon + text rows create subtle jaggedness across navigation menus

## Verification Checklist

- [ ] Value + unit lockups ("141 skills", "$29/mo") use `align-items: baseline`
- [ ] Icon + label lockups use `align-items: center` with explicit icon sizing
