---
name: css-interpolate-size-auto-height
title: "Animating to `height: auto` (`interpolate-size` & Grid `0fr→1fr`)"
domain: 03-animations-motion
domainLabel: "Animations & Motion"
subdomain: "Layout Motion"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Values Level 5", "CSS Grid"]
tags: ["height-auto", "interpolate-size", "accordion", "grid-0fr"]
---

# Animating to `height: auto` (`interpolate-size` & Grid `0fr→1fr`)

> **Domain**: Animations & Motion / Layout Motion · **Difficulty**: Intermediate

## Summary

Smoothly expand accordions and disclosures to intrinsic `auto` height using CSS Grid `grid-template-rows: 0fr → 1fr` or modern `interpolate-size: allow-keywords`.

## Authoritative Standards & Reference

- **Standards**: CSS Values Level 5, CSS Grid
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/interpolate-size
- **Tags**: height-auto, interpolate-size, accordion, grid-0fr

## Implementation Pattern

```css
.disclosure-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 220ms cubic-bezier(0.2, 0, 0, 1);
}
.disclosure-panel[data-open="true"] { grid-template-rows: 1fr; }
.disclosure-inner { overflow: hidden; min-height: 0; }
```

## Common Pitfalls to Avoid

- Using the legacy `max-height: 0 → 9999px` hack ruins easing timing and clips panels taller than the arbitrary cap
- Forgetting `min-height: 0` and `overflow: hidden` on the inner grid child prevents collapsing to 0px

## Verification Checklist

- [ ] Inner panel sets `overflow: hidden; min-height: 0;` and avoids vertical padding directly on the collapsing wrapper
- [ ] Hidden focusable links inside collapsed panels receive `inert` or `visibility: hidden`
