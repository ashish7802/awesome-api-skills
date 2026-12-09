---
name: nielsen-consistency-standards
title: "Heuristic #4: Consistency and Standards"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Usability Heuristics"
difficulty: Foundational
version: "1.0.0"
standards: ["Nielsen 10 Heuristics"]
tags: ["heuristics", "consistency", "standards", "terminology"]
---

# Heuristic #4: Consistency and Standards

> **Domain**: Design Principles / Usability Heuristics · **Difficulty**: Foundational

## Summary

Maintain internal consistency (terminology, button placement, icon meanings) and external web standards across every screen.

## Authoritative Standards & Reference

- **Standards**: Nielsen 10 Heuristics
- **Reference**: https://www.nngroup.com/articles/consistency-and-standards/
- **Tags**: heuristics, consistency, standards, terminology

## Implementation Pattern

```ts
export const UI_COPY = {
  create: 'Create project',
  save: 'Save changes',
  cancel: 'Cancel',
  delete: 'Delete project',
} as const; // Single canonical verb glossary across the product
```

## Common Pitfalls to Avoid

- Calling the same entity "Workspace" in the navbar, "Team" in settings, and "Org" in billing
- Placing "Cancel" on the left in one modal and on the right in another

## Verification Checklist

- [ ] Button order (Secondary left, Primary right) is uniform across all dialogs
- [ ] Shared nouns and action verbs follow one canonical product glossary
