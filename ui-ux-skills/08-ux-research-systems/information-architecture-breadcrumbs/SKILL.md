---
name: information-architecture-breadcrumbs
title: "Hierarchical Wayfinding with Accessible Breadcrumbs"
domain: 08-ux-research-systems
domainLabel: "UX Research & Systems"
subdomain: "Information Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA APG Breadcrumb Pattern", "NN/g Breadcrumbs"]
tags: ["breadcrumbs", "wayfinding", "aria-current", "hierarchy"]
---

# Hierarchical Wayfinding with Accessible Breadcrumbs

> **Domain**: UX Research & Systems / Information Architecture · **Difficulty**: Foundational

## Summary

Provide semantic `<nav aria-label="Breadcrumb"><ol>` trails on deep 3+ level hierarchies (Catalog → Domain → Subdomain → Skill) with `aria-current="page"` on the current item so users can jump up levels in one click.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Breadcrumb Pattern, NN/g Breadcrumbs
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/
- **Tags**: breadcrumbs, wayfinding, aria-current, hierarchy

## Implementation Pattern

```html
<nav aria-label="Breadcrumb">
  <ol class="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
    <li><a href="#uiux" class="hover:text-sky-400">UI/UX Skills</a></li>
    <li aria-hidden="true">/</li>
    <li><a href="#accessibility" class="hover:text-sky-400">Accessibility</a></li>
    <li aria-hidden="true">/</li>
    <li aria-current="page" class="text-slate-100 font-medium">Focus Visible</li>
  </ol>
</nav>
```

## Common Pitfalls to Avoid

- Making the slash `/` or chevron separator audible to screen readers—always mark visual separators `aria-hidden="true"`
- Using breadcrumbs to replace primary top-level navigation instead of complementing it

## Verification Checklist

- [ ] Uses `<nav aria-label="Breadcrumb">` with ordered `<ol>` and `aria-current="page"`
- [ ] Hides decorative `/` separators from assistive tech via `aria-hidden="true"`
