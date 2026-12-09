---
name: semantic-html5-landmarks
title: "Semantic HTML5 Document Landmarks (`header`, `nav`, `main`, `aside`, `footer`)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Semantic HTML"
difficulty: Foundational
version: "1.0.0"
standards: ["HTML Living Standard", "WCAG 2.2 SC 1.3.1", "WAI-ARIA Landmarks"]
tags: ["landmarks", "semantic-html", "main", "nav"]
---

# Semantic HTML5 Document Landmarks (`header`, `nav`, `main`, `aside`, `footer`)

> **Domain**: Accessibility (a11y) / Semantic HTML · **Difficulty**: Foundational

## Summary

Structure every page with native landmark elements so screen reader users jump instantaneously across navigation, main content, complementary panels, and footer.

## Authoritative Standards & Reference

- **Standards**: HTML Living Standard, WCAG 2.2 SC 1.3.1, WAI-ARIA Landmarks
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/
- **Tags**: landmarks, semantic-html, main, nav

## Implementation Pattern

```html
<header><nav aria-label="Primary">...</nav></header>
<main id="main-content">
  <article>...</article>
  <aside aria-label="Related guides">...</aside>
</main>
<footer>...</footer>
```

## Common Pitfalls to Avoid

- Having two `<nav>` landmarks without unique `aria-label` attributes makes screen readers announce two indistinguishable "navigation" regions
- Placing multiple visible `<main>` landmarks on a single page breaks landmark navigation

## Verification Checklist

- [ ] Page contains exactly one visible `<main>` landmark
- [ ] Multiple `<nav>` or `<aside>` regions carry concise unique `aria-label` names (omitting the redundant word "navigation")
