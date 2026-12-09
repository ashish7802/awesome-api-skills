---
name: glassmorphism-accessible-scrim
title: "Accessible Translucent Surfaces (Glassmorphism with Contrast Scrim)"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Visual Surface Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Filter Effects Level 2", "WCAG 2.2"]
tags: ["glassmorphism", "backdrop-filter", "sticky-header", "contrast"]
---

# Accessible Translucent Surfaces (Glassmorphism with Contrast Scrim)

> **Domain**: Modern Interfaces / Visual Surface Patterns · **Difficulty**: Intermediate

## Summary

Apply `backdrop-filter: blur()` over high-opacity tinted surfaces with subtle inner highlight borders while maintaining >= 4.5:1 text contrast regardless of scrolling content beneath.

## Authoritative Standards & Reference

- **Standards**: CSS Filter Effects Level 2, WCAG 2.2
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter
- **Tags**: glassmorphism, backdrop-filter, sticky-header, contrast

## Implementation Pattern

```css
.frosted-header {
  background: rgb(9 13 22 / 86%);
  backdrop-filter: blur(12px) saturate(140%);
  border-bottom: 1px solid rgb(255 255 255 / 10%);
}
@supports not (backdrop-filter: blur(12px)) {
  .frosted-header { background: #090d16; }
}
```

## Common Pitfalls to Avoid

- Setting glass surface opacity below 65% lets busy scrolling text bleed through and destroys nav link contrast
- Applying `backdrop-filter` to 20 scrolling cards on mobile tanks GPU frame rates

## Verification Checklist

- [ ] Translucent sticky headers maintain >= 82% background opacity and crisp fallback via `@supports`
- [ ] Text legibility passes 4.5:1 even when bright content scrolls directly underneath
