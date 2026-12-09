---
name: skeleton-loading-screens
title: "Content-Shaped Skeleton Loading Placeholders"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Loading & Empty States"
difficulty: Foundational
version: "1.0.0"
standards: ["Core Web Vitals CLS", "WAI-ARIA"]
tags: ["skeleton", "loading", "cls", "perceived-speed"]
---

# Content-Shaped Skeleton Loading Placeholders

> **Domain**: Modern Interfaces / Loading & Empty States · **Difficulty**: Foundational

## Summary

Render layout-matched skeleton wireframes that mirror the exact dimensions of incoming cards or rows to eliminate CLS and reduce wait anxiety.

## Authoritative Standards & Reference

- **Standards**: Core Web Vitals CLS, WAI-ARIA
- **Reference**: https://web.dev/articles/cls
- **Tags**: skeleton, loading, cls, perceived-speed

## Implementation Pattern

```html
<div role="status" aria-busy="true" aria-label="Loading skills" class="space-y-3">
  <div class="h-5 w-2/3 rounded bg-slate-800 animate-pulse"></div>
  <div class="h-4 w-full rounded bg-slate-800/80 animate-pulse"></div>
  <div class="h-4 w-4/5 rounded bg-slate-800/80 animate-pulse"></div>
</div>
```

## Common Pitfalls to Avoid

- Animating background gradients with expensive `background-position` repaints on 30 cards at once instead of subtle opacity pulse
- Using arbitrary skeleton heights that cause massive layout jumps when real content arrives

## Verification Checklist

- [ ] Skeleton blocks mirror real component height and aspect ratios closely
- [ ] Animation respects `prefers-reduced-motion: reduce`
