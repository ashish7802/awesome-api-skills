---
name: error-summary-focus-jump
title: "Accessible Form Error Summary with Jump Links"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Intermediate
version: "1.0.0"
standards: ["GOV.UK Error Summary", "WCAG 2.2 SC 3.3.1"]
tags: ["error-summary", "forms", "focus", "wcag"]
---

# Accessible Form Error Summary with Jump Links

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Intermediate

## Summary

On failed multi-field form submission, render a focused alert summary listing every invalid field as a click/Enter link that focuses that exact input.

## Authoritative Standards & Reference

- **Standards**: GOV.UK Error Summary, WCAG 2.2 SC 3.3.1
- **Reference**: https://design-system.service.gov.uk/components/error-summary/
- **Tags**: error-summary, forms, focus, wcag

## Implementation Pattern

```tsx
<div ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby="err-sum-title"
  className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4">
  <h2 id="err-sum-title" className="text-sm font-bold text-rose-200">Fix {errors.length} issues to continue</h2>
  <ul className="mt-2 list-disc pl-5 text-xs space-y-1">
    {errors.map((e) => <li key={e.field}><a href={`#${e.field}`} className="underline text-rose-200">{e.message}</a></li>)}
  </ul>
</div>
```

## Common Pitfalls to Avoid

- Displaying an error on field #1 at the top of a long page while the user is scrolled down at the bottom Submit button leaves them thinking the button is broken
- Forgetting `tabIndex={-1}` on the error summary prevents programmatic `.focus()`

## Verification Checklist

- [ ] Summary receives programmatic focus on failed submit
- [ ] Every item links directly to its corresponding input `id`
