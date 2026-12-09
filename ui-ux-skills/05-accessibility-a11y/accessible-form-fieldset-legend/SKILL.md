---
name: accessible-form-fieldset-legend
title: "Grouping Radio, Checkbox & Address Sets (`<fieldset>` & `<legend>`)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Accessible Forms"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.3.1", "HTML Forms"]
tags: ["fieldset", "legend", "radios", "checkboxes"]
---

# Grouping Radio, Checkbox & Address Sets (`<fieldset>` & `<legend>`)

> **Domain**: Accessibility (a11y) / Accessible Forms · **Difficulty**: Foundational

## Summary

Wrap related radio buttons, multi-checkbox questions, and composite date/address fields in `<fieldset>` with a concise `<legend>` so screen readers announce the question context on every option.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.3.1, HTML Forms
- **Reference**: https://www.w3.org/WAI/tutorials/forms/grouping/
- **Tags**: fieldset, legend, radios, checkboxes

## Implementation Pattern

```html
<fieldset class="space-y-2">
  <legend class="text-sm font-semibold text-white mb-2">Skill Difficulty</legend>
  <label class="flex items-center gap-2"><input type="radio" name="diff" value="Foundational" /> Foundational</label>
  <label class="flex items-center gap-2"><input type="radio" name="diff" value="Advanced" /> Advanced</label>
</fieldset>
```

## Common Pitfalls to Avoid

- Rendering 3 radio buttons beneath an unassociated `<p>Select plan</p>` leaves screen reader users hearing only "Pro, radio button 2 of 3" with no question context
- Forgetting `<label for="...">` or wrapping `<input>` cleanly inside `<label>` shrinks clickable hit area to a tiny 13px dot

## Verification Checklist

- [ ] Every radio/checkbox group uses `<fieldset>` + `<legend>` (or `role="radiogroup"` + `aria-labelledby`)
- [ ] Clicking the label text toggles its associated checkbox or radio button
