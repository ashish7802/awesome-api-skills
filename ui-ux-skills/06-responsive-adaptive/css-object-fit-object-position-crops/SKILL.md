---
name: css-object-fit-object-position-crops
title: "Focal-Point Safe Media Cropping (`object-fit` & `object-position`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Responsive Media"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Images Module Level 3"]
tags: ["object-fit", "object-position", "focal-point", "responsive-images"]
---

# Focal-Point Safe Media Cropping (`object-fit` & `object-position`)

> **Domain**: Responsive & Adaptive / Responsive Media · **Difficulty**: Foundational

## Summary

Preserve natural image proportions across responsive aspect-ratio slots using `object-fit: cover` paired with explicit `object-position` focal coordinates so faces and subjects are never cropped off.

## Authoritative Standards & Reference

- **Standards**: CSS Images Module Level 3
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit
- **Tags**: object-fit, object-position, focal-point, responsive-images

## Implementation Pattern

```css
.portrait-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: 50% 20%; /* keeps heads/eyes framed on responsive crops */
}
```

## Common Pitfalls to Avoid

- Setting explicit width and height on an `<img>` without `object-fit: cover` stretches and distorts photos
- Defaulting to `object-position: center` frequently slices off the tops of heads in human portraits

## Verification Checklist

- [ ] Zero stretched or squashed raster images across mobile and desktop viewports
- [ ] Portrait and editorial thumbnails define deliberate `object-position` focal points
