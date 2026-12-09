---
name: responsive-navbar-zero-wrap
title: "Single-Line Responsive Navigation Bar (Zero Wrap / Clean Mobile Bar)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Adaptive Patterns"
difficulty: Foundational
version: "1.0.0"
standards: ["Responsive Navigation UX"]
tags: ["navbar", "responsive-nav", "single-line", "mobile-menu"]
---

# Single-Line Responsive Navigation Bar (Zero Wrap / Clean Mobile Bar)

> **Domain**: Responsive & Adaptive / Adaptive Patterns · **Difficulty**: Foundational

## Summary

Keep desktop navigation labels strictly single-line (`whitespace-nowrap shrink-0`) with tuned gap scaling and transition cleanly to a dedicated compact mobile bar or accessible drawer.

## Authoritative Standards & Reference

- **Standards**: Responsive Navigation UX
- **Reference**: https://web.dev/learn/design/navigation
- **Tags**: navbar, responsive-nav, single-line, mobile-menu

## Implementation Pattern

```css
.nav-links { display: flex; align-items: center; gap: 0.25rem; }
.nav-link { white-space: nowrap; flex-shrink: 0; padding: 0.375rem 0.75rem; }
```

## Common Pitfalls to Avoid

- Letting 2-word navbar items like `"Skills Catalog"` wrap onto 2 stacked lines at 1024px breaks header height alignment
- Allowing right-side search + GitHub buttons to collide with center navigation at `768px–1024px` tablet widths

## Verification Checklist

- [ ] Zero nav items wrap to two lines across 768px, 1024px, 1280px, and 1440px
- [ ] Mobile nav bar remains cleanly scrollable or opens an accessible drawer with zero horizontal page overflow
