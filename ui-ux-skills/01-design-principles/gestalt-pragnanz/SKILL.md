---
name: gestalt-pragnanz
title: "Law of Prägnanz (Simplicity)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Gestalt Psychology"
difficulty: Foundational
version: "1.0.0"
standards: ["Laws of UX", "Gestalt Principles"]
tags: ["pragnanz", "simplicity", "clarity", "reduction"]
---

# Law of Prägnanz (Simplicity)

> **Domain**: Design Principles / Gestalt Psychology · **Difficulty**: Foundational

## Summary

Reduce complex interface components to the simplest, most symmetrical geometric forms so cognitive interpretation is instantaneous.

## Authoritative Standards & Reference

- **Standards**: Laws of UX, Gestalt Principles
- **Reference**: https://lawsofux.com/law-of-pragnanz/
- **Tags**: pragnanz, simplicity, clarity, reduction

## Implementation Pattern

```css
.metric-tile {
  display: grid;
  grid-template-rows: auto auto;
  gap: 0.25rem;
  padding: 1rem 1.25rem;
  border-radius: 0.75rem;
  border: 1px solid var(--border-subtle);
}
```

## Common Pitfalls to Avoid

- Adding decorative corner brackets, nested gradients, and redundant dividers slows visual parsing
- Irregular polygon or asymmetrical cards compete with data legibility

## Verification Checklist

- [ ] Every visual rule, shadow, and icon serves a concrete informational or interactive role
- [ ] Complex visualizations simplify defaults and reveal secondary layers on demand
