---
name: smart-form-paste-whitespace-trim
title: "Automatic Whitespace Normalization on Email, Slug & Key Inputs"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["Postel Law", "Form UX"]
tags: ["trim", "normalization", "paste", "forms"]
---

# Automatic Whitespace Normalization on Email, Slug & Key Inputs

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Foundational

## Summary

Trim leading and trailing spaces automatically on blur/submit for emails, URLs, slugs, and API tokens so accidental copy-paste spaces never cause mysterious validation rejections.

## Authoritative Standards & Reference

- **Standards**: Postel Law, Form UX
- **Reference**: https://lawsofux.com/postels-law/
- **Tags**: trim, normalization, paste, forms

## Implementation Pattern

```tsx
<input
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  onBlur={() => setEmail((v) => v.trim())}
/>
```

## Common Pitfalls to Avoid

- Trimming spaces on `onChange` inside a full-name input prevents users from typing a space between first and last name!
- Leaving trailing spaces in pasted API keys causes cryptic 401 auth errors

## Verification Checklist

- [ ] Trims on `onBlur` and before submission rather than fighting mid-typing spaces
- [ ] Never alters user password characters silently
