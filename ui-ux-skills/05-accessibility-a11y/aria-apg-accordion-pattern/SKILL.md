---
name: aria-apg-accordion-pattern
title: "WAI-ARIA APG Accordion Pattern"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "WAI-ARIA Widgets"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA APG Accordion"]
tags: ["aria-accordion", "aria-expanded", "headings", "apg"]
---

# WAI-ARIA APG Accordion Pattern

> **Domain**: Accessibility (a11y) / WAI-ARIA Widgets · **Difficulty**: Foundational

## Summary

Wrap accordion toggle `<button aria-expanded aria-controls>` inside appropriate heading levels (`<h3><button>...</button></h3>`) so screen readers discover sections in heading lists.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Accordion
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/accordion/
- **Tags**: aria-accordion, aria-expanded, headings, apg

## Implementation Pattern

```html
<h3>
  <button type="button" aria-expanded="false" aria-controls="acc-1" id="acc-btn-1">
    Security &amp; Hygiene Rules
  </button>
</h3>
<div id="acc-1" role="region" aria-labelledby="acc-btn-1" hidden>...</div>
```

## Common Pitfalls to Avoid

- Nesting `<h3>` inside `<button>` is invalid HTML—ALWAYS put `<button>` inside `<h3>`
- Forgetting `hidden` on collapsed panels leaves hidden links tabbable

## Verification Checklist

- [ ] Heading wraps `<button type="button" aria-expanded=... aria-controls=...>`
- [ ] Collapsed panels use `hidden` or `inert` so focus never enters hidden content
