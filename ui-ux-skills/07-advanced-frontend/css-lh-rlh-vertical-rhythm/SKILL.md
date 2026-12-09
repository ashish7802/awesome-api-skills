---
name: css-lh-rlh-vertical-rhythm
title: "Typographic Vertical Rhythm with `lh` and `rlh` Units"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Typography Engineering"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Values and Units Module Level 4"]
tags: ["lh-unit", "rlh-unit", "vertical-rhythm", "typography"]
---

# Typographic Vertical Rhythm with `lh` and `rlh` Units

> **Domain**: Advanced Frontend / Typography Engineering · **Difficulty**: Intermediate

## Summary

Tie paragraph spacing, list indentation, and inline badge heights directly to computed line-height using `1lh` and `1rlh` units so spacing stays mathematically locked to the reading rhythm.

## Authoritative Standards & Reference

- **Standards**: CSS Values and Units Module Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/length#lh
- **Tags**: lh-unit, rlh-unit, vertical-rhythm, typography

## Implementation Pattern

```css
.article-prose p + p {
  margin-block-start: 1lh;
}
.bullet-marker {
  height: 1lh;
  display: inline-flex;
  align-items: center;
}
```

## Common Pitfalls to Avoid

- Using `lh` inside the `line-height` property itself creates a cyclic dependency that falls back to the parent’s line-height
- Forgetting that `rlh` follows `:root` line-height while `lh` follows the current element’s computed line-height

## Verification Checklist

- [ ] Uses `1lh` to vertically center leading icons alongside multi-line wrapped list items
- [ ] Maintains consistent baseline spacing across heading and body text scales
