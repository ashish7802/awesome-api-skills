---
name: nielsen-flexibility-accelerators
title: "Heuristic #7: Flexibility & Efficiency of Use"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Usability Heuristics"
difficulty: Intermediate
version: "1.0.0"
standards: ["Nielsen 10 Heuristics"]
tags: ["heuristics", "accelerators", "shortcuts", "power-users"]
---

# Heuristic #7: Flexibility & Efficiency of Use

> **Domain**: Design Principles / Usability Heuristics · **Difficulty**: Intermediate

## Summary

Pair clean discoverable mouse flows for novices with keyboard shortcuts, bulk actions, and command palettes for expert speed.

## Authoritative Standards & Reference

- **Standards**: Nielsen 10 Heuristics
- **Reference**: https://www.nngroup.com/articles/flexibility-efficiency-heuristic/
- **Tags**: heuristics, accelerators, shortcuts, power-users

## Implementation Pattern

```ts
export const SHORTCUTS = [
  { keys: '⌘K', action: 'Open command search' },
  { keys: 'C', action: 'Create new issue' },
  { keys: '?', action: 'Toggle shortcuts reference' },
] as const;
```

## Common Pitfalls to Avoid

- Binding single-key shortcuts globally without ignoring focused `<input>`, `<textarea>`, and `contentEditable` elements
- Overriding browser-critical shortcuts like Cmd+L, Cmd+T, or Cmd+R

## Verification Checklist

- [ ] Single-letter shortcuts automatically suspend when text inputs have focus
- [ ] All accelerators remain optional and mirror visible UI controls
