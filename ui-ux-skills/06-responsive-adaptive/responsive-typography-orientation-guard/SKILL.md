---
name: responsive-typography-orientation-guard
title: "Preventing iOS Safari Text-Size Inflation (`-webkit-text-size-adjust`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Mobile Viewports"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Mobile Text Size Adjustment Module"]
tags: ["text-size-adjust", "ios-safari", "landscape", "typography"]
---

# Preventing iOS Safari Text-Size Inflation (`-webkit-text-size-adjust`)

> **Domain**: Responsive & Adaptive / Mobile Viewports · **Difficulty**: Foundational

## Summary

Set `text-size-adjust: 100%` on `html` so rotating an iPhone into landscape orientation doesn’t randomly inflate body paragraphs relative to headings—while keeping manual pinch zoom intact.

## Authoritative Standards & Reference

- **Standards**: CSS Mobile Text Size Adjustment Module
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/text-size-adjust
- **Tags**: text-size-adjust, ios-safari, landscape, typography

## Implementation Pattern

```css
html {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}
```

## Common Pitfalls to Avoid

- Using `text-size-adjust: none` instead of `100%` historically broke desktop Safari zoom
- Ignoring landscape mobile viewport testing hides inflated font collisions in headers and modals

## Verification Checklist

- [ ] Uses `100%` (never `none`) so accessibility zoom stays fully enabled
- [ ] Verified cleanly in both portrait (`390x844`) and landscape (`844x390`) phone viewports
