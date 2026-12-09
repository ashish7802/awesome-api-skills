---
name: sticky-scroll-storytelling
title: "Sticky-Media Scroll Storytelling Layout"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Marketing & Conversion UI"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Position Sticky", "IntersectionObserver"]
tags: ["sticky-scroll", "storytelling", "editorial", "landing-page"]
---

# Sticky-Media Scroll Storytelling Layout

> **Domain**: Modern Interfaces / Marketing & Conversion UI · **Difficulty**: Intermediate

## Summary

Pin an illustrative diagram or interactive preview in one column via `position: sticky` while narrative chapters scroll smoothly beside it.

## Authoritative Standards & Reference

- **Standards**: CSS Position Sticky, IntersectionObserver
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/position
- **Tags**: sticky-scroll, storytelling, editorial, landing-page

## Implementation Pattern

```css
.story-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
.story-visual { position: sticky; top: 5.5rem; }
@media (max-width: 900px) { .story-grid { grid-template-columns: 1fr; } .story-visual { position: static; } }
```

## Common Pitfalls to Avoid

- Forgetting `align-items: start` on the grid stretches the sticky column to full row height, silently disabling stickiness
- Keeping sticky overlays on mobile screens steals half the tiny viewport

## Verification Checklist

- [ ] Grid container sets `align-items: start` and avoids `overflow: hidden` on ancestors
- [ ] Collapses cleanly to linear stacked cards below 900px
