---
name: form-validation-timing
title: "Reward Early, Punish Late Form Validation Timing"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["Form UX Best Practices", "WCAG 2.2 SC 3.3.1"]
tags: ["form-validation", "blur", "inline-errors", "ergonomics"]
---

# Reward Early, Punish Late Form Validation Timing

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Foundational

## Summary

Wait until field blur or form submit before showing an error on a pristine input, then validate live on every keystroke so the error clears the moment the user fixes it.

## Authoritative Standards & Reference

- **Standards**: Form UX Best Practices, WCAG 2.2 SC 3.3.1
- **Reference**: https://www.smashingmagazine.com/2022/09/inline-validation-web-forms-ux/
- **Tags**: form-validation, blur, inline-errors, ergonomics

## Implementation Pattern

```ts
export function shouldShowFieldError(touched: boolean, submitted: boolean, error?: string): boolean {
  return Boolean(error && (touched || submitted));
}
```

## Common Pitfalls to Avoid

- Screaming "Invalid email address!" in bright red the instant the user types the first letter `a`
- Keeping a red error banner stuck on screen after the user has corrected the field until they click Submit again

## Verification Checklist

- [ ] Errors appear only after blur or submit; errors vanish immediately on valid input
- [ ] On submit failure, focus jumps smoothly to the first invalid field
