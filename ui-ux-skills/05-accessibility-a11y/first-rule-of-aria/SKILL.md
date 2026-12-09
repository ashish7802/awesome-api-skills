---
name: first-rule-of-aria
title: "First Rule of ARIA: Native HTML Before Custom Roles"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Semantic HTML"
difficulty: Foundational
version: "1.0.0"
standards: ["W3C Using ARIA — Rule 1"]
tags: ["first-rule-aria", "native-html", "buttons", "semantics"]
---

# First Rule of ARIA: Native HTML Before Custom Roles

> **Domain**: Accessibility (a11y) / Semantic HTML · **Difficulty**: Foundational

## Summary

Always use native `<button>`, `<a href>`, `<input>`, `<select>`, and `<dialog>` instead of `<div role="button">`—native elements provide free keyboard, focus, form, and accessibility semantics.

## Authoritative Standards & Reference

- **Standards**: W3C Using ARIA — Rule 1
- **Reference**: https://www.w3.org/TR/using-aria/#rule1
- **Tags**: first-rule-aria, native-html, buttons, semantics

## Implementation Pattern

```html
<!-- Good: native button has focus, Enter/Space activation, disabled, and role built in -->
<button type="button">Inspect Skill</button>
<!-- Bad: <div role="button" onclick="..."> misses keyboard, focus, and Space scroll prevention -->
```

## Common Pitfalls to Avoid

- Using `<a href="#">` or `<div onClick>` for in-page actions instead of `<button type="button">`
- Putting redundant roles like `<button role="button">` or `<nav role="navigation">` clutters markup unnecessarily

## Verification Checklist

- [ ] Zero clickable `<div>` or `<span>` controls exist in interactive components
- [ ] Links (`<a href>`) navigate URLs; buttons (`<button>`) trigger actions or open overlays
