---
name: responsive-horizontal-scroll-affordance
title: "Mobile Horizontal Filter Rail Without Page Overflow"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Mobile Viewports"
difficulty: Foundational
version: "1.0.0"
standards: ["Mobile Responsive QA"]
tags: ["horizontal-scroll", "filter-rail", "overflow-x", "mobile"]
---

# Mobile Horizontal Filter Rail Without Page Overflow

> **Domain**: Responsive & Adaptive / Mobile Viewports · **Difficulty**: Foundational

## Summary

Contain wide category filter strips inside a clean `overflow-x: auto` inner rail with `max-w-full` and edge peek so chips scroll smoothly by thumb while `document.documentElement.scrollWidth` stays strictly `<= innerWidth`.

## Authoritative Standards & Reference

- **Standards**: Mobile Responsive QA
- **Reference**: https://ishadeed.com/article/defensive-css/
- **Tags**: horizontal-scroll, filter-rail, overflow-x, mobile

## Implementation Pattern

```css
.filter-rail {
  display: flex;
  gap: 0.5rem;
  max-width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.filter-rail::-webkit-scrollbar { display: none; }
```

## Common Pitfalls to Avoid

- Placing a flex row of 10 chips inside a grid item without `min-w-0` stretches the whole page wider than 390px
- Cutting off the last visible chip cleanly right on its border hides the fact that the bar is scrollable

## Verification Checklist

- [ ] Inner rail scrolls horizontally while page root maintains zero horizontal overflow (`scrollWidth <= innerWidth`)
- [ ] Buttons inside the rail set `shrink-0 whitespace-nowrap`
