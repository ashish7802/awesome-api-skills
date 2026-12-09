---
name: design-system-governance-rfc
title: "Design System Contribution Model & Component RFC Process"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Systems Governance"
difficulty: Intermediate
version: "1.0.0"
standards: ["Design Systems Governance Practice"]
tags: ["governance", "rfc", "contribution", "design-systems"]
---

# Design System Contribution Model & Component RFC Process

> **Domain**: UX Research & Systems / Design Systems Governance · **Difficulty**: Intermediate

## Summary

Prevent design-system bloat and fragmentation with a lightweight 1-page Component RFC evaluating cross-product reuse (>= 3 teams), accessibility contract, token alignment, and maintenance ownership before adding new primitives.

## Authoritative Standards & Reference

- **Standards**: Design Systems Governance Practice
- **Reference**: https://www.nngroup.com/articles/design-systems-governance/
- **Tags**: governance, rfc, contribution, design-systems

## Implementation Pattern

```markdown
## Component RFC Checklist
- **Problem & Reuse**: Used across >= 3 distinct views or products?
- **Existing Primitives**: Why can this not be composed from existing Box/Button/Dialog?
- **A11y Contract**: WAI-ARIA pattern, keyboard map, and screen-reader behavior.
- **API & States**: Props table + all 9 UI states.
```

## Common Pitfalls to Avoid

- Accepting every one-off marketing widget into the core design system bloats bundle size and maintenance debt
- Rejecting every team contribution with heavy bureaucracy pushes teams to build shadow component libraries

## Verification Checklist

- [ ] Distinguishes Core Shared Primitives from Domain-Specific Composite Patterns
- [ ] Requires accessibility acceptance criteria on every RFC
