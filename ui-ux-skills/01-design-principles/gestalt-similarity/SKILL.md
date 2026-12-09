---
name: gestalt-similarity
title: "Gestalt Law of Similarity"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Gestalt Psychology"
difficulty: Foundational
version: "1.0.0"
standards: ["Gestalt Principles", "NN/g"]
tags: ["gestalt", "similarity", "consistency", "affordance"]
---

# Gestalt Law of Similarity

> **Domain**: Design Principles / Gestalt Psychology · **Difficulty**: Foundational

## Summary

Signal shared function and hierarchy by giving equivalent interactive elements consistent shape, color, typography, and elevation.

## Authoritative Standards & Reference

- **Standards**: Gestalt Principles, NN/g
- **Reference**: https://www.nngroup.com/articles/gestalt-similarity/
- **Tags**: gestalt, similarity, consistency, affordance

## Implementation Pattern

```css
.btn-primary { background: var(--accent); color: #fff; border-radius: 0.5rem; font-weight: 600; }
.btn-secondary { background: transparent; color: var(--fg); border: 1px solid var(--border); border-radius: 0.5rem; }
.tag-static { border-radius: 0.25rem; font-size: 0.75rem; cursor: default; } /* Visually distinct from buttons */
```

## Common Pitfalls to Avoid

- Styling non-clickable status labels identically to interactive buttons causes false affordances
- Using the primary brand color for both primary CTAs and static decorative icons dilutes action recognition

## Verification Checklist

- [ ] All interactive links and buttons share a consistent visual treatment across views
- [ ] Non-interactive metadata labels are clearly distinct from clickable controls
