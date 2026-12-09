---
name: adaptive-scrollable-tabs
title: "Adaptive Tab Bar with Horizontal Scroll & Overflow Indicators"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Navigation Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA Tabs APG"]
tags: ["tabs", "horizontal-scroll", "overflow", "mobile-ui"]
---

# Adaptive Tab Bar with Horizontal Scroll & Overflow Indicators

> **Domain**: Modern Interfaces / Navigation Patterns · **Difficulty**: Intermediate

## Summary

Keep tab strips cleanly single-line across desktop and mobile using horizontal scroll with subtle edge fade gradients and automatic `scrollIntoView` for active tabs.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Tabs APG
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
- **Tags**: tabs, horizontal-scroll, overflow, mobile-ui

## Implementation Pattern

```css
.tabs-rail {
  display: flex;
  gap: 0.25rem;
  overflow-x: auto;
  scrollbar-width: none;
  mask-image: linear-gradient(to right, black 90%, transparent 100%);
}
.tabs-rail [role="tab"] { white-space: nowrap; flex-shrink: 0; }
```

## Common Pitfalls to Avoid

- Wrapping 6 tabs onto two uneven rows breaks the bottom active indicator border visually
- Hiding overflow tabs off-screen with zero fade or peek cue leaves mobile users unaware more tabs exist

## Verification Checklist

- [ ] Tab labels stay strictly single-line (`whitespace-nowrap shrink-0`)
- [ ] Implements ArrowLeft/ArrowRight keyboard tab switching and `aria-selected`
