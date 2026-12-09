---
name: multi-panel-focus-landmarks
title: "Skip-to-Content & Landmark Jump Shortcuts"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Keyboard UX"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.4.1 Bypass Blocks"]
tags: ["skip-link", "keyboard", "landmarks", "wcag-2-4-1"]
---

# Skip-to-Content & Landmark Jump Shortcuts

> **Domain**: Interactions & Micro-UX / Keyboard UX · **Difficulty**: Foundational

## Summary

Place a visually hidden "Skip to main content" link as the first focusable element in `<body>` that slides crisply into view on `:focus-visible`.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.4.1 Bypass Blocks
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html
- **Tags**: skip-link, keyboard, landmarks, wcag-2-4-1

## Implementation Pattern

```html
<a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-white">
  Skip to main content
</a>
<main id="main-content" tabindex="-1">...</main>
```

## Common Pitfalls to Avoid

- Forgetting `tabindex="-1"` on `<main id="main-content">` prevents older browsers from moving sequential keyboard focus cleanly into the main landmark
- Hiding the skip link with `display: none` makes it unreachable by Tab

## Verification Checklist

- [ ] First Tab press on page load reveals a high-contrast Skip to main content button
- [ ] Pressing Enter jumps focus directly past navigation into `<main>`
