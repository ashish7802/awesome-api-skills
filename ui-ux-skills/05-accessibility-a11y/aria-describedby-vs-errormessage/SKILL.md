---
name: aria-describedby-vs-errormessage
title: "Linking Form Hints & Errors (`aria-describedby` & `aria-invalid`)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Accessible Forms"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 3.3.1", "WAI-ARIA 1.2"]
tags: ["aria-describedby", "aria-invalid", "forms", "errors"]
---

# Linking Form Hints & Errors (`aria-describedby` & `aria-invalid`)

> **Domain**: Accessibility (a11y) / Accessible Forms · **Difficulty**: Foundational

## Summary

Connect persistent help text and inline validation errors directly to form controls using space-separated `aria-describedby` IDs plus `aria-invalid="true"` when invalid.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 3.3.1, WAI-ARIA 1.2
- **Reference**: https://www.w3.org/WAI/tutorials/forms/validation/
- **Tags**: aria-describedby, aria-invalid, forms, errors

## Implementation Pattern

```html
<label for="webhook-url">Webhook URL</label>
<input id="webhook-url" type="url" aria-invalid="true" aria-describedby="webhook-err webhook-hint" />
<p id="webhook-err" class="text-rose-400 text-xs">Must start with https://</p>
<p id="webhook-hint" class="text-slate-400 text-xs">Endpoint must respond 200 OK within 5s.</p>
```

## Common Pitfalls to Avoid

- Relying exclusively on `aria-errormessage` without `aria-describedby` currently has uneven screen reader support—always include the error ID in `aria-describedby`
- Setting `aria-invalid="true"` on untouched empty required fields before user interaction

## Verification Checklist

- [ ] Every field error ID is referenced in `aria-describedby` (error ID first so screen readers read the error before the hint)
- [ ] `aria-invalid="true"` toggles on only when an actual validation error is displayed
