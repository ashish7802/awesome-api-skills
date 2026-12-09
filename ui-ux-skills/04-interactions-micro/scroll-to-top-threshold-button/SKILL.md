---
name: scroll-to-top-threshold-button
title: "Threshold-Revealed Back-to-Top Control"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Search & Navigation"
difficulty: Foundational
version: "1.0.0"
standards: ["IntersectionObserver", "Keyboard UX"]
tags: ["back-to-top", "scroll", "long-pages", "navigation"]
---

# Threshold-Revealed Back-to-Top Control

> **Domain**: Interactions & Micro-UX / Search & Navigation · **Difficulty**: Foundational

## Summary

Appear cleanly only after scrolling > 2 viewport heights on long catalogs or docs, returning users smoothly to top and moving focus safely if triggered via keyboard.

## Authoritative Standards & Reference

- **Standards**: IntersectionObserver, Keyboard UX
- **Reference**: https://www.nngroup.com/articles/back-to-top/
- **Tags**: back-to-top, scroll, long-pages, navigation

## Implementation Pattern

```tsx
{showBackToTop && (
  <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
    aria-label="Back to top" className="fixed bottom-6 right-6 rounded-full bg-slate-900 border border-slate-700 p-3 shadow-xl">
    ↑
  </button>
)}
```

## Common Pitfalls to Avoid

- Showing a floating Back-to-Top button on short 1-screen pages or overlapping floating chat/action bars
- Using scroll listener without throttling instead of observing a sentinel element

## Verification Checklist

- [ ] Appears only on genuinely long scrollable pages (> 2x viewport height)
- [ ] Clears safe-area insets and never overlaps primary action buttons
