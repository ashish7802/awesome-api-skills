---
name: font-pairing-discipline
title: "Functional Font Pairing (Display, UI, Mono)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Typography"
difficulty: Foundational
version: "1.0.0"
standards: ["Typography", "Web Performance"]
tags: ["font-pairing", "monospace", "editorial", "performance"]
---

# Functional Font Pairing (Display, UI, Mono)

> **Domain**: Design Principles / Typography · **Difficulty**: Foundational

## Summary

Limit interfaces to 2–3 purposeful font roles—a readable sans/serif UI face, optional display voice, and a crisp monospace face for code/metrics.

## Authoritative Standards & Reference

- **Standards**: Typography, Web Performance
- **Reference**: https://web.dev/articles/font-best-practices
- **Tags**: font-pairing, monospace, editorial, performance

## Implementation Pattern

```css
:root {
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
}
body { font-family: var(--font-sans); }
code, pre, kbd { font-family: var(--font-mono); }
```

## Common Pitfalls to Avoid

- Loading 5 different web font families bloats LCP and creates visual incoherence
- Pairing two nearly identical sans-serif fonts looks accidental rather than intentional

## Verification Checklist

- [ ] No more than 2-3 font families are loaded per application
- [ ] Every web font specifies a tuned system fallback stack
