---
name: inline-avatar-account-menu
title: "Workspace Switcher & Account Menu Pattern"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Navigation Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA Menu Button APG"]
tags: ["account-menu", "workspace-switcher", "dropdown", "saas"]
---

# Workspace Switcher & Account Menu Pattern

> **Domain**: Modern Interfaces / Navigation Patterns · **Difficulty**: Intermediate

## Summary

Unify profile details, workspace switching, theme toggle, and Sign Out inside a clearly sectioned menu button anchored to the header edge.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Menu Button APG
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/
- **Tags**: account-menu, workspace-switcher, dropdown, saas

## Implementation Pattern

```html
<div role="menu" aria-label="Account menu" class="w-56 rounded-xl border border-slate-800 bg-slate-900 p-1.5 shadow-2xl">
  <div class="px-3 py-2 border-b border-slate-800 text-xs">
    <p class="font-semibold text-white truncate">Alex Rivera</p>
    <p class="text-slate-400 truncate">alex@acme.dev</p>
  </div>
  <button role="menuitem" type="button" class="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-slate-800">Settings</button>
  <button role="menuitem" type="button" class="w-full text-left px-3 py-2 text-sm rounded-lg text-rose-400 hover:bg-rose-500/10">Sign out</button>
</div>
```

## Common Pitfalls to Avoid

- Long email addresses overflowing the fixed 220px menu box without `truncate`
- Menu opening off the right edge of the viewport instead of right-aligning (`right-0`)

## Verification Checklist

- [ ] Separates destructive "Sign out" with a divider at the bottom
- [ ] Supports Escape dismissal and returns focus to the avatar button
