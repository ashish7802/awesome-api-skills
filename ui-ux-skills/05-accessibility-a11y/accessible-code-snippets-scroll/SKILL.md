---
name: accessible-code-snippets-scroll
title: "Keyboard-Scrollable Code Blocks & Copy Context"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Accessible Forms"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.1.1 Keyboard"]
tags: ["code-blocks", "scroll-region", "keyboard", "a11y"]
---

# Keyboard-Scrollable Code Blocks & Copy Context

> **Domain**: Accessibility (a11y) / Accessible Forms · **Difficulty**: Foundational

## Summary

Make horizontally scrollable `<pre>` code blocks keyboard-focusable (`tabIndex={0}`) with a concise `aria-label` so keyboard users can scroll long lines via Left/Right arrows.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.1.1 Keyboard
- **Reference**: https://dequeuniversity.com/rules/axe/4.10/scrollable-region-focusable
- **Tags**: code-blocks, scroll-region, keyboard, a11y

## Implementation Pattern

```html
<pre tabindex="0" role="region" aria-label="TypeScript example code" class="overflow-x-auto p-4 font-mono text-xs">
  <code>const client = new Stripe(process.env.STRIPE_SECRET_KEY!);</code>
</pre>
```

## Common Pitfalls to Avoid

- Overflowing `<pre>` boxes without `tabindex="0"` trigger `scrollable-region-focusable` violations in axe-core
- Putting 10 identical buttons labeled simply `"Copy"` on one page without context (`aria-label="Copy example.ts"`)

## Verification Checklist

- [ ] Scrollable `<pre>` blocks accept focus via `tabIndex={0}` with a clear focus ring
- [ ] Multiple Copy buttons on one screen include distinct `aria-label` identifying what they copy
