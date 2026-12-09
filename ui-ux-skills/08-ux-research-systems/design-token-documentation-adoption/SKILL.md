---
name: design-token-documentation-adoption
title: "Self-Service Design Token Reference & Live Search"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Design Systems"
difficulty: Foundational
version: "1.0.0"
standards: ["Design Systems Documentation Best Practices"]
tags: ["token-docs", "adoption", "developer-experience", "design-systems"]
---

# Self-Service Design Token Reference & Live Search

> **Domain**: UX Research & Systems / Design Systems · **Difficulty**: Foundational

## Summary

Publish an interactive token reference showing each semantic token’s live swatch, computed value, contrast ratio, and usage "Do / Don’t" notes so engineers pick the right token in seconds without digging through raw CSS files.

## Authoritative Standards & Reference

- **Standards**: Design Systems Documentation Best Practices
- **Reference**: https://designsystems.surf/
- **Tags**: token-docs, adoption, developer-experience, design-systems

## Implementation Pattern

```ts
export interface TokenDocEntry {
  cssVar: string;
  tier: 'semantic' | 'component';
  usage: string;
  pairedForeground?: string;
  wcagContrast?: string;
}
```

## Common Pitfalls to Avoid

- Listing 400 uncategorized CSS variables alphabetically without usage guidance causes engineers to pick the first color that "looks close"
- Omitting paired foreground/background contrast annotations

## Verification Checklist

- [ ] Groups tokens by intent (Surfaces, Text, Borders, Interactive Accents, Status)
- [ ] Shows one-click copy for each CSS variable name
