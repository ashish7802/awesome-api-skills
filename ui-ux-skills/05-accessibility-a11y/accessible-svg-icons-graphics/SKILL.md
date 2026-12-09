---
name: accessible-svg-icons-graphics
title: "Accessible SVG Discipline (`aria-hidden` vs `role=\"img\"`)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Media & Graphics"
difficulty: Foundational
version: "1.0.0"
standards: ["SVG Accessibility API Mappings"]
tags: ["svg-a11y", "aria-hidden", "role-img", "icons"]
---

# Accessible SVG Discipline (`aria-hidden` vs `role="img"`)

> **Domain**: Accessibility (a11y) / Media & Graphics · **Difficulty**: Foundational

## Summary

Mark decorative or label-accompanied SVG icons `aria-hidden="true" focusable="false"`, and give standalone meaningful SVGs `role="img"` + `aria-label` (or `<title>`).

## Authoritative Standards & Reference

- **Standards**: SVG Accessibility API Mappings
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/img_role
- **Tags**: svg-a11y, aria-hidden, role-img, icons

## Implementation Pattern

```html
<!-- Decorative icon inside a labeled button -->
<button type="button"><svg aria-hidden="true" focusable="false">...</svg><span>Search</span></button>
<!-- Meaningful standalone graphic -->
<svg role="img" aria-label="Awesome API Skills logo" viewBox="0 0 24 24">...</svg>
```

## Common Pitfalls to Avoid

- Leaving decorative SVGs without `aria-hidden="true"` causes some screen readers to announce "graphic" or inner `<title>` clutter alongside button text
- Putting `aria-label` on an `<svg>` without `role="img"` is ignored by several browser/screen-reader combinations

## Verification Checklist

- [ ] All decorative icons carry `aria-hidden="true"`
- [ ] Standalone semantic icons/logos declare `role="img"` and concise `aria-label`
