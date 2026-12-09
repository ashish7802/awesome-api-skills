---
name: css-scroll-margin-sticky-anchors
title: "Sticky-Header-Aware Hash & Focus Scrolling (`scroll-margin-top`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Scroll Snap Module Level 1"]
tags: ["scroll-margin-top", "scroll-padding-top", "sticky-header", "focus"]
---

# Sticky-Header-Aware Hash & Focus Scrolling (`scroll-margin-top`)

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Foundational

## Summary

Ensure in-page `#anchor` jumps and keyboard `Tab` focus scrolls never tuck headings or inputs behind a fixed sticky navbar by setting `scroll-padding-top` on `html` and `scroll-margin-top` on targets.

## Authoritative Standards & Reference

- **Standards**: CSS Scroll Snap Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-padding-top
- **Tags**: scroll-margin-top, scroll-padding-top, sticky-header, focus

## Implementation Pattern

```css
html {
  scroll-padding-top: 5rem;
}
:target, section[id], h2[id], h3[id] {
  scroll-margin-top: 5rem;
}
```

## Common Pitfalls to Avoid

- Clicking a Table of Contents anchor lands with the section heading hidden behind the 64px sticky navbar
- Failing WCAG 2.2 SC 2.4.11 (Focus Not Obscured) when tabbing upward into inputs tucked under a sticky header

## Verification Checklist

- [ ] `scroll-padding-top` exceeds the sticky navbar height by at least `16px`
- [ ] Verified both hash-link jumps and Shift+Tab reverse keyboard focus reveal elements cleanly
