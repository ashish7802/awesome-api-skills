---
name: von-restorff-isolation-effect
title: "Von Restorff Effect (Visual Isolation)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Foundational
version: "1.0.0"
standards: ["Laws of UX"]
tags: ["von-restorff", "cta", "emphasis", "pricing"]
---

# Von Restorff Effect (Visual Isolation)

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Foundational

## Summary

Make the single most important action or tier visually distinct from surrounding peers so attention locks onto it effortlessly.

## Authoritative Standards & Reference

- **Standards**: Laws of UX
- **Reference**: https://lawsofux.com/von-restorff-effect/
- **Tags**: von-restorff, cta, emphasis, pricing

## Implementation Pattern

```css
.plan-card { border: 1px solid var(--border-subtle); background: var(--surface); }
.plan-card[data-recommended="true"] {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px var(--accent), 0 16px 40px rgb(56 189 248 / 14%);
}
```

## Common Pitfalls to Avoid

- Highlighting 3 different buttons on the same screen cancels out isolation completely
- Relying only on color difference without a text label ("Recommended") fails color-blind users

## Verification Checklist

- [ ] Each screen or dialog has at most one primary high-emphasis CTA
- [ ] Highlighted items combine visual accent with clear textual signifiers
