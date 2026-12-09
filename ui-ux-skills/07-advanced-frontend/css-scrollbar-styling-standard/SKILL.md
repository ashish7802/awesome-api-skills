---
name: css-scrollbar-styling-standard
title: "Standards-Based Scrollbar Styling (`scrollbar-width` & `scrollbar-color`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Scrollbars Styling Module Level 1"]
tags: ["scrollbar-color", "scrollbar-width", "scrollbars", "cross-browser"]
---

# Standards-Based Scrollbar Styling (`scrollbar-width` & `scrollbar-color`)

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Foundational

## Summary

Style scrollable code panes, sidebars, and modal bodies consistently across Chrome, Firefox, and Safari using standard `scrollbar-width: thin` and `scrollbar-color` instead of fragile non-standard `::-webkit-scrollbar` pseudo-elements.

## Authoritative Standards & Reference

- **Standards**: CSS Scrollbars Styling Module Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scrollbars_styling
- **Tags**: scrollbar-color, scrollbar-width, scrollbars, cross-browser

## Implementation Pattern

```css
.code-pane {
  scrollbar-width: thin;
  scrollbar-color: #334155 transparent;
}
```

## Common Pitfalls to Avoid

- Setting `scrollbar-width: none` on primary overflow panels hides scrolling affordance from mouse-wheel and Windows trackpad users
- Combining `scrollbar-color` with `::-webkit-scrollbar` on the same element overrides the standard property inconsistently across Chromium versions

## Verification Checklist

- [ ] Preserves sufficient thumb contrast (`>= 3:1`) against the scroll track
- [ ] Never hides scrollbars on desktop panels that require drag-scrolling
