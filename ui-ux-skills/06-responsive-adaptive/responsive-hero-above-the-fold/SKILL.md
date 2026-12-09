---
name: responsive-hero-above-the-fold
title: "Above-the-Fold Hero Discipline Across Mobile & Desktop"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Responsive Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["First Impression UX", "Core Web Vitals LCP"]
tags: ["above-the-fold", "hero", "lcp", "responsive"]
---

# Above-the-Fold Hero Discipline Across Mobile & Desktop

> **Domain**: Responsive & Adaptive / Responsive Architecture · **Difficulty**: Foundational

## Summary

Keep headline, value proposition, and primary CTA immediately visible above the fold on both `1440×900` desktop and `390×844` mobile without bloated vertical spacers.

## Authoritative Standards & Reference

- **Standards**: First Impression UX, Core Web Vitals LCP
- **Reference**: https://web.dev/articles/lcp
- **Tags**: above-the-fold, hero, lcp, responsive

## Implementation Pattern

```css
.hero-section {
  padding-block: clamp(2rem, 5vw, 4rem) clamp(1.5rem, 3vw, 2.5rem);
}
.hero-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem; }
```

## Common Pitfalls to Avoid

- Adding `pt-32` top padding plus a giant decorative illustration pushes the primary CTA completely below the fold on laptops and phones
- Forcing 3 full-width side-by-side buttons on 390px screens causes awkward squeezed multi-line button labels

## Verification Checklist

- [ ] Headline, concise lead copy, and primary CTA sit cleanly inside the initial viewport on 1440×900 and 390×844
- [ ] CTA row wraps gracefully on narrow phones with balanced touch height
