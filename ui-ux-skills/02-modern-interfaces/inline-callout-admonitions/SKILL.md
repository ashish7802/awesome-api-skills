---
name: inline-callout-admonitions
title: "Semantic Documentation Callouts (Note, Tip, Warning, Danger)"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Document & Export UI"
difficulty: Foundational
version: "1.0.0"
standards: ["Technical Documentation UX"]
tags: ["callout", "admonition", "warning", "docs"]
---

# Semantic Documentation Callouts (Note, Tip, Warning, Danger)

> **Domain**: Modern Interfaces / Document & Export UI · **Difficulty**: Foundational

## Summary

Frame critical technical caveats in left-accented callout blocks combining an unmistakable icon, explicit severity heading, and tinted surface.

## Authoritative Standards & Reference

- **Standards**: Technical Documentation UX
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
- **Tags**: callout, admonition, warning, docs

## Implementation Pattern

```html
<aside aria-label="Warning" class="rounded-xl border-l-4 border-amber-400 bg-amber-500/10 p-4 text-sm text-amber-100">
  <p class="font-semibold text-amber-300">Warning: Raw Request Body Required</p>
  <p class="mt-1 text-slate-300">Parse webhook signatures before applying JSON body middleware.</p>
</aside>
```

## Common Pitfalls to Avoid

- Wrapping every normal paragraph in callout boxes numbs readers to real security warnings
- Using only a left border color without a bold severity title ("Warning:", "Tip:")

## Verification Checklist

- [ ] Every callout has an explicit text label ("Note", "Warning", "Danger") alongside color and icon
- [ ] Text contrast inside tinted surfaces exceeds 4.5:1
