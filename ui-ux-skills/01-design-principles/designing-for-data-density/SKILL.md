---
name: designing-for-data-density
title: "Intentional UI Density Modes (Compact vs Comfortable)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Layout & Grids"
difficulty: Intermediate
version: "1.0.0"
standards: ["Enterprise UX", "Material Design 3"]
tags: ["density", "enterprise-ui", "tables", "ergonomics"]
---

# Intentional UI Density Modes (Compact vs Comfortable)

> **Domain**: Design Principles / Layout & Grids · **Difficulty**: Intermediate

## Summary

Calibrate padding, row heights, and font sizes to match task frequency—spacious for discovery, crisp and scannable for operational tables.

## Authoritative Standards & Reference

- **Standards**: Enterprise UX, Material Design 3
- **Reference**: https://m3.material.io/foundations/layout/applying-layout/window-size-classes
- **Tags**: density, enterprise-ui, tables, ergonomics

## Implementation Pattern

```css
[data-density="comfortable"] { --row-py: 0.75rem; --cell-px: 1rem; --table-fs: 0.875rem; }
[data-density="compact"]     { --row-py: 0.4375rem; --cell-px: 0.75rem; --table-fs: 0.8125rem; }
.data-table td { padding: var(--row-py) var(--cell-px); font-size: var(--table-fs); }
```

## Common Pitfalls to Avoid

- Applying giant marketing hero spacing inside data-heavy admin panels forces endless scrolling
- Cramming touch-screen mobile lists into 28px compact rows causes constant mis-taps

## Verification Checklist

- [ ] Density tokens adjust padding cleanly without clipping text or shrinking hit targets below accessible minimums
- [ ] Touch devices default to comfortable spacing even when desktop offers compact mode
