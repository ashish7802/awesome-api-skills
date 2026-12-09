---
name: postels-law-forgiving-inputs
title: "Postel's Law (Forgiving User Inputs)"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["Laws of UX", "HTML Living Standard"]
tags: ["postels-law", "forms", "normalization", "resilience"]
---

# Postel's Law (Forgiving User Inputs)

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Intermediate

## Summary

Accept flexible human input formats (spaces, dashes, case, leading/trailing whitespace) and normalize cleanly before submission.

## Authoritative Standards & Reference

- **Standards**: Laws of UX, HTML Living Standard
- **Reference**: https://lawsofux.com/postels-law/
- **Tags**: postels-law, forms, normalization, resilience

## Implementation Pattern

```ts
export function normalizePhoneInput(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, '');
  return digits.startsWith('+') ? digits : `+1${digits}`;
}
```

## Common Pitfalls to Avoid

- Rejecting phone numbers or postal codes solely because the user typed hyphens or spaces
- Throwing validation errors on trailing spaces pasted into an email or API key input

## Verification Checklist

- [ ] Inputs trim leading/trailing whitespace automatically on blur or submit
- [ ] Structured inputs accept common human separators and normalize deterministically
