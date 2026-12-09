---
name: accessible-star-rating-input
title: "Accessible Star Rating Input (`radiogroup` + Native Radios)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Accessible Forms"
difficulty: Foundational
version: "1.0.0"
standards: ["HTML Radio Inputs", "WCAG 2.2"]
tags: ["rating", "stars", "radiogroup", "forms"]
---

# Accessible Star Rating Input (`radiogroup` + Native Radios)

> **Domain**: Accessibility (a11y) / Accessible Forms · **Difficulty**: Foundational

## Summary

Build interactive ratings using a `<fieldset>` of native radio inputs ("1 star" through "5 stars") so keyboard arrows, screen readers, and form submission work natively.

## Authoritative Standards & Reference

- **Standards**: HTML Radio Inputs, WCAG 2.2
- **Reference**: https://www.w3.org/WAI/tutorials/forms/grouping/
- **Tags**: rating, stars, radiogroup, forms

## Implementation Pattern

```html
<fieldset class="flex items-center gap-1">
  <legend class="sr-only">Rate this skill</legend>
  <label><input type="radio" name="rating" value="1" class="sr-only" /><span aria-hidden="true">★</span><span class="sr-only">1 star</span></label>
  <label><input type="radio" name="rating" value="5" class="sr-only" /><span aria-hidden="true">★</span><span class="sr-only">5 stars</span></label>
</fieldset>
```

## Common Pitfalls to Avoid

- Building star ratings out of 5 `<svg onClick>` icons completely locks out keyboard and screen reader users
- Displaying read-only star glyphs `"★★★★☆"` without `aria-label="Rated 4 out of 5 stars"` makes screen readers read "black star black star black star black star white star"

## Verification Checklist

- [ ] Read-only ratings hide star glyphs (`aria-hidden="true"`) behind a clean `aria-label="4.5 out of 5 stars"`
- [ ] Interactive ratings use native radio inputs with `:focus-within` visible ring
