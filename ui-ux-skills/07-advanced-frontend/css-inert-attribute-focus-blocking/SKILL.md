---
name: css-inert-attribute-focus-blocking
title: "Native Background Locking with the HTML `inert` Attribute"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern Web Platform"
difficulty: Intermediate
version: "1.0.0"
standards: ["HTML Living Standard — inert attribute"]
tags: ["inert", "focus-trap", "modals", "accessibility"]
---

# Native Background Locking with the HTML `inert` Attribute

> **Domain**: Advanced Frontend / Modern Web Platform · **Difficulty**: Intermediate

## Summary

Block pointer clicks, keyboard Tab traversal, text selection, and assistive-technology browsing on obscured background content behind drawers or modals with a single standard `inert` attribute instead of custom focus-trap libraries.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard — inert attribute
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert
- **Tags**: inert, focus-trap, modals, accessibility

## Implementation Pattern

```tsx
<div id="app-shell" inert={isModalOpen || undefined}>
  {/* Background navigation and cards are completely non-interactive while modal is open */}
</div>
```

## Common Pitfalls to Avoid

- Setting `inert` on an ancestor that ALSO contains the open modal locks the modal itself out of focus and clicks—always mount modals as siblings via Portal or `<dialog>`
- Passing `inert={false}` in older React 18 builds can render `inert="false"` as a truthy HTML boolean attribute—pass `inert={open || undefined}`

## Verification Checklist

- [ ] Keeps active modal/drawer outside the `inert` background container
- [ ] Verifies Tab key cannot escape into obscured page chrome while dialog is open
