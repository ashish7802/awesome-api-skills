---
name: art-direction-picture-element
title: "Art Direction Cropping with `<picture>` & `<source media>`"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Responsive Media"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Picture Element"]
tags: ["picture", "art-direction", "responsive-images", "cropping"]
---

# Art Direction Cropping with `<picture>` & `<source media>`

> **Domain**: Responsive & Adaptive / Responsive Media · **Difficulty**: Intermediate

## Summary

Swap landscape desktop hero compositions for tightly framed portrait/square mobile crops via `<picture>` so the key visual subject stays sharp and legible on narrow screens.

## Authoritative Standards & Reference

- **Standards**: HTML Picture Element
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture
- **Tags**: picture, art-direction, responsive-images, cropping

## Implementation Pattern

```html
<picture>
  <source media="(min-width: 768px)" srcset="/banner-wide.webp" width="1600" height="600" />
  <img src="/banner-mobile.webp" width="750" height="750" alt="Workspace preview" class="w-full h-auto" />
</picture>
```

## Common Pitfalls to Avoid

- Shrinking a wide 21:9 desktop UI screenshot down to 375px makes every label inside the screenshot microscopically unreadable
- Forgetting `alt` on the fallback `<img>` inside `<picture>` (alt always lives on `<img>`, never `<source>`)

## Verification Checklist

- [ ] Each `<source>` matches its crop’s intrinsic `width`/`height`
- [ ] Fallback `<img>` includes meaningful `alt` text
