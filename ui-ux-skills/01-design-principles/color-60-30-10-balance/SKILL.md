---
name: color-60-30-10-balance
title: "60-30-10 Color Proportion Rule"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Color Theory"
difficulty: Foundational
version: "1.0.0"
standards: ["Visual Design Systems"]
tags: ["color-balance", "60-30-10", "neutrals", "accents"]
---

# 60-30-10 Color Proportion Rule

> **Domain**: Design Principles / Color Theory · **Difficulty**: Foundational

## Summary

Allocate ~60% to calm neutral canvas, ~30% to elevated surfaces/secondary ink, and ~10% to focused brand/semantic accents.

## Authoritative Standards & Reference

- **Standards**: Visual Design Systems
- **Reference**: https://m3.material.io/styles/color/roles
- **Tags**: color-balance, 60-30-10, neutrals, accents

## Implementation Pattern

```css
:root {
  --bg-canvas: #090d16;     /* 60% dominant background */
  --bg-surface: #0f172a;    /* 30% elevated containers & sidebars */
  --accent-primary: #38bdf8;/* 10% focused primary actions & active indicators */
}
```

## Common Pitfalls to Avoid

- Applying saturated brand colors to large backgrounds causes visual fatigue and destroys CTA emphasis
- Using 4+ competing saturated accent hues across cards turns dashboards into unreadable confetti

## Verification Checklist

- [ ] Over 85% of viewport area uses neutral surfaces and balanced ink tones
- [ ] Primary accent color is reserved for active states, links, and primary actions
