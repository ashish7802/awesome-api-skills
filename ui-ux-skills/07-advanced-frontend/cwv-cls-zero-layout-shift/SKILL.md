---
name: cwv-cls-zero-layout-shift
title: "Cumulative Layout Shift (CLS < 0.1) Zero-Jolt Engineering"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Core Web Vitals"
difficulty: Foundational
version: "1.0.0"
standards: ["Web Vitals — CLS Specification"]
tags: ["cls", "layout-shift", "aspect-ratio", "skeleton-sizing"]
---

# Cumulative Layout Shift (CLS < 0.1) Zero-Jolt Engineering

> **Domain**: Advanced Frontend / Core Web Vitals · **Difficulty**: Foundational

## Summary

Eliminate unexpected content jumps by reserving exact space for async banners, images, skeletons, ads, and dynamically loaded fonts via explicit `aspect-ratio`, `min-height`, and metric-matched font fallbacks.

## Authoritative Standards & Reference

- **Standards**: Web Vitals — CLS Specification
- **Reference**: https://web.dev/articles/optimize-cls
- **Tags**: cls, layout-shift, aspect-ratio, skeleton-sizing

## Implementation Pattern

```css
.media-slot {
  aspect-ratio: 16 / 9;
  width: 100%;
  background: #0f172a;
}
.async-status-banner {
  min-height: 2.5rem;
}
```

## Common Pitfalls to Avoid

- Injecting cookie notices or promo bars above existing page content after initial hydration shifts the entire page down while users are clicking
- Rendering skeletons that are half the height of the final loaded cards triggers a large layout shift on data arrival

## Verification Checklist

- [ ] All `<img>`, `<video>`, and chart containers reserve explicit dimensions or `aspect-ratio`
- [ ] Zero late-injected banners above existing interactive controls
