---
name: combobox-autocomplete
title: "Accessible Combobox & Autocomplete Input"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Forms & Workflows"
difficulty: Advanced
version: "1.0.0"
standards: ["WAI-ARIA APG Combobox"]
tags: ["combobox", "autocomplete", "select", "aria"]
---

# Accessible Combobox & Autocomplete Input

> **Domain**: Modern Interfaces / Forms & Workflows · **Difficulty**: Advanced

## Summary

Build searchable select inputs with `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`, and highlighted substring matches.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Combobox
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
- **Tags**: combobox, autocomplete, select, aria

## Implementation Pattern

```html
<input role="combobox" aria-autocomplete="list" aria-expanded="true"
  aria-controls="country-listbox" aria-activedescendant="opt-us" />
<ul id="country-listbox" role="listbox">
  <li id="opt-us" role="option" aria-selected="true">United States</li>
  <li id="opt-uk" role="option" aria-selected="false">United Kingdom</li>
</ul>
```

## Common Pitfalls to Avoid

- Stealing focus away from the text input onto `<li>` items prevents users from continuing to type
- Closing the dropdown on `blur` before `click` fires on an option causes clicks to silently fail (use `onMouseDown` preventDefault or pointer tracking)

## Verification Checklist

- [ ] Focus stays on the input while ArrowUp/ArrowDown updates `aria-activedescendant`
- [ ] Empty match state announces "No options found" inside the listbox
