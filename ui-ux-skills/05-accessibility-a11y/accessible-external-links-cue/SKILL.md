---
name: accessible-external-links-cue
title: "Clear New-Tab External Link Security & Screen-Reader Cues"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Semantic HTML"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 3.2.5", "Web Security"]
tags: ["external-links", "noopener", "target-blank", "a11y"]
---

# Clear New-Tab External Link Security & Screen-Reader Cues

> **Domain**: Accessibility (a11y) / Semantic HTML · **Difficulty**: Foundational

## Summary

Always pair `target="_blank"` with `rel="noopener noreferrer"` and include a subtle external-link icon plus `(opens in a new tab)` screen-reader context.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 3.2.5, Web Security
- **Reference**: https://www.w3.org/WAI/WCAG22/Techniques/general/G200
- **Tags**: external-links, noopener, target-blank, a11y

## Implementation Pattern

```html
<a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1">
  <span>WCAG 2.2 Specification</span>
  <span class="sr-only">(opens in a new tab)</span>
  <svg aria-hidden="true" width="12" height="12">...</svg>
</a>
```

## Common Pitfalls to Avoid

- Opening internal navigation links in new tabs unexpectedly breaks the browser Back button
- Using `target="_blank"` without notifying screen reader users that context is switching to a new tab

## Verification Checklist

- [ ] External `target="_blank"` links include `rel="noopener noreferrer"`
- [ ] Provides both visual external-arrow icon and `.sr-only` new-tab hint
