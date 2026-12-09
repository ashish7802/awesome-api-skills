---
name: print-stylesheet-design
title: "Clean Print Stylesheet (`@media print`) UI"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Document & Export UI"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Paged Media Module"]
tags: ["print", "media-print", "invoices", "reports"]
---

# Clean Print Stylesheet (`@media print`) UI

> **Domain**: Modern Interfaces / Document & Export UI · **Difficulty**: Intermediate

## Summary

Strip interactive chrome (navbars, sidebars, filter controls), force high-contrast ink on white paper, and prevent awkward mid-card page splits.

## Authoritative Standards & Reference

- **Standards**: CSS Paged Media Module
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Printing
- **Tags**: print, media-print, invoices, reports

## Implementation Pattern

```css
@media print {
  header, nav, footer, .no-print { display: none !important; }
  body { background: #fff !important; color: #000 !important; font-size: 11pt; }
  article, tr { break-inside: avoid; }
  a[href^="http"]::after { content: " (" attr(href) ")"; font-size: 9pt; }
}
```

## Common Pitfalls to Avoid

- Printing dark-mode apps with white text on suppressed backgrounds produces blank invisible pages
- Allowing invoice summary rows or code cards to slice cleanly in half across page breaks

## Verification Checklist

- [ ] Nav bars, drawers, and interactive action toolbars hide cleanly in print preview
- [ ] Cards and table rows use `break-inside: avoid` and high-contrast dark ink
