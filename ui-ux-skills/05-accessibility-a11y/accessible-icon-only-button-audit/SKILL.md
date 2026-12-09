---
name: accessible-icon-only-button-audit
title: "Icon-Only Button Labeling & Tooltip Synchronization"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Screen Readers"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 4.1.2 Name, Role, Value"]
tags: ["icon-buttons", "aria-label", "wcag-4-1-2", "audit"]
---

# Icon-Only Button Labeling & Tooltip Synchronization

> **Domain**: Accessibility (a11y) / Screen Readers · **Difficulty**: Foundational

## Summary

Audit every icon-only button (`×`, search, GitHub, copy, edit, delete) to guarantee an explicit, action-oriented `aria-label` and `aria-hidden="true"` on its inner `<svg>`.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 4.1.2 Name, Role, Value
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
- **Tags**: icon-buttons, aria-label, wcag-4-1-2, audit

## Implementation Pattern

```html
<button type="button" aria-label="Close search modal" class="p-2 rounded-lg text-slate-400 hover:text-white">
  <svg aria-hidden="true" width="18" height="18">...</svg>
</button>
```

## Common Pitfalls to Avoid

- Leaving `<button onClick={onClose}><X /></button>` with no `aria-label` fails WCAG 4.1.2 immediately ("button" with no name)
- Relying only on the `title` attribute provides poor mobile and inconsistent screen reader support compared to `aria-label`

## Verification Checklist

- [ ] Zero unlabeled `<button>` or `<a>` elements exist anywhere in the DOM
- [ ] Every icon `<svg>` inside a button carries `aria-hidden="true"`
