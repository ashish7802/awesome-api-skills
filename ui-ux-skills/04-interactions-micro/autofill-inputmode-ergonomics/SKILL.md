---
name: autofill-inputmode-ergonomics
title: "Semantic `autocomplete`, `inputmode` & `enterkeyhint` Attributes"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["HTML Living Standard"]
tags: ["inputmode", "autocomplete", "enterkeyhint", "mobile-forms"]
---

# Semantic `autocomplete`, `inputmode` & `enterkeyhint` Attributes

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Foundational

## Summary

Configure mobile virtual keyboards and OS autofill accurately using `inputmode` (`numeric`, `decimal`, `email`, `url`, `search`), `enterkeyhint`, and standard `autocomplete` tokens.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inputmode
- **Tags**: inputmode, autocomplete, enterkeyhint, mobile-forms

## Implementation Pattern

```html
<input type="text" inputmode="decimal" autocomplete="transaction-amount" enterkeyhint="next" />
<input type="search" inputmode="search" enterkeyhint="search" autocomplete="off" />
<input type="email" autocomplete="email" autocapitalize="none" spellcheck="false" />
```

## Common Pitfalls to Avoid

- Using `type="number"` for postal codes, OTPs, or credit cards strips leading zeroes and allows `e`/`+`/`-` characters
- Forgetting `autocapitalize="none"` on username/email inputs forces mobile keyboards to capitalize the first letter

## Verification Checklist

- [ ] Numeric codes use `type="text" inputmode="numeric"` instead of `type="number"`
- [ ] Search inputs use `enterkeyhint="search"` so mobile keyboards display a Search key
