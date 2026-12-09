---
name: tree-testing-ia-findability
title: "Navigation Findability Testing via Tree Testing"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Information Architecture"
difficulty: Intermediate
version: "1.0.0"
standards: ["NN/g Tree Testing Methodology"]
tags: ["tree-testing", "ia", "findability", "navigation"]
---

# Navigation Findability Testing via Tree Testing

> **Domain**: UX Research & Systems / Information Architecture · **Difficulty**: Intermediate

## Summary

Test pure navigation hierarchy labels on a stripped-down text tree (no visual design or search bar) to measure Directness, First-Click Accuracy, and Success Rate before building final navbars.

## Authoritative Standards & Reference

- **Standards**: NN/g Tree Testing Methodology
- **Reference**: https://www.nngroup.com/articles/tree-testing/
- **Tags**: tree-testing, ia, findability, navigation

## Implementation Pattern

```ts
export interface TreeTestMetrics {
  taskSuccessRate: number;    // target >= 80%
  directnessRate: number;     // reached target without backtracking
  firstClickAccuracy: number; // picked correct top-level branch on click #1
}
```

## Common Pitfalls to Avoid

- Including a search bar inside a tree test masks broken browseable category hierarchies
- Testing only 1–2 top-level links instead of full realistic 3-level menus

## Verification Checklist

- [ ] Flags any top-level category with `< 70%` first-click accuracy for relabeling
- [ ] Identifies backtracking loops ("pietree" branches) where sibling labels overlap
