---
name: three-tier-design-token-taxonomy
title: "Three-Tier Token Architecture (Primitive → Semantic → Component)"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Tokens"
difficulty: Intermediate
version: "1.0.0"
standards: ["Design Systems Token Taxonomy"]
tags: ["token-taxonomy", "semantic-tokens", "theming", "design-systems"]
---

# Three-Tier Token Architecture (Primitive → Semantic → Component)

> **Domain**: UX Research & Systems / Design Tokens · **Difficulty**: Intermediate

## Summary

Separate raw palette scales (`sky-400`), contextual intent (`surface-elevated`, `text-danger`), and component overrides (`button-primary-bg`) so rebranding or adding high-contrast/light themes requires zero component rewrites.

## Authoritative Standards & Reference

- **Standards**: Design Systems Token Taxonomy
- **Reference**: https://m3.material.io/foundations/design-tokens/overview
- **Tags**: token-taxonomy, semantic-tokens, theming, design-systems

## Implementation Pattern

```css
:root {
  /* Tier 1: Primitive */
  --raw-slate-950: #090d16;
  --raw-sky-400: #38bdf8;
  /* Tier 2: Semantic */
  --surface-canvas: var(--raw-slate-950);
  --action-primary: var(--raw-sky-400);
  /* Tier 3: Component */
  --btn-primary-bg: var(--action-primary);
}
```

## Common Pitfalls to Avoid

- Referencing Tier 1 primitives like `--gray-200` directly inside components breaks dark mode because `--gray-200` flips meaning between light and dark themes
- Over-creating Tier 3 tokens for every single margin makes the token dictionary impossible to navigate

## Verification Checklist

- [ ] Components consume Tier 2 semantic tokens (and selective Tier 3 tokens), never raw hex values
- [ ] Theme switching only swaps Tier 2 semantic mappings
