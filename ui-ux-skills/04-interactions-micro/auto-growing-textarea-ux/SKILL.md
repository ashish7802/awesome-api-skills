---
name: auto-growing-textarea-ux
title: "Auto-Expanding Textarea (`field-sizing: content`)"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Form Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS Basic UI Module Level 4"]
tags: ["field-sizing", "textarea", "auto-grow", "chat-input"]
---

# Auto-Expanding Textarea (`field-sizing: content`)

> **Domain**: Interactions & Micro-UX / Form Ergonomics · **Difficulty**: Foundational

## Summary

Let comment boxes and prompt inputs grow smoothly with user content up to a comfortable `max-height` using native CSS `field-sizing: content` with JS fallback.

## Authoritative Standards & Reference

- **Standards**: CSS Basic UI Module Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing
- **Tags**: field-sizing, textarea, auto-grow, chat-input

## Implementation Pattern

```css
.auto-textarea {
  field-sizing: content;
  min-block-size: 3lh;
  max-block-size: 14lh;
  resize: vertical;
}
```

## Common Pitfalls to Avoid

- Omitting `max-block-size` allows a pasted 200-line log to push the Submit button far off the viewport
- Forgetting `min-block-size` collapses empty `field-sizing: content` inputs to 1 tiny line

## Verification Checklist

- [ ] Sets explicit `min-block-size` and `max-block-size` using `lh` or `rem` units
- [ ] Allows clean Enter vs Shift+Enter ergonomics in chat/comment inputs
