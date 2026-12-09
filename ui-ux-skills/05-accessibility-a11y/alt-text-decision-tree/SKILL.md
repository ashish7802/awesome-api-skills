---
name: alt-text-decision-tree
title: "Image `alt` Text Decision Tree (Informative, Functional, Decorative)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Media & Graphics"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.1.1 Non-text Content"]
tags: ["alt-text", "images", "wcag-1-1-1", "decorative"]
---

# Image `alt` Text Decision Tree (Informative, Functional, Decorative)

> **Domain**: Accessibility (a11y) / Media & Graphics · **Difficulty**: Foundational

## Summary

Write concise content-describing `alt` for informative images, destination-describing `alt` for linked images, and empty `alt=""` for purely decorative imagery.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.1.1 Non-text Content
- **Reference**: https://www.w3.org/WAI/tutorials/images/decision-tree/
- **Tags**: alt-text, images, wcag-1-1-1, decorative

## Implementation Pattern

```html
<!-- Decorative background texture: empty alt so screen readers skip cleanly -->
<img src="/grid-glow.svg" alt="" aria-hidden="true" />
<!-- Functional logo link: describe destination, not "blue cubes graphic" -->
<a href="/"><img src="/logo.svg" alt="Awesome API Skills home" /></a>
```

## Common Pitfalls to Avoid

- Omitting the `alt` attribute completely causes screen readers to read raw ugly filenames like `"hero_banner_v3_final.png"`
- Starting alt text with redundant phrases like `"Image of..."` or `"Picture of..."`

## Verification Checklist

- [ ] Every `<img>` has an explicit `alt` attribute (never missing)
- [ ] Purely decorative images use `alt=""` while informative graphics describe the essential meaning
