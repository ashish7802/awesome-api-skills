---
name: css-prefers-contrast-more
title: "Enhanced Contrast Theme Support (`prefers-contrast: more`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern CSS Color"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Media Queries Level 5", "WCAG 2.2 AAA SC 1.4.6"]
tags: ["prefers-contrast", "aaa-contrast", "accessibility", "tokens"]
---

# Enhanced Contrast Theme Support (`prefers-contrast: more`)

> **Domain**: Advanced Frontend / Modern CSS Color · **Difficulty**: Intermediate

## Summary

Respond automatically to macOS/iOS/Windows "Increase Contrast" OS settings via `@media (prefers-contrast: more)` by raising subtle border opacity, darkening muted backgrounds, and bumping secondary text toward AAA 7:1 contrast.

## Authoritative Standards & Reference

- **Standards**: CSS Media Queries Level 5, WCAG 2.2 AAA SC 1.4.6
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast
- **Tags**: prefers-contrast, aaa-contrast, accessibility, tokens

## Implementation Pattern

```css
:root {
  --border-subtle: #1e293b;
  --text-muted: #94a3b8;
}
@media (prefers-contrast: more) {
  :root {
    --border-subtle: #64748b;
    --text-muted: #e2e8f0;
  }
}
```

## Common Pitfalls to Avoid

- Relying on whisper-thin `border-white/5` dividers leaves cards visually indistinguishable for users with low vision or bright glare
- Hardcoding hex values directly on every component instead of semantic CSS variables prevents global contrast escalation

## Verification Checklist

- [ ] Border and muted-text tokens escalate cleanly under `@media (prefers-contrast: more)`
- [ ] Removes translucent glass blur in `prefers-contrast: more` mode in favor of crisp opaque surfaces
