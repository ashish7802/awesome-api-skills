---
name: aspect-ratio-cls-prevention
title: "Zero-CLS Embedded Video, Map & Card Containers (`aspect-ratio`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Responsive Media"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Box Sizing Level 4", "Core Web Vitals CLS"]
tags: ["aspect-ratio", "cls", "iframes", "video-embed"]
---

# Zero-CLS Embedded Video, Map & Card Containers (`aspect-ratio`)

> **Domain**: Responsive & Adaptive / Responsive Media · **Difficulty**: Foundational

## Summary

Reserve exact bounding boxes for iframes, thumbnails, and video embeds via CSS `aspect-ratio: 16 / 9` before media payloads resolve.

## Authoritative Standards & Reference

- **Standards**: CSS Box Sizing Level 4, Core Web Vitals CLS
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio
- **Tags**: aspect-ratio, cls, iframes, video-embed

## Implementation Pattern

```css
.video-frame {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 0.75rem;
  overflow: hidden;
  background: #0f172a;
}
.video-frame > iframe { width: 100%; height: 100%; border: 0; }
```

## Common Pitfalls to Avoid

- Combining `aspect-ratio` with BOTH fixed `width` AND fixed `height` disables `aspect-ratio` automatically
- Allowing dynamic text overlays inside an `aspect-ratio` box to overflow on narrow mobile screens without `min-height` or responsive padding

## Verification Checklist

- [ ] Zero layout shift occurs while embedded media or images load
- [ ] Uses modern CSS `aspect-ratio` instead of legacy `padding-bottom: 56.25%` hacks
