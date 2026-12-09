---
name: intl-formatters-locale-aware-ui
title: "Zero-Bundle-Cost Locale Formatting with `Intl` APIs"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Internationalization"
difficulty: Foundational
version: "1.0.0"
standards: ["ECMA-402 Internationalization API"]
tags: ["intl", "i18n", "formatting", "zero-dependency"]
---

# Zero-Bundle-Cost Locale Formatting with `Intl` APIs

> **Domain**: Advanced Frontend / Internationalization · **Difficulty**: Foundational

## Summary

Format currency, compact KPIs (`1.2K`), dates, relative timestamps (`3 hours ago`), and comma-separated lists natively with `Intl.NumberFormat`, `Intl.DateTimeFormat`, `Intl.RelativeTimeFormat`, and `Intl.ListFormat`.

## Authoritative Standards & Reference

- **Standards**: ECMA-402 Internationalization API
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl
- **Tags**: intl, i18n, formatting, zero-dependency

## Implementation Pattern

```ts
const compactFmt = new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 });
const listFmt = new Intl.ListFormat(undefined, { style: 'short', type: 'conjunction' });
export const formatCount = (n: number) => compactFmt.format(n);
export const formatList = (items: string[]) => listFmt.format(items);
```

## Common Pitfalls to Avoid

- Instantiating `new Intl.NumberFormat()` inside a `.map()` loop over 500 rows wastes CPU—hoist or memoize formatter instances outside render loops
- Hardcoding `"$" + amount.toFixed(2)` breaks non-USD currencies, negative sign placement, and locale decimal separators

## Verification Checklist

- [ ] Reuses hoisted or cached `Intl.*` formatter instances for high-frequency lists
- [ ] Avoids shipping heavy 50KB+ date/number formatting libraries when native `Intl` suffices
