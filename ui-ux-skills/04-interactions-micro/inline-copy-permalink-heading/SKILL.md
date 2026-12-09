---
name: inline-copy-permalink-heading
title: "Heading Deep-Link Permalink Copy on Hover/Focus"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Productivity UX"
difficulty: Foundational
version: "1.0.0"
standards: ["Documentation UX", "WCAG 2.2"]
tags: ["permalink", "headings", "anchor-links", "docs"]
---

# Heading Deep-Link Permalink Copy on Hover/Focus

> **Domain**: Interactions & Micro-UX / Productivity UX · **Difficulty**: Foundational

## Summary

Attach a subtle `#` link button beside documentation headings that reveals on hover/focus and copies the canonical section URL with confirmation.

## Authoritative Standards & Reference

- **Standards**: Documentation UX, WCAG 2.2
- **Reference**: https://amberwilson.co.uk/blog/are-your-anchor-links-accessible/
- **Tags**: permalink, headings, anchor-links, docs

## Implementation Pattern

```html
<div class="group flex items-center gap-2">
  <h2 id="webhook-signing" class="text-xl font-bold text-white">Webhook Signing</h2>
  <a href="#webhook-signing" aria-label="Link to Webhook Signing section"
    class="opacity-0 group-hover:opacity-100 focus:opacity-100 text-slate-400 hover:text-sky-400">#</a>
</div>
```

## Common Pitfalls to Avoid

- Nesting an unlabeled `<a href="#...">#</a>` inside `<h2>` causes screen readers to read "Heading level 2 Webhook Signing number sign"
- Hiding the `#` anchor permanently from keyboard focus

## Verification Checklist

- [ ] Places permalink anchor cleanly as a sibling or with an explicit `aria-label`
- [ ] Visible on both `:hover` and `:focus`
