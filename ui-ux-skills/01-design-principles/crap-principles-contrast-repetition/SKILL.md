---
name: crap-principles-contrast-repetition
title: "Contrast, Repetition, Alignment & Proximity (CRAP)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Visual Hierarchy"
difficulty: Foundational
version: "1.0.0"
standards: ["Visual Design Foundations"]
tags: ["contrast", "repetition", "alignment", "proximity"]
---

# Contrast, Repetition, Alignment & Proximity (CRAP)

> **Domain**: Design Principles / Visual Hierarchy · **Difficulty**: Foundational

## Summary

Audit every screen against Robin Williams’s four foundational visual rules: bold contrast, deliberate repetition, crisp alignment, and semantic proximity.

## Authoritative Standards & Reference

- **Standards**: Visual Design Foundations
- **Reference**: https://www.interaction-design.org/literature/topics/visual-design
- **Tags**: contrast, repetition, alignment, proximity

## Implementation Pattern

```css
/* Consistent repetition of surface, radius, border, and typographic hierarchy */
.section-heading { font-size: 1.25rem; font-weight: 700; letter-spacing: -0.015em; margin-bottom: 1rem; }
.section-card { background: var(--surface-1); border: 1px solid var(--border); border-radius: 0.75rem; padding: 1.25rem; }
```

## Common Pitfalls to Avoid

- Timid contrast (e.g., 14px vs 15px headings) looks like a rendering glitch rather than deliberate hierarchy
- Breaking alignment rails with random extra margins makes layouts feel amateurish

## Verification Checklist

- [ ] Every element aligns visually with at least one other element on the page
- [ ] Repeated components share identical spacing, radii, and typographic tokens
