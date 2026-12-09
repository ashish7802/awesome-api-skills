---
name: aria-apg-checkbox-tri-state
title: "Accessible Group Select-All (`aria-checked=\"mixed\"`)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "WAI-ARIA Widgets"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA APG Checkbox (Mixed-State)"]
tags: ["mixed-checkbox", "aria-checked", "select-all", "apg"]
---

# Accessible Group Select-All (`aria-checked="mixed"`)

> **Domain**: Accessibility (a11y) / WAI-ARIA Widgets · **Difficulty**: Intermediate

## Summary

Expose partial child selection accurately on parent checkboxes using DOM `.indeterminate = true` (native) or `aria-checked="mixed"` (custom) with clear group labeling.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Checkbox (Mixed-State)
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/examples/checkbox-mixed/
- **Tags**: mixed-checkbox, aria-checked, select-all, apg

## Implementation Pattern

```html
<label class="inline-flex items-center gap-2 text-xs">
  <input type="checkbox" id="select-all" aria-label="Select all visible skills" />
  <span>Select all (3 of 24 selected)</span>
</label>
```

## Common Pitfalls to Avoid

- Forgetting `aria-label` on header-row table checkboxes leaves them completely unlabeled
- Showing a solid checkmark instead of a dash icon for partial selection

## Verification Checklist

- [ ] Every table row checkbox has a unique `aria-label="Select <item name>"`
- [ ] Parent checkbox visually renders dash (`—`) and sets `.indeterminate = true` for partial state
