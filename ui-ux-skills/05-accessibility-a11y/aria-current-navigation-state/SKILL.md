---
name: aria-current-navigation-state
title: "Communicating Active Location with `aria-current`"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "WAI-ARIA Widgets"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA 1.2 aria-current"]
tags: ["aria-current", "navigation", "stepper", "breadcrumbs"]
---

# Communicating Active Location with `aria-current`

> **Domain**: Accessibility (a11y) / WAI-ARIA Widgets · **Difficulty**: Foundational

## Summary

Mark active navigation items with `aria-current="page"`, wizard steps with `aria-current="step"`, and TOC headings with `aria-current="location"`.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA 1.2 aria-current
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-current
- **Tags**: aria-current, navigation, stepper, breadcrumbs

## Implementation Pattern

```html
<nav aria-label="Primary">
  <a href="/catalog" aria-current="page" class="text-sky-400 font-semibold">API Skills</a>
  <a href="/ui-ux" class="text-slate-300">UI/UX Skills</a>
</nav>
```

## Common Pitfalls to Avoid

- Indicating the active tab solely through a blue CSS class gives screen reader users zero indication which page they are currently viewing
- Confusing `aria-selected` (for tabs/listbox options) with `aria-current="page"` (for navigation items)

## Verification Checklist

- [ ] Active navbar item sets `aria-current="page"`
- [ ] Active wizard step sets `aria-current="step"`
