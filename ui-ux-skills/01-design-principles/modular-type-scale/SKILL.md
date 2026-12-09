---
name: modular-type-scale
title: "Modular Type Scale Systems"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Typography"
difficulty: Foundational
version: "1.0.0"
standards: ["Typography", "CSS Custom Properties"]
tags: ["type-scale", "modular-scale", "typography", "rhythm"]
---

# Modular Type Scale Systems

> **Domain**: Design Principles / Typography · **Difficulty**: Foundational

## Summary

Generate harmonious heading and body sizes from a deliberate mathematical ratio (Minor Third 1.2 or Major Third 1.25) tailored to UI density.

## Authoritative Standards & Reference

- **Standards**: Typography, CSS Custom Properties
- **Reference**: https://web.dev/learn/design/typography
- **Tags**: type-scale, modular-scale, typography, rhythm

## Implementation Pattern

```css
:root {
  --step--1: 0.833rem; /* 13.3px */
  --step-0: 1rem;      /* 16px base */
  --step-1: 1.2rem;    /* 19.2px (1.2 Minor Third for compact SaaS UI) */
  --step-2: 1.44rem;   /* 23px */
  --step-3: 1.728rem;  /* 27.6px */
  --step-4: 2.074rem;  /* 33.2px */
}
```

## Common Pitfalls to Avoid

- Using a wide editorial scale (1.5 Perfect Fifth) inside dense SaaS dashboards creates oversized awkward headings
- Inventing arbitrary one-off sizes (15px, 17px, 19px, 21px) destroys visual consistency

## Verification Checklist

- [ ] UI uses tighter ratios (1.125-1.25) while marketing pages use wider ratios (1.25-1.414)
- [ ] Every text element maps strictly to a named scale token
