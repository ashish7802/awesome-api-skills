---
name: css-anchor-positioning-api
title: "Declarative Floating UI with CSS Anchor Positioning"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern Web Platform"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Anchor Positioning Module Level 1"]
tags: ["anchor-positioning", "popover", "floating-ui", "position-try"]
---

# Declarative Floating UI with CSS Anchor Positioning

> **Domain**: Advanced Frontend / Modern Web Platform · **Difficulty**: Advanced

## Summary

Pin tooltips, popovers, and menus directly to trigger elements in pure CSS using `anchor-name`, `position-anchor`, `position-area`, and `@position-try` flip fallbacks without JS scroll listeners.

## Authoritative Standards & Reference

- **Standards**: CSS Anchor Positioning Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning
- **Tags**: anchor-positioning, popover, floating-ui, position-try

## Implementation Pattern

```css
.menu-trigger { anchor-name: --action-menu; }
.menu-popover {
  position: fixed;
  position-anchor: --action-menu;
  position-area: bottom span-right;
  position-try-fallbacks: flip-block, flip-inline;
  margin-top: 0.375rem;
}
```

## Common Pitfalls to Avoid

- Using the same `anchor-name` on multiple rendered triggers without `anchor-scope` causes every popover to snap to the last DOM element
- Omitting `position-try-fallbacks` lets anchored menus clip off the bottom of the viewport

## Verification Checklist

- [ ] Includes `position-try-fallbacks` so menus flip automatically near viewport edges
- [ ] Provides graceful fallback or feature detection for browsers without Anchor Positioning
