---
name: wcag-22-redundant-entry
title: "WCAG 2.2 Redundant Entry Prevention"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Cognitive Accessibility"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 3.3.7 Redundant Entry"]
tags: ["redundant-entry", "wcag-3-3-7", "forms", "checkout"]
---

# WCAG 2.2 Redundant Entry Prevention

> **Domain**: Accessibility (a11y) / Cognitive Accessibility · **Difficulty**: Foundational

## Summary

Auto-populate or allow one-click reuse of data already entered earlier in the same workflow (e.g., "Billing address same as shipping") instead of asking twice.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 3.3.7 Redundant Entry
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html
- **Tags**: redundant-entry, wcag-3-3-7, forms, checkout

## Implementation Pattern

```tsx
<label className="flex items-center gap-2 text-sm text-slate-200">
  <input type="checkbox" checked={sameAsShipping} onChange={(e) => setSameAsShipping(e.target.checked)} />
  <span>Billing address is the same as shipping address</span>
</label>
```

## Common Pitfalls to Avoid

- Forcing users to re-type their email, name, or address across step 1 and step 3 of the same checkout
- Wiping form fields when a validation error returns from the server

## Verification Checklist

- [ ] Previously entered session fields auto-populate or offer single-click selection
- [ ] Server validation failures never clear already-filled valid fields
