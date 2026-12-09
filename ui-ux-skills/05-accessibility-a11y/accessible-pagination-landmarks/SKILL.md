---
name: accessible-pagination-landmarks
title: "Accessible Pagination Landmark (`<nav aria-label=\"Pagination\">`)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Semantic HTML"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA Landmarks", "a11y-style-guide"]
tags: ["pagination-a11y", "aria-current", "navigation"]
---

# Accessible Pagination Landmark (`<nav aria-label="Pagination">`)

> **Domain**: Accessibility (a11y) / Semantic HTML · **Difficulty**: Foundational

## Summary

Wrap pagination controls in `<nav aria-label="Pagination">`, mark the active page with `aria-current="page"`, and give Prev/Next buttons explicit text or `aria-label`.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Landmarks, a11y-style-guide
- **Reference**: https://www.a11ymatters.com/pattern/pagination/
- **Tags**: pagination-a11y, aria-current, navigation

## Implementation Pattern

```html
<nav aria-label="Pagination" class="flex items-center gap-1">
  <button type="button" aria-label="Previous page" disabled>← Prev</button>
  <button type="button" aria-current="page" aria-label="Page 1, current page">1</button>
  <button type="button" aria-label="Go to page 2">2</button>
  <button type="button" aria-label="Next page">Next →</button>
</nav>
```

## Common Pitfalls to Avoid

- Rendering bare `‹` and `›` chevron buttons with no `aria-label` makes them read as "single left-pointing angle quotation mark"
- Using `aria-label="1"` instead of `"Page 1"` gives ambiguous context in screen reader button lists

## Verification Checklist

- [ ] Active page button sets `aria-current="page"`
- [ ] Disabled Prev/Next controls cleanly indicate boundary state
