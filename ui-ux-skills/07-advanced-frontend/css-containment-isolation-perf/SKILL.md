---
name: css-containment-isolation-perf
title: "Scoped Layout & Paint Recalculation with CSS `contain`"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Rendering Performance"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Containment Module Level 2"]
tags: ["css-contain", "reflow", "layout-thrashing", "performance"]
---

# Scoped Layout & Paint Recalculation with CSS `contain`

> **Domain**: Advanced Frontend / Rendering Performance · **Difficulty**: Advanced

## Summary

Isolate frequently mutating widgets (live tickers, streaming logs, charts) using `contain: layout paint` so DOM updates inside the widget never trigger full-document reflows.

## Authoritative Standards & Reference

- **Standards**: CSS Containment Module Level 2
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/contain
- **Tags**: css-contain, reflow, layout-thrashing, performance

## Implementation Pattern

```css
.live-log-stream {
  contain: layout paint style;
  overflow-y: auto;
  max-height: 24rem;
}
```

## Common Pitfalls to Avoid

- Adding `contain: paint` clips positioned dropdown menus or tooltips that intentionally overflow the widget bounds
- Using `contain: size` on fluid text boxes collapses them to zero height

## Verification Checklist

- [ ] Applies `contain: layout style` (or `paint` when clipping is desired) to high-frequency live panes
- [ ] Verified that popovers/tooltips inside contained regions use Top Layer or portals
