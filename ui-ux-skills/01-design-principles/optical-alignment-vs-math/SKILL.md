---
name: optical-alignment-vs-math
title: "Optical Alignment vs Mathematical Centering"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Visual Craft"
difficulty: Intermediate
version: "1.0.0"
standards: ["Visual Design Craft"]
tags: ["optical-alignment", "icons", "centering", "craft"]
---

# Optical Alignment vs Mathematical Centering

> **Domain**: Design Principles / Visual Craft · **Difficulty**: Intermediate

## Summary

Nudge asymmetrical shapes (play triangles, circular badges, overhanging typography) by 1–2px so they appear centered to the human eye.

## Authoritative Standards & Reference

- **Standards**: Visual Design Craft
- **Reference**: https://www.smashingmagazine.com/2020/02/optical-effects-user-interfaces/
- **Tags**: optical-alignment, icons, centering, craft

## Implementation Pattern

```css
.play-button svg {
  /* Triangle centroid sits right of geometric center; nudge right 1.5px */
  transform: translateX(1.5px);
}
.nested-card {
  --outer-radius: 16px;
  --pad: 8px;
  border-radius: var(--outer-radius);
  padding: var(--pad);
}
.nested-card > .inner { border-radius: calc(var(--outer-radius) - var(--pad)); }
```

## Common Pitfalls to Avoid

- Putting identical border-radius on a padded inner panel and its outer wrapper creates pinched uneven corners
- Mathematically centering a play icon inside a circle makes it look shifted left

## Verification Checklist

- [ ] Concentric rounded containers satisfy `innerRadius = outerRadius - padding`
- [ ] Asymmetrical directional icons are optically balanced inside circular buttons
