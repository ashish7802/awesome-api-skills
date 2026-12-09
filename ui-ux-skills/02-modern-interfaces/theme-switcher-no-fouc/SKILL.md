---
name: theme-switcher-no-fouc
title: "Zero-FOUC Theme Switcher (Light / Dark / System)"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Visual Surface Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Color Scheme", "prefers-color-scheme"]
tags: ["dark-mode", "theme-switcher", "fouc", "color-scheme"]
---

# Zero-FOUC Theme Switcher (Light / Dark / System)

> **Domain**: Modern Interfaces / Visual Surface Patterns · **Difficulty**: Intermediate

## Summary

Resolve stored or `prefers-color-scheme` theme synchronously in a tiny blocking `<head>` script before first paint to eliminate light/dark flash.

## Authoritative Standards & Reference

- **Standards**: CSS Color Scheme, prefers-color-scheme
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme
- **Tags**: dark-mode, theme-switcher, fouc, color-scheme

## Implementation Pattern

```html
<script>
  const saved = localStorage.getItem('theme');
  const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
</script>
```

## Common Pitfalls to Avoid

- Reading `localStorage` inside a React `useEffect` causes a bright white flash on every reload for dark-mode users
- Forgetting CSS `color-scheme: dark` leaves native scrollbars and `<select>` menus bright white on dark pages

## Verification Checklist

- [ ] Sets `color-scheme` alongside theme class/attribute before first paint
- [ ] Offers System, Light, and Dark choices and listens to OS `matchMedia` changes when set to System
