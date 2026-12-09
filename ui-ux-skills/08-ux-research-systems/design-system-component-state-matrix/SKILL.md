---
name: design-system-component-state-matrix
title: "Exhaustive UI State Matrix Specification (9 States)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Systems"
difficulty: Foundational
version: "1.0.0"
standards: ["Design System Specification Practice"]
tags: ["state-matrix", "edge-cases", "handoff", "design-spec"]
---

# Exhaustive UI State Matrix Specification (9 States)

> **Domain**: UX Research & Systems / Design Systems · **Difficulty**: Foundational

## Summary

Specify every component across all 9 production states—Default, Hover, Focus-Visible, Active/Pressed, Disabled, Loading, Empty, Error, and Overflow/Long-Copy—before implementation begins so edge cases are never improvised.

## Authoritative Standards & Reference

- **Standards**: Design System Specification Practice
- **Reference**: https://www.nngroup.com/articles/design-systems-101/
- **Tags**: state-matrix, edge-cases, handoff, design-spec

## Implementation Pattern

```ts
export const COMPONENT_QA_STATES = [
  'default', 'hover', 'focus-visible', 'active',
  'disabled', 'loading', 'empty', 'error', 'long-text-overflow'
] as const;
```

## Common Pitfalls to Avoid

- Designing only the populated happy-path dashboard leaves engineering to improvise blank white screens for empty, loading, and network error states
- Forgetting `focus-visible` and `disabled` contrast during visual design review

## Verification Checklist

- [ ] Every view and component defines explicit empty, loading, and error recovery states
- [ ] Tests 2x longer localized labels and 0-item lists before sign-off
