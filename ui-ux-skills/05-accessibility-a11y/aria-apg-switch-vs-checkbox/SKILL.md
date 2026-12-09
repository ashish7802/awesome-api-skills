---
name: aria-apg-switch-vs-checkbox
title: "WAI-ARIA Switch (`role=\"switch\"`) vs Checkbox Semantics"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "WAI-ARIA Widgets"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA APG Switch"]
tags: ["aria-switch", "checkbox", "aria-checked", "apg"]
---

# WAI-ARIA Switch (`role="switch"`) vs Checkbox Semantics

> **Domain**: Accessibility (a11y) / WAI-ARIA Widgets · **Difficulty**: Foundational

## Summary

Use `role="switch"` with `aria-checked="true|false"` for immediate on/off binary settings, and reserve `<input type="checkbox">` for multi-selection or form-submitted options.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Switch
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/switch/
- **Tags**: aria-switch, checkbox, aria-checked, apg

## Implementation Pattern

```html
<button type="button" role="switch" aria-checked="true" aria-labelledby="auto-label">
  <span class="sr-only">On</span>
</button>
<span id="auto-label">Auto-validate schema on edit</span>
```

## Common Pitfalls to Avoid

- Never include `aria-checked="mixed"` on `role="switch"` (switches are strictly binary `true`/`false`)
- Using `<div>` without Space/Enter keydown support instead of native `<button role="switch">`

## Verification Checklist

- [ ] Toggle operates via both Space and Enter keys
- [ ] State is clearly conveyed via `aria-checked` and visual track/thumb contrast
