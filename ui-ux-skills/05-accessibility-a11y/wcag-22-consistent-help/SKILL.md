---
name: wcag-22-consistent-help
title: "WCAG 2.2 Consistent Help Location"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Cognitive Accessibility"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 3.2.6 Consistent Help"]
tags: ["consistent-help", "wcag-3-2-6", "navigation", "docs"]
---

# WCAG 2.2 Consistent Help Location

> **Domain**: Accessibility (a11y) / Cognitive Accessibility · **Difficulty**: Foundational

## Summary

Keep Documentation, Support, and Help mechanisms in the same relative order and location across every page so users needing assistance always find them predictably.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 3.2.6 Consistent Help
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html
- **Tags**: consistent-help, wcag-3-2-6, navigation, docs

## Implementation Pattern

```html
<footer>
  <a href="/docs">Documentation</a>
  <a href="https://github.com/org/repo/issues">Report an issue</a>
</footer>
```

## Common Pitfalls to Avoid

- Moving Docs or Support links to totally different slots in header/footer across sub-views
- Hiding help links on mobile breakpoints where users often need them most

## Verification Checklist

- [ ] Docs/Help links appear in identical relative order across desktop and mobile navigation
- [ ] Accessible from every view including error states
