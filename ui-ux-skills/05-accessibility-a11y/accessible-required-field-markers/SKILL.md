---
name: accessible-required-field-markers
title: "Unambiguous Required vs Optional Form Field Indicators"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Accessible Forms"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 3.3.2 Labels or Instructions"]
tags: ["required-fields", "aria-required", "forms", "labels"]
---

# Unambiguous Required vs Optional Form Field Indicators

> **Domain**: Accessibility (a11y) / Accessible Forms · **Difficulty**: Foundational

## Summary

Mark optional fields clearly with `(optional)` when most fields are required—or pair `required` / `aria-required="true"` with a clear legend explaining `*` indicators.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 3.3.2 Labels or Instructions
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
- **Tags**: required-fields, aria-required, forms, labels

## Implementation Pattern

```html
<label for="org-name" class="block text-sm font-medium">
  Organization name <span aria-hidden="true" class="text-rose-400">*</span>
</label>
<input id="org-name" required aria-required="true" />
```

## Common Pitfalls to Avoid

- Using a bare red `*` with no explanation and no `required` attribute leaves screen readers reading "star" with no semantic required state
- Indicating required fields solely via a red label color without text or asterisk

## Verification Checklist

- [ ] Decorative `*` marks carry `aria-hidden="true"` while `<input>` carries native `required`
- [ ] If 80%+ fields are required, mark the few optional ones explicitly as `(optional)`
