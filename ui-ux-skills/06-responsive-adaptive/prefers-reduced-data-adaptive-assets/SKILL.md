---
name: prefers-reduced-data-adaptive-assets
title: "Data-Saver & Low-Bandwidth Adaptive Media (`saveData`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Adaptive Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["Network Information API", "Adaptive Loading"]
tags: ["save-data", "adaptive-loading", "bandwidth", "performance"]
---

# Data-Saver & Low-Bandwidth Adaptive Media (`saveData`)

> **Domain**: Responsive & Adaptive / Adaptive Patterns · **Difficulty**: Intermediate

## Summary

Respect metered mobile connections by checking `navigator.connection?.saveData` to disable autoplay background video, skip speculative prefetches, and load lighter thumbnails.

## Authoritative Standards & Reference

- **Standards**: Network Information API, Adaptive Loading
- **Reference**: https://web.dev/articles/adaptive-serving-based-on-network-quality
- **Tags**: save-data, adaptive-loading, bandwidth, performance

## Implementation Pattern

```ts
export function shouldSaveData(): boolean {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return Boolean(conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g');
}
```

## Common Pitfalls to Avoid

- Auto-downloading 12MB looping MP4 hero backgrounds on slow 3G/data-saver mobile connections
- Assuming `navigator.connection` exists in all browsers without optional chaining (undefined in Safari/Firefox)

## Verification Checklist

- [ ] Uses optional chaining cleanly so Safari/Firefox never throw
- [ ] Swaps heavy hero videos for crisp static WebP poster when `saveData` is enabled
