---
name: css-field-sizing-content
title: "Zero-JS Auto-Growing Inputs & Textareas (`field-sizing: content`)"
domain: 07-advanced-frontend
domainLabel: "Advanced Frontend"
subdomain: "Modern Web Platform"
difficulty: Intermediate
version: "1.0.0"
standards: ["CSS Basic User Interface Module Level 4"]
tags: ["field-sizing", "auto-grow", "textarea", "forms"]
---

# Zero-JS Auto-Growing Inputs & Textareas (`field-sizing: content`)

> **Domain**: Advanced Frontend / Modern Web Platform · **Difficulty**: Intermediate

## Summary

Let `<textarea>` and `<input>` fields expand naturally to fit user text using `field-sizing: content` paired with sensible `min-height` and `max-height` bounds—replacing fragile scrollHeight JS hacks.

## Authoritative Standards & Reference

- **Standards**: CSS Basic User Interface Module Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing
- **Tags**: field-sizing, auto-grow, textarea, forms

## Implementation Pattern

```css
.auto-textarea {
  field-sizing: content;
  min-height: 4.5rem;
  max-height: 18rem;
  min-width: 12rem;
}
```

## Common Pitfalls to Avoid

- Omitting `min-width` on an `<input>` with `field-sizing: content` collapses empty inputs to 1 character wide
- Omitting `max-height` allows pasted 500-line logs to push the submit button miles below the fold

## Verification Checklist

- [ ] Always declares both `min-height`/`min-width` and `max-height` guardrails
- [ ] Degrades gracefully to a normal scrollable textarea in browsers without `field-sizing`
