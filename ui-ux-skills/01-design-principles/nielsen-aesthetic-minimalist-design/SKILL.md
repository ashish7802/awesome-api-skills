---
name: nielsen-aesthetic-minimalist-design
title: "Heuristic #8: Aesthetic and Minimalist Design"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Usability Heuristics"
difficulty: Foundational
version: "1.0.0"
standards: ["Nielsen 10 Heuristics"]
tags: ["heuristics", "signal-to-noise", "minimalism", "clarity"]
---

# Heuristic #8: Aesthetic and Minimalist Design

> **Domain**: Design Principles / Usability Heuristics · **Difficulty**: Foundational

## Summary

Maximize signal-to-noise ratio by eliminating irrelevant chrome, redundant labels, and decorative widgets that dilute key tasks.

## Authoritative Standards & Reference

- **Standards**: Nielsen 10 Heuristics
- **Reference**: https://www.nngroup.com/articles/aesthetic-minimalist-design/
- **Tags**: heuristics, signal-to-noise, minimalism, clarity

## Implementation Pattern

```css
.data-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  padding-block: 0.75rem;
  border-bottom: 1px solid var(--border-subtle);
}
```

## Common Pitfalls to Avoid

- Confusing minimalism with hiding essential labels, icons, or navigation controls
- Cramming 6 status badges onto every list row so nothing stands out

## Verification Checklist

- [ ] Each card displays at most 3-4 high-signal data points
- [ ] Whitespace is used actively to separate hierarchy instead of decorative boxes
