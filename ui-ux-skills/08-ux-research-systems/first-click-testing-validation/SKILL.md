---
name: first-click-testing-validation
title: "Navigation Confidence Validation with First-Click Testing"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Usability Testing"
difficulty: Foundational
version: "1.0.0"
standards: ["Usability.gov First-Click Testing Research (Bob Bailey)"]
tags: ["first-click", "findability", "heatmaps", "validation"]
---

# Navigation Confidence Validation with First-Click Testing

> **Domain**: UX Research & Systems / Usability Testing · **Difficulty**: Foundational

## Summary

Measure where users click first when given a real task on a wireframe or live UI—research shows users who get the first click right succeed ~87% of the time versus ~46% when the first click is wrong.

## Authoritative Standards & Reference

- **Standards**: Usability.gov First-Click Testing Research (Bob Bailey)
- **Reference**: https://www.nngroup.com/articles/first-click-testing/
- **Tags**: first-click, findability, heatmaps, validation

## Implementation Pattern

```markdown
### First-Click Test Protocol
1. Present clean UI screenshot or prototype.
2. Give 1 concrete goal (e.g., "Where would you click to inspect WCAG accessibility skills?").
3. Record exact click coordinates + elapsed seconds to first click.
4. Target >= 80% clicks inside the intended control bounding box.
```

## Common Pitfalls to Avoid

- Evaluating first-click accuracy without also tracking time-to-click hides hesitant lucky guesses
- Running first-click tests on cropped components stripped of surrounding navigation context

## Verification Checklist

- [ ] Tests full viewport layouts including header navigation and hero CTAs
- [ ] Investigates secondary click clusters as clear signals of competing visual hierarchy
