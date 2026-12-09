---
name: css-image-set-resolution-switching
title: "High-DPI CSS Background Switching with `image-set()`"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Responsive Media"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Images Module Level 4"]
tags: ["image-set", "retina", "avif", "webp", "responsive-media"]
---

# High-DPI CSS Background Switching with `image-set()`

> **Domain**: Responsive & Adaptive / Responsive Media · **Difficulty**: Intermediate

## Summary

Serve crisp retina backgrounds and modern AVIF/WebP formats inside CSS properties via standard `image-set()` so 1x displays never waste bandwidth downloading 2x assets.

## Authoritative Standards & Reference

- **Standards**: CSS Images Module Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/image/image-set
- **Tags**: image-set, retina, avif, webp, responsive-media

## Implementation Pattern

```css
.hero-backdrop {
  background-image: url('/images/hero-1x.jpg');
  background-image: image-set(
    url('/images/hero-1x.avif') type('image/avif') 1x,
    url('/images/hero-2x.avif') type('image/avif') 2x,
    url('/images/hero-1x.webp') type('image/webp') 1x,
    url('/images/hero-2x.webp') type('image/webp') 2x
  );
}
```

## Common Pitfalls to Avoid

- Putting content-critical images (like product photos) in CSS `background-image` strips alt text, native `loading="lazy"`, and `fetchpriority="high"`
- Forgetting a plain `url()` fallback before `image-set()` breaks legacy environments

## Verification Checklist

- [ ] Reserves `image-set()` for decorative textures/backdrops; uses `<img srcset>` for meaningful visuals
- [ ] Includes both resolution descriptors (`1x`/`2x`) and format MIME types
