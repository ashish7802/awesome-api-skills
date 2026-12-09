---
name: checkbox-indeterminate-parent
title: "Parent Tri-State Indeterminate Checkbox Synchronization"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["HTML Checkbox API", "WAI-ARIA Mixed"]
tags: ["indeterminate", "checkbox", "tri-state", "selection"]
---

# Parent Tri-State Indeterminate Checkbox Synchronization

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Foundational

## Summary

Set the DOM `input.indeterminate = true` property when some—but not all—child rows are checked so partial selection states are visually and semantically accurate.

## Authoritative Standards & Reference

- **Standards**: HTML Checkbox API, WAI-ARIA Mixed
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/checkbox#indeterminate_state_checkboxes
- **Tags**: indeterminate, checkbox, tri-state, selection

## Implementation Pattern

```tsx
useEffect(() => {
  if (checkboxRef.current) {
    checkboxRef.current.indeterminate = selectedCount > 0 && selectedCount < totalCount;
  }
}, [selectedCount, totalCount]);
```

## Common Pitfalls to Avoid

- Trying to set `indeterminate="true"` as an HTML attribute does nothing—it is a DOM property set via ref
- Showing a full checkmark when only 2 of 50 items are selected misleads users about bulk actions

## Verification Checklist

- [ ] Clicking an indeterminate parent selects all (or clears all consistently) across the current scope
- [ ] Exposes `aria-checked="mixed"` on custom checkbox implementations
