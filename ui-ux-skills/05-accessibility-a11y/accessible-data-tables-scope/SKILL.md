---
name: accessible-data-tables-scope
title: "Accessible HTML Data Tables (`<caption>`, `<th scope>`)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Semantic HTML"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.3.1", "HTML Tables"]
tags: ["tables-a11y", "th-scope", "caption", "screen-readers"]
---

# Accessible HTML Data Tables (`<caption>`, `<th scope>`)

> **Domain**: Accessibility (a11y) / Semantic HTML · **Difficulty**: Foundational

## Summary

Use native `<table>`, `<caption>`, `<thead>`, `<tbody>`, and `<th scope="col|row">` so screen reader table mode announces column and row headers automatically on every cell.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.3.1, HTML Tables
- **Reference**: https://www.w3.org/WAI/tutorials/tables/
- **Tags**: tables-a11y, th-scope, caption, screen-readers

## Implementation Pattern

```html
<div role="region" aria-labelledby="tbl-cap" tabindex="0" class="overflow-x-auto">
  <table>
    <caption id="tbl-cap" class="sr-only">API verification tiers summary</caption>
    <thead><tr><th scope="col">Skill</th><th scope="col">Tier</th><th scope="col">P50</th></tr></thead>
    <tbody><tr><th scope="row">stripe</th><td>code_example_tested</td><td>85ms</td></tr></tbody>
  </table>
</div>
```

## Common Pitfalls to Avoid

- Building tabular data grids out of nested `<div>` flexboxes strips away native Ctrl+Alt+Arrow screen reader cell navigation
- Wrapping wide tables in `overflow-x-auto` without `tabindex="0"` prevents keyboard-only users from scrolling the table horizontally

## Verification Checklist

- [ ] All column headers use `<th scope="col">` and identifying row headers use `<th scope="row">`
- [ ] Scrollable table wrappers are keyboard-focusable (`tabindex="0"`) with an accessible name
