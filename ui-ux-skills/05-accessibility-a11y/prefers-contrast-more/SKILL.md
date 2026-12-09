---
name: prefers-contrast-more
title: "Enhanced Contrast Mode (`@media (prefers-contrast: more)`)"
domain: 05-accessibility-a11y
domainLabel: "Accessibility (a11y)"
subdomain: "Visual Accessibility"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Media Queries Level 5"]
tags: ["prefers-contrast", "high-contrast", "tokens", "a11y"]
---

# Enhanced Contrast Mode (`@media (prefers-contrast: more)`)

> **Domain**: Accessibility (a11y) / Visual Accessibility · **Difficulty**: Intermediate

## Summary

Boost border visibility, muted ink lightness, and link underlines automatically for users who enable OS Increase Contrast.

## Authoritative Standards & Reference

- **Standards**: CSS Media Queries Level 5
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast
- **Tags**: prefers-contrast, high-contrast, tokens, a11y

## Implementation Pattern

```css
@media (prefers-contrast: more) {
  :root {
    --text-muted: #e2e8f0;
    --border-subtle: #64748b;
  }
  a { text-decoration: underline; }
}
```

## Common Pitfalls to Avoid

- Relying on `prefers-contrast: more` as an excuse to ship unreadable <4.5:1 muted text in the default theme
- Ignoring muted placeholder and secondary caption colors in high-contrast overrides

## Verification Checklist

- [ ] Default theme already passes WCAG 2.2 AA; `prefers-contrast: more` elevates toward AAA clarity
- [ ] Subtle hairline borders strengthen clearly when higher contrast is requested
