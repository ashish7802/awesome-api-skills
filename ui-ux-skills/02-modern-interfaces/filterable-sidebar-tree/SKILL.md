---
name: filterable-sidebar-tree
title: "Documentation & File Explorer Sidebar Tree"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Navigation Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA Treeview / Disclosure"]
tags: ["tree-view", "docs-sidebar", "navigation", "hierarchy"]
---

# Documentation & File Explorer Sidebar Tree

> **Domain**: Modern Interfaces / Navigation Patterns · **Difficulty**: Intermediate

## Summary

Build collapsible documentation/file hierarchies with active item highlight, auto-expanded ancestor groups, and instant tree filtering.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Treeview / Disclosure
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/treeview/
- **Tags**: tree-view, docs-sidebar, navigation, hierarchy

## Implementation Pattern

```html
<nav aria-label="Documentation sections">
  <details open>
    <summary class="cursor-pointer font-semibold text-sm text-white">Guides</summary>
    <ul class="mt-1 ml-3 border-l border-slate-800 pl-3 space-y-1 text-sm">
      <li><a href="#spec" aria-current="page" class="text-sky-400">SKILL.md Spec</a></li>
    </ul>
  </details>
</nav>
```

## Common Pitfalls to Avoid

- Using heavy `role="tree"` when a simple nested `<details>` + `<a>` disclosure navigation is simpler and better supported on web docs
- Collapsing the user’s currently active section after route changes

## Verification Checklist

- [ ] Active page link marks `aria-current="page"` and automatically expands its parent group
- [ ] Sticky sidebar scrolls independently without hijacking main document scroll
