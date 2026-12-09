---
name: breadcrumb-truncation
title: "Accessible Breadcrumb Trail with Middle Truncation"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Navigation Patterns"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA APG Breadcrumb"]
tags: ["breadcrumbs", "navigation", "hierarchy", "truncation"]
---

# Accessible Breadcrumb Trail with Middle Truncation

> **Domain**: Modern Interfaces / Navigation Patterns · **Difficulty**: Foundational

## Summary

Show hierarchical location inside deep trees using `<nav aria-label="Breadcrumb">` and `<ol>`, collapsing deep middle ancestors cleanly on narrow screens.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Breadcrumb
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/
- **Tags**: breadcrumbs, navigation, hierarchy, truncation

## Implementation Pattern

```html
<nav aria-label="Breadcrumb">
  <ol class="flex items-center gap-2 text-xs text-slate-400">
    <li><a href="/ui-ux-skills" class="hover:text-white">UI/UX Skills</a></li>
    <li aria-hidden="true">/</li>
    <li><a href="/ui-ux-skills/05-accessibility-a11y" class="hover:text-white">Accessibility</a></li>
    <li aria-hidden="true">/</li>
    <li aria-current="page" class="text-white font-medium">Focus Trapping</li>
  </ol>
</nav>
```

## Common Pitfalls to Avoid

- Leaving `/` separators exposed to screen readers so they announce "slash" between every item—always mark separators `aria-hidden="true"`
- Making the current page item a clickable link that reloads the same screen

## Verification Checklist

- [ ] Wrapped in `<nav aria-label="Breadcrumb">` with an `<ol>` list
- [ ] Current page carries `aria-current="page"`
