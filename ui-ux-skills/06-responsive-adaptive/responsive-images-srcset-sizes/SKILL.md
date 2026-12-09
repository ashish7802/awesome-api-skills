---
name: responsive-images-srcset-sizes
title: "Responsive Resolution Switching (`srcset` & `sizes`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Responsive Media"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Living Standard Responsive Images", "Core Web Vitals LCP"]
tags: ["srcset", "sizes", "responsive-images", "lcp"]
---

# Responsive Resolution Switching (`srcset` & `sizes`)

> **Domain**: Responsive & Adaptive / Responsive Media · **Difficulty**: Intermediate

## Summary

Serve right-sized AVIF/WebP image widths via `srcset` width descriptors (`400w`, `800w`, `1600w`) and accurate `sizes` hints so phones never download 4MB desktop hero banners.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard Responsive Images, Core Web Vitals LCP
- **Reference**: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images
- **Tags**: srcset, sizes, responsive-images, lcp

## Implementation Pattern

```html
<img
  src="/hero-800.webp"
  srcset="/hero-400.webp 400w, /hero-800.webp 800w, /hero-1600.webp 1600w"
  sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 640px"
  width="1600" height="900" alt="Architecture overview" decoding="async"
/>
```

## Common Pitfalls to Avoid

- Omitting `sizes` when using `w` descriptors causes browsers to default to `100vw` and over-download huge images for small 300px cards
- Omitting intrinsic `width` and `height` attributes causes CLS layout jumps while images download

## Verification Checklist

- [ ] Every responsive `<img>` declares accurate `sizes`, `width`, and `height`
- [ ] Uses modern formats (`avif`, `webp`) via `<picture>` when photo-heavy
