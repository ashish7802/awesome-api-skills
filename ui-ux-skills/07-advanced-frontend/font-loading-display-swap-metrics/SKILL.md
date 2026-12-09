---
name: font-loading-display-swap-metrics
title: "Flash-Free Web Font Loading with `font-display` & `size-adjust`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Typography Engineering"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Fonts Module Level 4/5"]
tags: ["web-fonts", "font-display", "size-adjust", "woff2", "cls"]
---

# Flash-Free Web Font Loading with `font-display` & `size-adjust`

> **Domain**: Advanced Frontend / Typography Engineering · **Difficulty**: Intermediate

## Summary

Prevent invisible text (FOIT) and font-swap layout jumps (FOUT CLS) by pairing `font-display: swap` (or `optional`), preloading subset WOFF2 files, and tuning a metric-matched `@font-face` fallback via `size-adjust` and `ascent-override`.

## Authoritative Standards & Reference

- **Standards**: CSS Fonts Module Level 4/5
- **Reference**: https://developer.chrome.com/blog/font-fallbacks
- **Tags**: web-fonts, font-display, size-adjust, woff2, cls

## Implementation Pattern

```css
@font-face {
  font-family: 'Inter Fallback';
  src: local('Arial');
  size-adjust: 107%;
  ascent-override: 90%;
  descent-override: 22%;
  line-gap-override: 0%;
}
body { font-family: 'Inter', 'Inter Fallback', system-ui, sans-serif; }
```

## Common Pitfalls to Avoid

- Preloading 6 weights and italic styles blocks critical CSS/JS bandwidth—only preload the 1–2 weights visible above the fold
- Omitting `crossorigin` on `<link rel="preload" as="font">` causes browsers to download the exact same font file twice

## Verification Checklist

- [ ] Uses WOFF2 subsets with `font-display: swap` and `crossorigin` on font preloads
- [ ] Fallback font metrics closely match the web font x-height and line-box height
