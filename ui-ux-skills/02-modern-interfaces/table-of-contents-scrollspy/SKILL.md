---
name: table-of-contents-scrollspy
title: "Sticky On-Page Table of Contents with Active Scroll-Spy"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Document & Export UI"
difficulty: Intermediate
version: "1.0.0"
standards: ["IntersectionObserver API", "WAI-ARIA"]
tags: ["table-of-contents", "scrollspy", "docs", "navigation"]
---

# Sticky On-Page Table of Contents with Active Scroll-Spy

> **Domain**: Modern Interfaces / Document & Export UI · **Difficulty**: Intermediate

## Summary

Track the currently visible heading in long documentation via `IntersectionObserver` and highlight the corresponding TOC anchor with `aria-current="location"`.

## Authoritative Standards & Reference

- **Standards**: IntersectionObserver API, WAI-ARIA
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
- **Tags**: table-of-contents, scrollspy, docs, navigation

## Implementation Pattern

```ts
const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries.find((e) => e.isIntersecting);
    if (visible?.target.id) setActiveId(visible.target.id);
  },
  { rootMargin: '-15% 0px -70% 0px' }
);
```

## Common Pitfalls to Avoid

- Forgetting `scroll-margin-top` on anchored headings causes clicked TOC links to land hidden underneath the sticky navbar
- Running `getBoundingClientRect()` on every scroll event instead of `IntersectionObserver` wastes main-thread budget

## Verification Checklist

- [ ] All anchored headings declare `scroll-margin-top: 5rem` matching the sticky header height
- [ ] Active TOC link sets `aria-current="location"`
