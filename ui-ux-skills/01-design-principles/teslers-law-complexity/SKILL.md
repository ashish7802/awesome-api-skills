---
name: teslers-law-complexity
title: "Tesler's Law (Conservation of Complexity)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["Laws of UX"]
tags: ["teslers-law", "complexity", "smart-defaults", "automation"]
---

# Tesler's Law (Conservation of Complexity)

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Intermediate

## Summary

Absorb unavoidable domain complexity in the system (smart defaults, inference, automation) instead of pushing configuration onto users.

## Authoritative Standards & Reference

- **Standards**: Laws of UX
- **Reference**: https://lawsofux.com/teslers-law/
- **Tags**: teslers-law, complexity, smart-defaults, automation

## Implementation Pattern

```ts
export function detectDefaultTimezone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
}
```

## Common Pitfalls to Avoid

- Over-simplifying power-user tools by removing necessary controls instead of tucking them under Advanced settings
- Forcing users to manually enter timezone, locale, or billing country when the browser/system can prefill it

## Verification Checklist

- [ ] System automatically pre-fills inferable fields (timezone, currency, syntax format)
- [ ] Advanced configuration stays accessible without cluttering the default path
