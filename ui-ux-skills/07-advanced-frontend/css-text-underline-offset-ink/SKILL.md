---
name: css-text-underline-offset-ink
title: "Crisp Link Underlines (`text-underline-offset` & `text-decoration-skip-ink`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Typography Engineering"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Text Decoration Module Level 4"]
tags: ["text-underline-offset", "links", "typography", "readability"]
---

# Crisp Link Underlines (`text-underline-offset` & `text-decoration-skip-ink`)

> **Domain**: Advanced Frontend / Typography Engineering · **Difficulty**: Foundational

## Summary

Improve inline link readability by offsetting underlines cleanly below descenders (`text-underline-offset: 0.2em; text-decoration-thickness: 1.5px; text-decoration-skip-ink: auto`) instead of using brittle `border-bottom` hacks.

## Authoritative Standards & Reference

- **Standards**: CSS Text Decoration Module Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/text-underline-offset
- **Tags**: text-underline-offset, links, typography, readability

## Implementation Pattern

```css
.prose a {
  text-decoration-line: underline;
  text-decoration-thickness: 1.5px;
  text-underline-offset: 0.22em;
  text-decoration-skip-ink: auto;
}
```

## Common Pitfalls to Avoid

- Using `border-bottom` for inline link underlines breaks across multi-line wrapped links and slices straight through descenders (`g`, `j`, `p`, `y`)
- Removing underlines on body links completely without a 3:1 contrast difference against surrounding body text fails WCAG 2.2 SC 1.4.1

## Verification Checklist

- [ ] Uses native `text-underline-offset` and `text-decoration-thickness` for multi-line inline links
- [ ] Ensures inline links stay distinguishable without relying on color alone
