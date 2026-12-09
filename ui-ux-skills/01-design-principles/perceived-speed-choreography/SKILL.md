---
name: perceived-speed-choreography
title: "Perceived Performance & Progressive Rendering"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Cognitive Psychology"
difficulty: Intermediate
version: "1.0.0"
standards: ["web.dev", "Core Web Vitals"]
tags: ["perceived-performance", "skeletons", "progressive-rendering"]
---

# Perceived Performance & Progressive Rendering

> **Domain**: Design Principles / Cognitive Psychology · **Difficulty**: Intermediate

## Summary

Render layout shells, typography, and above-the-fold structure instantly while streaming secondary panels so interfaces feel fast from frame one.

## Authoritative Standards & Reference

- **Standards**: web.dev, Core Web Vitals
- **Reference**: https://web.dev/articles/rail
- **Tags**: perceived-performance, skeletons, progressive-rendering

## Implementation Pattern

```tsx
// Render interactive filter bar and static heading immediately; only defer heavy list rows
<section aria-busy={isLoading}>
  <CatalogHeader />
  {isLoading ? <CatalogSkeletonGrid count={8} /> : <CatalogGrid items={items} />}
</section>
```

## Common Pitfalls to Avoid

- Blocking the entire page behind a full-screen centered spinner hides navigation and destroys perceived speed
- Mismatched skeleton heights cause jarring layout shift (CLS) when real data resolves

## Verification Checklist

- [ ] Static chrome and headings paint immediately without waiting on secondary fetches
- [ ] Skeleton placeholders match exact card height and grid track geometry
