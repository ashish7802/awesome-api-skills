---
name: heading-hierarchy-outline
title: "Logical Heading Outline (`h1` → `h6`) Without Skipped Levels"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Semantic HTML"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 1.3.1", "WCAG 2.2 SC 2.4.6"]
tags: ["headings", "h1", "outline", "screen-readers"]
---

# Logical Heading Outline (`h1` → `h6`) Without Skipped Levels

> **Domain**: Accessibility (a11y) / Semantic HTML · **Difficulty**: Foundational

## Summary

Use a single clear `<h1>` for page title and nest `<h2>` → `<h3>` strictly by semantic outline rather than visual font size so assistive tech heading navigation works reliably.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 1.3.1, WCAG 2.2 SC 2.4.6
- **Reference**: https://www.w3.org/WAI/tutorials/page-structure/headings/
- **Tags**: headings, h1, outline, screen-readers

## Implementation Pattern

```html
<main>
  <h1 class="text-3xl font-extrabold">UI/UX Skills Directory</h1>
  <section>
    <h2 class="text-xl font-bold">Accessibility</h2>
    <h3 class="text-base font-semibold">WCAG 2.2 Contrast</h3>
  </section>
</main>
```

## Common Pitfalls to Avoid

- Picking `<h4>` instead of `<h2>` solely because `<h4>` looks smaller in default styling—control visual size with utility classes, not heading level
- Using `<h1>` for the tiny navbar brand logo on every sub-page instead of the actual page heading

## Verification Checklist

- [ ] One primary `<h1>` names the current view/page cleanly
- [ ] No heading levels are skipped (`h1` directly to `h4`)
