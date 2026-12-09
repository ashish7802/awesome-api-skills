---
name: css-grid-auto-fit-minmax
title: "Breakpoint-Free Intrinsic Grid (`auto-fit` / `auto-fill` + `minmax`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Intrinsic Layouts"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Grid Layout Level 1"]
tags: ["auto-fit", "auto-fill", "minmax", "intrinsic-grid"]
---

# Breakpoint-Free Intrinsic Grid (`auto-fit` / `auto-fill` + `minmax`)

> **Domain**: Responsive & Adaptive / Intrinsic Layouts · **Difficulty**: Foundational

## Summary

Build self-adapting card grids without writing a single media query using `repeat(auto-fill, minmax(min(260px, 100%), 1fr))`.

## Authoritative Standards & Reference

- **Standards**: CSS Grid Layout Level 1
- **Reference**: https://web.dev/learn/css/grid
- **Tags**: auto-fit, auto-fill, minmax, intrinsic-grid

## Implementation Pattern

```css
.intrinsic-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
  gap: 1rem;
}
```

## Common Pitfalls to Avoid

- Using `auto-fit` on filtered search results stretches a single matching card awkwardly across 100% of a 1440px screen—use `auto-fill` for catalog grids so 1 result keeps normal card width!
- Writing `minmax(280px, 1fr)` without `min(280px, 100%)` causes horizontal overflow on narrow 260px containers

## Verification Checklist

- [ ] Catalog grids use `auto-fill` so single search results maintain natural card proportions
- [ ] Always wraps minimum width in `min(Xpx, 100%)`
