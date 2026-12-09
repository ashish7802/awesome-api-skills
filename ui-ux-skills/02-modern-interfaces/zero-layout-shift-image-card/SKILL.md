---
name: zero-layout-shift-image-card
title: "Aspect-Ratio Locked Media Card with Caption Scrim"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Visual Surface Patterns"
difficulty: Foundational
version: "1.0.0"
standards: ["Core Web Vitals CLS", "HTML Image Decoding"]
tags: ["media-card", "aspect-ratio", "cls", "images"]
---

# Aspect-Ratio Locked Media Card with Caption Scrim

> **Domain**: Modern Interfaces / Visual Surface Patterns · **Difficulty**: Foundational

## Summary

Lock card imagery to explicit `aspect-ratio` containers with `object-fit: cover` and lazy decoding so grids paint smoothly with zero layout shift.

## Authoritative Standards & Reference

- **Standards**: Core Web Vitals CLS, HTML Image Decoding
- **Reference**: https://web.dev/articles/optimize-cls
- **Tags**: media-card, aspect-ratio, cls, images

## Implementation Pattern

```html
<figure class="relative aspect-[16/9] overflow-hidden rounded-xl bg-slate-900">
  <img src="/preview.webp" alt="Interactive graph explorer view" loading="lazy" decoding="async"
    class="h-full w-full object-cover" />
  <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-sm text-white">
    Interactive Graph Explorer
  </figcaption>
</figure>
```

## Common Pitfalls to Avoid

- Omitting `aspect-ratio` or explicit dimensions causes cards to snap open asynchronously and jump the viewport
- Applying `loading="lazy"` to the primary above-the-fold LCP hero image delays initial paint

## Verification Checklist

- [ ] Above-the-fold hero images use eager loading + `fetchpriority="high"`; below-the-fold images use `loading="lazy"`
- [ ] Overlay captions always sit on a dark gradient scrim ensuring >= 4.5:1 contrast
