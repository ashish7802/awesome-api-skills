---
name: masked-credit-card-input
title: "Formatted Payment & Masked Input Ergonomics"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Forms & Workflows"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Autofill Spec", "Baymard Checkout UX"]
tags: ["checkout", "payment-input", "masking", "autofill"]
---

# Formatted Payment & Masked Input Ergonomics

> **Domain**: Modern Interfaces / Forms & Workflows · **Difficulty**: Intermediate

## Summary

Auto-format card groups, expiration (`MM / YY`), and currency inputs while preserving caret position and native browser payment autofill.

## Authoritative Standards & Reference

- **Standards**: HTML Autofill Spec, Baymard Checkout UX
- **Reference**: https://web.dev/articles/payment-and-address-form-best-practices
- **Tags**: checkout, payment-input, masking, autofill

## Implementation Pattern

```html
<input name="cc-number" autocomplete="cc-number" inputmode="numeric" placeholder="1234 5678 9012 3456" />
<input name="cc-exp" autocomplete="cc-exp" inputmode="numeric" placeholder="MM / YY" />
<input name="cc-csc" autocomplete="cc-csc" inputmode="numeric" placeholder="CVC" />
```

## Common Pitfalls to Avoid

- Jumping the text cursor to the end of the field when a user edits a digit in the middle of a masked input
- Splitting expiration date into two non-standard dropdowns instead of one `autocomplete="cc-exp"` field

## Verification Checklist

- [ ] All payment fields include exact `autocomplete` tokens (`cc-number`, `cc-exp`, `cc-csc`)
- [ ] Accepts pasted card numbers containing spaces or hyphens cleanly
