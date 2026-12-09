---
name: aria-apg-menu-menubar
title: "WAI-ARIA APG Action Menu Button Pattern"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "WAI-ARIA Widgets"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA APG Menu Button"]
tags: ["aria-menu", "menuitem", "dropdown", "apg"]
---

# WAI-ARIA APG Action Menu Button Pattern

> **Domain**: Accessibility (a11y) / WAI-ARIA Widgets · **Difficulty**: Intermediate

## Summary

Use `role="menu"` and `role="menuitem"` strictly for desktop-style action menus (Copy, Duplicate, Delete)—never for site navigation links—with ArrowUp/ArrowDown focus cycling.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Menu Button
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/
- **Tags**: aria-menu, menuitem, dropdown, apg

## Implementation Pattern

```html
<button type="button" id="act-btn" aria-haspopup="menu" aria-expanded="true" aria-controls="act-menu">Actions</button>
<ul id="act-menu" role="menu" aria-labelledby="act-btn">
  <li role="none"><button role="menuitem" type="button">Duplicate</button></li>
  <li role="none"><button role="menuitem" type="button">Archive</button></li>
</ul>
```

## Common Pitfalls to Avoid

- Putting `role="menu"` on a website’s main `<nav>` breaks standard screen reader link lists and expects complex arrow-key traversal
- Forgetting `role="none"` on `<li>` wrappers around `<button role="menuitem">` causes invalid ARIA parent-child ownership

## Verification Checklist

- [ ] Uses `role="menu"` strictly for action lists; uses disclosure links for site navigation
- [ ] ArrowDown/ArrowUp/Home/End/Escape work seamlessly and Tab closes the menu
