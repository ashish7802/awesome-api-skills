---
name: smart-form-defaults-preselection
title: "Smart Context-Aware Defaults & Last-Used Memory"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["Tesler Law", "Form UX"]
tags: ["smart-defaults", "forms", "friction", "preselect"]
---

# Smart Context-Aware Defaults & Last-Used Memory

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Foundational

## Summary

Pre-populate obvious choices (current locale, common currency, recent workspace, sensible date) so 80% of submissions require minimal edits.

## Authoritative Standards & Reference

- **Standards**: Tesler Law, Form UX
- **Reference**: https://www.nngroup.com/articles/the-power-of-defaults/
- **Tags**: smart-defaults, forms, friction, preselect

## Implementation Pattern

```ts
export function getInitialCurrency(locale = navigator.language): string {
  if (locale.endsWith('GB')) return 'GBP';
  if (locale.endsWith('JP')) return 'JPY';
  if (locale.startsWith('de') || locale.startsWith('fr')) return 'EUR';
  return 'USD';
}
```

## Common Pitfalls to Avoid

- Pre-checking marketing newsletter opt-ins or paid add-ons violates user trust and GDPR consent rules
- Defaulting a required radio group to an irreversible high-risk choice

## Verification Checklist

- [ ] Defaults always benefit the user (never dark-pattern opt-ins)
- [ ] Users can override any pre-filled default in one click
