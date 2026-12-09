---
name: prevent-accidental-form-submit-enter
title: "Explicit `type=\"button\"` Discipline Inside Forms"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["HTML Living Standard"]
tags: ["button-type", "forms", "bug-prevention", "html"]
---

# Explicit `type="button"` Discipline Inside Forms

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Foundational

## Summary

Always specify `type="button"` on non-submit buttons (Cancel, Clear, Toggle, Add Row) because HTML `<button>` defaults to `type="submit"` inside any `<form>`.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button
- **Tags**: button-type, forms, bug-prevention, html

## Implementation Pattern

```html
<form>
  <button type="button" id="toggle-pw">Show password</button>
  <button type="button" id="cancel">Cancel</button>
  <button type="submit">Save changes</button>
</form>
```

## Common Pitfalls to Avoid

- Omitting `type="button"` on a "Show password" or "Remove tag" button causes clicking it—or pressing Enter in an input—to accidentally submit the form
- Using `<div>` instead of `<button type="button">` to dodge submit behavior breaks keyboard accessibility

## Verification Checklist

- [ ] Every non-submit `<button>` explicitly declares `type="button"`
- [ ] Pressing Enter inside a single-line input triggers the intended primary `type="submit"` action
