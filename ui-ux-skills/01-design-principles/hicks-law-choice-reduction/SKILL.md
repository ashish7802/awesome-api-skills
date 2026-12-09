---
name: hicks-law-choice-reduction
title: "Hick's Law & Decision Complexity Control"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Foundational
version: "1.0.0"
standards: ["Laws of UX", "NN/g"]
tags: ["hicks-law", "navigation", "decision-fatigue", "defaults"]
---

# Hick's Law & Decision Complexity Control

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Foundational

## Summary

Minimize top-level choices, group related options, and highlight recommended defaults so reaction time stays fast.

## Authoritative Standards & Reference

- **Standards**: Laws of UX, NN/g
- **Reference**: https://lawsofux.com/hicks-law/
- **Tags**: hicks-law, navigation, decision-fatigue, defaults

## Implementation Pattern

```tsx
const PRIMARY_NAV = ['Overview', 'Catalog', 'Studio', 'Graph', 'Docs'] as const;
// Keep top-level navigation to 5-7 scannable choices; group secondary actions into an overflow menu.
```

## Common Pitfalls to Avoid

- Dumping 18 ungrouped filter checkboxes or top-nav links overwhelms first-time users
- Over-nesting options into 4+ submenu levels hides common tasks while pretending to simplify

## Verification Checklist

- [ ] Top navigation holds 5-7 clear items without wrapping to a second row
- [ ] Pricing plans or configuration wizards highlight one clearly recommended default
