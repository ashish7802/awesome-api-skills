---
name: gestalt-continuity
title: "Gestalt Law of Continuity"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Gestalt Psychology"
difficulty: Foundational
version: "1.0.0"
standards: ["Gestalt Principles", "CSS Grid"]
tags: ["gestalt", "alignment", "continuity", "timelines"]
---

# Gestalt Law of Continuity

> **Domain**: Design Principles / Gestalt Psychology · **Difficulty**: Foundational

## Summary

Align elements along strong vertical and horizontal axes so the eye glides smoothly across tables, forms, timelines, and navigation.

## Authoritative Standards & Reference

- **Standards**: Gestalt Principles, CSS Grid
- **Reference**: https://www.nngroup.com/articles/gestalt-principles/
- **Tags**: gestalt, alignment, continuity, timelines

## Implementation Pattern

```css
.timeline { position: relative; padding-left: 1.75rem; }
.timeline::before {
  content: '';
  position: absolute;
  left: 0.5rem;
  top: 0.5rem;
  bottom: 0.5rem;
  width: 2px;
  background: var(--border-subtle);
}
```

## Common Pitfalls to Avoid

- Mixing centered headings with left-aligned body text in narrow columns breaks the left reading rail
- Misaligned icon baselines disrupt vertical scanning down sidebar navigation lists

## Verification Checklist

- [ ] All primary column items share a single crisp left alignment rail
- [ ] Horizontal carousels intentionally peek the next card to visually imply continuation
