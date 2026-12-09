---
name: consistent-icon-text-pairing
title: "Icon + Label Pairing for Unambiguous Controls"
domain: 01-design-principles
domainLabel: "Design Principles"
subdomain: "Interaction Principles"
difficulty: Foundational
version: "1.0.0"
standards: ["NN/g Icon Usability", "WCAG 2.2"]
tags: ["icons", "labels", "usability", "discoverability"]
---

# Icon + Label Pairing for Unambiguous Controls

> **Domain**: Design Principles / Interaction Principles · **Difficulty**: Foundational

## Summary

Pair icons with short visible text labels in primary navigation and toolbars—use icon-only buttons strictly for universally recognized controls (Close, Search) with `aria-label`.

## Authoritative Standards & Reference

- **Standards**: NN/g Icon Usability, WCAG 2.2
- **Reference**: https://www.nngroup.com/articles/icon-usability/
- **Tags**: icons, labels, usability, discoverability

## Implementation Pattern

```html
<button type="button" class="inline-flex items-center gap-2 whitespace-nowrap">
  <svg aria-hidden="true" width="16" height="16">...</svg>
  <span>Export CSV</span>
</button>
```

## Common Pitfalls to Avoid

- Using abstract unlabeled icons for domain actions ("Sync", "Graph", "Playground") forces trial-and-error hovering
- Omitting `aria-label` on icon-only Close (`×`) buttons renders them nameless to screen readers

## Verification Checklist

- [ ] Primary nav items and toolbar buttons display visible labels alongside icons
- [ ] Every icon-only button has an explicit `aria-label` and tooltip
