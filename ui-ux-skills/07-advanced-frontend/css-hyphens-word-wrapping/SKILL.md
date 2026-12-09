---
name: css-hyphens-word-wrapping
title: "Clean Narrow-Column Text Wrapping (`overflow-wrap` & `hyphens`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Typography Engineering"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Text Module Level 3"]
tags: ["overflow-wrap", "hyphens", "word-break", "long-strings"]
---

# Clean Narrow-Column Text Wrapping (`overflow-wrap` & `hyphens`)

> **Domain**: Advanced Frontend / Typography Engineering · **Difficulty**: Foundational

## Summary

Prevent long URLs, UUIDs, and compound identifiers from blowing out card widths using `overflow-wrap: anywhere` on technical strings and `lang`-aware `hyphens: auto` on narrow prose columns.

## Authoritative Standards & Reference

- **Standards**: CSS Text Module Level 3
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap
- **Tags**: overflow-wrap, hyphens, word-break, long-strings

## Implementation Pattern

```css
.code-token, .url-cell {
  overflow-wrap: anywhere;
}
.narrow-editorial[lang] {
  hyphens: auto;
  hyphenate-limit-chars: 7 3 3;
}
```

## Common Pitfalls to Avoid

- Using `word-break: break-all` on English prose chops ordinary words mid-syllable (`trans-` becomes `tr` / `ans`)
- Setting `hyphens: auto` without a valid `lang="en"` attribute on `<html>` silently disables browser hyphenation dictionaries

## Verification Checklist

- [ ] Declares `<html lang="...">` so hyphenation and screen-reader pronunciation work accurately
- [ ] Uses `overflow-wrap: anywhere` on URLs/hashes/keys instead of `break-all` on prose
