---
name: gestalt-common-region
title: "Gestalt Law of Common Region"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Gestalt Psychology"
difficulty: Foundational
version: "1.0.0"
standards: ["Gestalt Principles", "Laws of UX"]
tags: ["gestalt", "common-region", "cards", "surfaces"]
---

# Gestalt Law of Common Region

> **Domain**: Design Principles / Gestalt Psychology · **Difficulty**: Foundational

## Summary

Enclose distinct multi-part units inside a subtle shared surface or hairline border when proximity alone cannot disambiguate membership.

## Authoritative Standards & Reference

- **Standards**: Gestalt Principles, Laws of UX
- **Reference**: https://lawsofux.com/law-of-common-region/
- **Tags**: gestalt, common-region, cards, surfaces

## Implementation Pattern

```css
.card-region {
  background: var(--surface-raised);
  border: 1px solid var(--border-subtle);
  border-radius: 0.75rem;
  padding: 1.25rem;
}
.card-region-footer { margin-top: 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border-subtle); }
```

## Common Pitfalls to Avoid

- Nesting more than two bordered containers inside one another creates claustrophobic "card-in-a-card" clutter
- High-contrast borders around every cell compete with the content inside

## Verification Checklist

- [ ] Surface contrast between page canvas and card region is subtle (3-6% lightness shift)
- [ ] Cards are used only when items contain multiple heterogeneous data points or actions
