---
name: progressive-profiling-forms
title: "Progressive Profiling & Minimal Friction Signup"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Onboarding UI"
difficulty: Intermediate
version: "1.0.0"
standards: ["Form Conversion UX"]
tags: ["signup", "progressive-profiling", "forms", "friction"]
---

# Progressive Profiling & Minimal Friction Signup

> **Domain**: Modern Interfaces / Onboarding UI · **Difficulty**: Intermediate

## Summary

Collect only essential fields up front (e.g., email) and defer optional workspace preferences until after the user experiences initial product value.

## Authoritative Standards & Reference

- **Standards**: Form Conversion UX
- **Reference**: https://baymard.com/blog/checkout-flow-average-form-fields
- **Tags**: signup, progressive-profiling, forms, friction

## Implementation Pattern

```html
<form class="space-y-4">
  <label for="email" class="block text-sm font-medium">Work email</label>
  <input id="email" type="email" autocomplete="email" required class="w-full rounded-lg border px-3 py-2" />
  <button type="submit" class="w-full rounded-lg bg-sky-500 py-2.5 font-semibold text-white">Continue</button>
</form>
```

## Common Pitfalls to Avoid

- Asking for company size, phone number, role, and billing address before letting someone even try a free workspace
- Marking every optional field with "(optional)" inconsistently instead of clearly distinguishing optional vs required

## Verification Checklist

- [ ] Initial signup asks only fields strictly necessary to create the account
- [ ] Every input includes proper `autocomplete` token for browser/password-manager autofill
