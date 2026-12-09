---
name: gestalt-closure
title: "Gestalt Law of Closure"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Gestalt Psychology"
difficulty: Intermediate
version: "1.0.0"
standards: ["Gestalt Principles", "SVG"]
tags: ["gestalt", "closure", "icons", "minimalism"]
---

# Gestalt Law of Closure

> **Domain**: Design Principles / Gestalt Psychology · **Difficulty**: Intermediate

## Summary

Leverage the brain’s tendency to complete partial shapes for minimal iconography, circular progress rings, and clean open tables.

## Authoritative Standards & Reference

- **Standards**: Gestalt Principles, SVG
- **Reference**: https://www.interaction-design.org/literature/topics/gestalt-principles
- **Tags**: gestalt, closure, icons, minimalism

## Implementation Pattern

```html
<svg viewBox="0 0 36 36" width="36" height="36" role="img" aria-label="75% complete">
  <circle cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-width="3" />
  <circle cx="18" cy="18" r="15.5" fill="none" stroke="#38bdf8" stroke-width="3"
    stroke-dasharray="73 98" stroke-linecap="round" transform="rotate(-90 18 18)" />
</svg>
```

## Common Pitfalls to Avoid

- Over-abstracting icons past recognizable silhouette thresholds forces users to guess meaning
- Omitting subtle track backgrounds behind progress arcs makes percentage completion hard to gauge

## Verification Checklist

- [ ] Minimal icons remain recognizable at 16px and 20px sizes
- [ ] Partial progress indicators include an accessible numeric label or aria-valuenow
