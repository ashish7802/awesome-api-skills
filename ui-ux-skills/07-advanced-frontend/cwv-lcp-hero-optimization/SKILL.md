---
name: cwv-lcp-hero-optimization
title: "Largest Contentful Paint (LCP <= 2.5s) Asset Prioritization"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Core Web Vitals"
difficulty: Intermediate
version: "1.0.0"
standards: ["Web Vitals — LCP Specification"]
tags: ["lcp", "core-web-vitals", "fetchpriority", "preload"]
---

# Largest Contentful Paint (LCP <= 2.5s) Asset Prioritization

> **Domain**: Advanced Frontend / Core Web Vitals · **Difficulty**: Intermediate

## Summary

Ensure the hero image or headline paints immediately by removing `loading="lazy"` from above-the-fold images, setting `fetchpriority="high"`, preloading critical hero assets, and avoiding JS-blocked initial renders.

## Authoritative Standards & Reference

- **Standards**: Web Vitals — LCP Specification
- **Reference**: https://web.dev/articles/optimize-lcp
- **Tags**: lcp, core-web-vitals, fetchpriority, preload

## Implementation Pattern

```html
<img
  src="/images/hero-dashboard.webp"
  width="1280"
  height="720"
  alt="API Skill Workspace Preview"
  fetchpriority="high"
  decoding="async"
/>
```

## Common Pitfalls to Avoid

- Putting `loading="lazy"` on the hero banner image delays LCP by waiting for layout intersection after hydration
- Hiding the hero behind an initial `opacity: 0` JavaScript animation stalls the LCP timestamp until animation completion

## Verification Checklist

- [ ] LCP image uses `fetchpriority="high"` and never `loading="lazy"`
- [ ] Hero content renders immediately on first paint with explicit `width` and `height`
