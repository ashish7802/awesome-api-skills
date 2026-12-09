---
name: interaction-media-queries-hover-pointer
title: "Adapting UI to Input Precision (`hover` & `pointer` Media Queries)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Touch Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Media Queries Level 4"]
tags: ["hover-media", "pointer-coarse", "touch", "hybrid-devices"]
---

# Adapting UI to Input Precision (`hover` & `pointer` Media Queries)

> **Domain**: Responsive & Adaptive / Touch Ergonomics · **Difficulty**: Foundational

## Summary

Detect true hover capability (`@media (hover: hover)`) and coarse touch pointers (`@media (pointer: coarse)`) instead of fragile user-agent sniffing or screen-width guesses.

## Authoritative Standards & Reference

- **Standards**: CSS Media Queries Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer
- **Tags**: hover-media, pointer-coarse, touch, hybrid-devices

## Implementation Pattern

```css
@media (pointer: coarse) {
  .control-btn { min-height: 44px; min-width: 44px; padding-inline: 1rem; }
  .hover-reveal-actions { opacity: 1; }
}
@media (hover: hover) and (pointer: fine) {
  .card:hover { border-color: var(--accent); }
}
```

## Common Pitfalls to Avoid

- Assuming `< 768px` means touch and `>= 1024px` means mouse fails completely on 13-inch iPads and touch-screen Windows laptops
- Hiding action buttons until `:hover` without a `@media (hover: none)` override makes them invisible on phones and tablets

## Verification Checklist

- [ ] Touch target padding expands automatically under `@media (pointer: coarse)`
- [ ] Hover-only affordances always appear visibly under `@media (hover: none)`
