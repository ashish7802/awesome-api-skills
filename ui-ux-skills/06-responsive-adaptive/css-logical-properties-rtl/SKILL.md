---
name: css-logical-properties-rtl
title: "CSS Logical Properties (`inline-start`, `margin-block`) for RTL/i18n"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Internationalization & RTL"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Logical Properties Level 1"]
tags: ["logical-properties", "rtl", "i18n", "dir-rtl"]
---

# CSS Logical Properties (`inline-start`, `margin-block`) for RTL/i18n

> **Domain**: Responsive & Adaptive / Internationalization & RTL · **Difficulty**: Intermediate

## Summary

Write layout spacing, borders, and alignment with logical properties (`padding-inline`, `margin-block-end`, `inset-inline-start`, `text-align: start`) so Arabic, Hebrew, and Persian RTL views mirror automatically.

## Authoritative Standards & Reference

- **Standards**: CSS Logical Properties Level 1
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values
- **Tags**: logical-properties, rtl, i18n, dir-rtl

## Implementation Pattern

```css
.callout {
  border-inline-start: 4px solid var(--accent);
  padding-inline: 1rem;
  padding-block: 0.75rem;
  text-align: start;
}
```

## Common Pitfalls to Avoid

- Hardcoding `margin-left`, `border-left`, and `text-align: left` forces brittle `[dir="rtl"]` override duplication across hundreds of rules
- Mirroring non-directional icons like clocks, checkmarks, or media play buttons—only mirror directional arrows/chevrons (`:dir(rtl)`)!

## Verification Checklist

- [ ] Padding, borders, and absolute offsets use logical properties (`ps-*`, `pe-*`, `ms-*`, `start-*`)
- [ ] Directional arrows flip cleanly under `[dir="rtl"]` while checkmarks/clocks stay unflipped
