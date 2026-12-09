---
name: css-isolation-stacking-context
title: "Bug-Free Stacking Contexts with `isolation: isolate`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["Compositing and Blending Level 1"]
tags: ["isolation", "stacking-context", "z-index", "blend-mode"]
---

# Bug-Free Stacking Contexts with `isolation: isolate`

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Intermediate

## Summary

Create a clean, predictable stacking context on component roots with `isolation: isolate` so internal `z-index` layers and `mix-blend-mode` effects stay trapped inside the component without needing arbitrary `z-index: 1`.

## Authoritative Standards & Reference

- **Standards**: Compositing and Blending Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/isolation
- **Tags**: isolation, stacking-context, z-index, blend-mode

## Implementation Pattern

```css
.card-root {
  position: relative;
  isolation: isolate;
}
.card-bg-glow {
  position: absolute;
  inset: 0;
  z-index: -1; /* safely behind card text, never behind page body */
}
```

## Common Pitfalls to Avoid

- Setting `z-index: -1` without an isolated parent sends the element behind the root page background where it disappears completely
- Using `opacity: 0.99` or `transform: translateZ(0)` just to create a stacking context creates unnecessary GPU layers and breaks fixed descendants

## Verification Checklist

- [ ] Uses `isolation: isolate` on self-contained components with internal negative or local `z-index` layers
- [ ] Keeps global `z-index` tokens small and documented (e.g., dropdown 20, sticky 30, modal 50)
