---
name: container-query-length-units
title: "Container Query Units (`cqi`, `cqb`, `cqw`) for Fluid Components"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Container Queries"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Containment Module Level 3"]
tags: ["cqi", "container-units", "fluid-components", "clamp"]
---

# Container Query Units (`cqi`, `cqb`, `cqw`) for Fluid Components

> **Domain**: Responsive & Adaptive / Container Queries · **Difficulty**: Intermediate

## Summary

Scale internal card headings, padding, and badges proportionally to their own container width via `clamp(..., 4cqi, ...)` so one component works inside both narrow sidebars and wide hero slots.

## Authoritative Standards & Reference

- **Standards**: CSS Containment Module Level 3
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries#container_query_length_units
- **Tags**: cqi, container-units, fluid-components, clamp

## Implementation Pattern

```css
.metric-box { container-type: inline-size; }
.metric-number { font-size: clamp(1.25rem, 8cqi, 2.5rem); font-weight: 800; line-height: 1.1; }
```

## Common Pitfalls to Avoid

- Using raw `8cqi` without `clamp()` lets text shrink unreadably tiny in narrow rails or balloon absurdly wide on ultrawide monitors
- Using `cqi` without an ancestor declaring `container-type: inline-size` falls back to the small viewport width unexpectedly

## Verification Checklist

- [ ] Always wraps `cqi` expressions inside `clamp(minRem, preferredCqi, maxRem)`
- [ ] Verifies component legibility inside both 240px sidebars and 800px main panes
