---
name: progressive-disclosure-complexity-budgeting
title: "Progressive Disclosure & Complexity Budgeting (80/20 Rule)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Interaction Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["NN/g Progressive Disclosure"]
tags: ["progressive-disclosure", "cognitive-load", "simplicity", "information-hierarchy"]
---

# Progressive Disclosure & Complexity Budgeting (80/20 Rule)

> **Domain**: UX Research & Systems / Interaction Architecture · **Difficulty**: Foundational

## Summary

Keep primary screens focused on the 20% of controls used 80% of the time, moving secondary filters, advanced config flags, and raw JSON inspectors cleanly into expandable disclosures, secondary tabs, or detail modals.

## Authoritative Standards & Reference

- **Standards**: NN/g Progressive Disclosure
- **Reference**: https://www.nngroup.com/articles/progressive-disclosure/
- **Tags**: progressive-disclosure, cognitive-load, simplicity, information-hierarchy

## Implementation Pattern

```markdown
### Two-Level Disclosure Limit
- **Level 1 (Card Surface)**: Title, 1-line summary, domain/difficulty metadata, Copy + Inspect actions.
- **Level 2 (Detail Modal)**: Full SKILL.md code snippet, Pitfalls, Verification Checklist, Reference link.
- Avoid burying essential actions 3+ nested disclosures deep.
```

## Common Pitfalls to Avoid

- Hiding primary actions inside overflow `...` menus just to make a screenshot look "minimalist" increases interaction cost and hides core features
- Creating 4–5 nested accordion/modal layers disorients users

## Verification Checklist

- [ ] Primary tasks stay visible at Level 1; power/secondary details sit cleanly at Level 2
- [ ] Never exceeds 2 disclosure levels for core workflows
