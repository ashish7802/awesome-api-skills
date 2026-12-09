---
name: i18n-text-expansion-resilience
title: "Localization Text Expansion Buffer (+35% Button/Nav Resilience)"
domain: 06-responsive-adaptive
domainLabel: "Responsive & Adaptive"
subdomain: "Internationalization & RTL"
difficulty: Intermediate
version: "1.0.0"
standards: ["W3C Internationalization (i18n)"]
tags: ["i18n", "localization", "text-expansion", "resilience"]
---

# Localization Text Expansion Buffer (+35% Button/Nav Resilience)

> **Domain**: Responsive & Adaptive / Internationalization & RTL · **Difficulty**: Intermediate

## Summary

Design buttons, tabs, and KPI labels to absorb 30–40% longer translated strings (e.g., German, Finnish, French) without overflowing fixed widths or colliding with adjacent icons.

## Authoritative Standards & Reference

- **Standards**: W3C Internationalization (i18n)
- **Reference**: https://www.w3.org/International/articles/article-text-size
- **Tags**: i18n, localization, text-expansion, resilience

## Implementation Pattern

```css
.i18n-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.5rem;
  padding: 0.5rem 1rem;
  width: fit-content; /* Never hardcode tight fixed pixel widths on text buttons */
  max-width: 100%;
}
```

## Common Pitfalls to Avoid

- Hardcoding `width: 96px` on an English `"Save"` button breaks immediately when translated to German `"Speichern"` or French `"Enregistrer"`
- Concatenating localized sentences in JS (`"Showing " + n + " items"`) breaks word-order grammar in other languages—use `Intl` / ICU message templates

## Verification Checklist

- [ ] Buttons size intrinsically via padding + `fit-content` rather than fixed pixel widths
- [ ] Numbers, currencies, and dates format via `Intl.NumberFormat` and `Intl.DateTimeFormat`
