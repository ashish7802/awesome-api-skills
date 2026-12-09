---
name: css-accent-outline-offset-focus
title: "Two-Tone Accessible Focus Halos (`outline-offset` + `box-shadow`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Architecture"
difficulty: Foundational
version: "1.0.0"
standards: ["WCAG 2.2 SC 2.4.13 Focus Appearance"]
tags: ["outline-offset", "focus-ring", "wcag-2-2", "dual-contrast"]
---

# Two-Tone Accessible Focus Halos (`outline-offset` + `box-shadow`)

> **Domain**: Advanced Frontend / Modern CSS Architecture · **Difficulty**: Foundational

## Summary

Guarantee focus rings remain unmistakably visible on BOTH dark and light surfaces—including photographic cards and colored buttons—by pairing a dark inner gap with a bright outer `outline` via `outline-offset: 2px`.

## Authoritative Standards & Reference

- **Standards**: WCAG 2.2 SC 2.4.13 Focus Appearance
- **Reference**: https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
- **Tags**: outline-offset, focus-ring, wcag-2-2, dual-contrast

## Implementation Pattern

```css
.interactive-control:focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px #090d16;
}
```

## Common Pitfalls to Avoid

- Drawing a blue focus outline flush (`outline-offset: 0`) against a blue primary button makes focus nearly invisible
- Using `overflow: hidden` on a button’s tight parent container clips outer `outline-offset` rings

## Verification Checklist

- [ ] Focus ring stays clearly visible over both dark slate cards and bright sky-blue CTA buttons
- [ ] Parent containers leave `>= 4px` breathing room so focus rings are never clipped
