---
name: responsive-print-stylesheet-engineering
title: "Clean Print & Save-to-PDF Stylesheet (`@media print`)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Display Adaptation"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Paged Media Module Level 3"]
tags: ["print-css", "media-print", "paged-media", "pdf"]
---

# Clean Print & Save-to-PDF Stylesheet (`@media print`)

> **Domain**: Responsive & Adaptive / Display Adaptation · **Difficulty**: Intermediate

## Summary

Provide a crisp `@media print` stylesheet for invoices, documentation, and reports that strips navigation chrome, switches to high-contrast ink-friendly monochrome, and prevents awkward page breaks inside tables or callouts.

## Authoritative Standards & Reference

- **Standards**: CSS Paged Media Module Level 3
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Printing
- **Tags**: print-css, media-print, paged-media, pdf

## Implementation Pattern

```css
@media print {
  header, nav, footer, .no-print { display: none !important; }
  body { background: #fff !important; color: #000 !important; font-size: 11pt; }
  pre, blockquote, tr { break-inside: avoid; }
  h2, h3 { break-after: avoid; }
}
```

## Common Pitfalls to Avoid

- Leaving dark-mode backgrounds active in print wastes ink or renders light-gray text invisible on white paper when browsers strip background colors
- Allowing `<h2>` headings to orphan at the bottom of a printed page

## Verification Checklist

- [ ] Hides interactive toolbars, navbars, and modals during print preview
- [ ] Forces high-contrast dark-on-white typography and `break-after: avoid` on headings
