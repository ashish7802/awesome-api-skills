---
name: millers-law-chunking
title: "Miller's Law & Cognitive Chunking"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Laws of UX"
difficulty: Foundational
version: "1.0.0"
standards: ["Laws of UX", "Cognitive Psychology"]
tags: ["millers-law", "chunking", "forms", "readability"]
---

# Miller's Law & Cognitive Chunking

> **Domain**: Design Principles / Laws of UX · **Difficulty**: Foundational

## Summary

Break dense data, forms, phone numbers, and dashboards into small semantic chunks so working memory is never overloaded.

## Authoritative Standards & Reference

- **Standards**: Laws of UX, Cognitive Psychology
- **Reference**: https://lawsofux.com/millers-law/
- **Tags**: millers-law, chunking, forms, readability

## Implementation Pattern

```ts
export function formatCardNumber(raw: string): string {
  return raw.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
}
```

## Common Pitfalls to Avoid

- Treating 7+/-2 as a rigid rule for menu length instead of focusing on meaningful semantic grouping
- Displaying 16-digit card numbers, API keys, or long forms as unbroken walls of fields

## Verification Checklist

- [ ] Formatted identifiers (cards, OTPs, phone numbers) use visual spacing chunks
- [ ] Long forms are grouped into 3-5 clearly titled thematic sections
