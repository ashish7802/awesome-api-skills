---
name: css-container-queries-components
title: "Component-Driven CSS Container Queries (`@container`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Container Queries"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Containment Module Level 3"]
tags: ["container-queries", "at-container", "modular-css", "components"]
---

# Component-Driven CSS Container Queries (`@container`)

> **Domain**: Responsive & Adaptive / Container Queries · **Difficulty**: Intermediate

## Summary

Make reusable cards, KPI tiles, and sidebars adapt to their parent container’s actual inline width rather than global viewport width using `container-type: inline-size`.

## Authoritative Standards & Reference

- **Standards**: CSS Containment Module Level 3
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries
- **Tags**: container-queries, at-container, modular-css, components

## Implementation Pattern

```css
.card-host { container-type: inline-size; container-name: skill-card; }
.card-inner { display: grid; gap: 0.75rem; }
@container skill-card (min-width: 420px) {
  .card-inner { grid-template-columns: 1fr auto; align-items: center; }
}
```

## Common Pitfalls to Avoid

- Setting `container-type: size` (instead of `inline-size`) collapses container height to 0 unless an explicit block height is given
- Querying the same element that declares `container-type` fails—a container query always styles descendants of the container

## Verification Checklist

- [ ] Always prefers `container-type: inline-size` for fluid-height UI cards
- [ ] Names containers (`container-name`) so nested container queries never collide
