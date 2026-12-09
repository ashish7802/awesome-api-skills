---
name: css-container-style-queries
title: "CSS Container Style Queries (`@container style(...)`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Container Queries"
difficulty: Advanced
version: "1.0.0"
standards: ["CSS Containment Module Level 3"]
tags: ["style-queries", "custom-properties", "theming", "container-queries"]
---

# CSS Container Style Queries (`@container style(...)`)

> **Domain**: Responsive & Adaptive / Container Queries · **Difficulty**: Advanced

## Summary

Theme or vary nested component surfaces cleanly based on an ancestor’s custom property value (`@container style(--variant: compact)`) without sprawling modifier class permutations.

## Authoritative Standards & Reference

- **Standards**: CSS Containment Module Level 3
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_size_and_style_queries
- **Tags**: style-queries, custom-properties, theming, container-queries

## Implementation Pattern

```css
.dense-zone { --density: compact; }
@container style(--density: compact) {
  .list-row { padding-block: 0.375rem; font-size: 0.8125rem; }
}
```

## Common Pitfalls to Avoid

- Relying on style queries for essential core layout without progressive enhancement fallback in older browsers
- Trying to style the container element itself instead of its descendants

## Verification Checklist

- [ ] Uses style queries as clean progressive enhancement paired with sensible defaults
- [ ] Keeps custom property values discrete and well-documented
