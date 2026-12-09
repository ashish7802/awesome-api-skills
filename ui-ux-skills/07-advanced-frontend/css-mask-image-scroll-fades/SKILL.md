---
name: css-mask-image-scroll-fades
title: "Background-Agnostic Scroll Fades with CSS `mask-image`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Visual Effects Engineering"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Masking Module Level 1"]
tags: ["mask-image", "scroll-fade", "alpha-mask", "overflow"]
---

# Background-Agnostic Scroll Fades with CSS `mask-image`

> **Domain**: Advanced Frontend / Visual Effects Engineering · **Difficulty**: Intermediate

## Summary

Fade overflowing horizontal pill bars, tickers, and code strips transparently into ANY background gradient or texture using `mask-image: linear-gradient(...)` instead of brittle solid-color overlay divs.

## Authoritative Standards & Reference

- **Standards**: CSS Masking Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image
- **Tags**: mask-image, scroll-fade, alpha-mask, overflow

## Implementation Pattern

```css
.horizontal-strip {
  overflow-x: auto;
  mask-image: linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent);
}
```

## Common Pitfalls to Avoid

- Overlaying fake solid-color gradient `<div>`s over scroll edges leaves visible seams whenever the parent background changes theme or uses a subtle radial glow
- Using a static two-sided mask even when scrolled all the way to the start clips the first visible character slightly—pad inline edges by `20px`

## Verification Checklist

- [ ] Adds matching inline padding so first and last items clear the fade zone when scrolled to edges
- [ ] Works identically across light, dark, and gradient surfaces
