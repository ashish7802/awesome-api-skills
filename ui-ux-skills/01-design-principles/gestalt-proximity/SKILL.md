---
name: gestalt-proximity
title: "Gestalt Law of Proximity"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Gestalt Psychology"
difficulty: Foundational
version: "1.0.0"
standards: ["Gestalt Principles", "NN/g"]
tags: ["gestalt", "proximity", "spacing", "grouping"]
---

# Gestalt Law of Proximity

> **Domain**: Design Principles / Gestalt Psychology · **Difficulty**: Foundational

## Summary

Group related controls and labels closer together than unrelated sections so users infer structure without extra divider lines.

## Authoritative Standards & Reference

- **Standards**: Gestalt Principles, NN/g
- **Reference**: https://www.nngroup.com/articles/gestalt-proximity/
- **Tags**: gestalt, proximity, spacing, grouping

## Implementation Pattern

```css
.form-group { display: grid; gap: 0.375rem; } /* Tight label-to-input bond (6px) */
.form-stack { display: grid; gap: 1.25rem; }  /* Clear separation between fields (20px) */
.form-section + .form-section { margin-top: 2.5rem; } /* Distinct section boundary (40px) */
```

## Common Pitfalls to Avoid

- Equal margins above and below a heading detach it from the content it introduces
- Wrapping every minor field group in boxes adds visual noise instead of relying on spacing ratios

## Verification Checklist

- [ ] Outer spacing between groups is at least 2x the inner spacing between related elements
- [ ] Form labels sit measurably closer to their own input than to the preceding input
