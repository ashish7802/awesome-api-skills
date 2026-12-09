---
name: touch-callout-selection-hygiene
title: "Interactive Control Selection Hygiene (`user-select`)"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Pointer Ergonomics"
difficulty: Foundational
version: "1.0.0"
standards: ["CSS UI Level 4"]
tags: ["user-select", "copy-paste", "ergonomics", "controls"]
---

# Interactive Control Selection Hygiene (`user-select`)

> **Domain**: Interactions & Micro-UX / Pointer Ergonomics · **Difficulty**: Foundational

## Summary

Apply `user-select: none` selectively to rapid-click controls (stepper `+`/`-`, drag handles, sort headers) while ALWAYS keeping body text, errors, and IDs freely selectable.

## Authoritative Standards & Reference

- **Standards**: CSS UI Level 4
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS/user-select
- **Tags**: user-select, copy-paste, ergonomics, controls

## Implementation Pattern

```css
.drag-handle, .stepper-btn, .line-number { user-select: none; -webkit-user-select: none; }
.error-message, .skill-id, .prose-body { user-select: text; }
```

## Common Pitfalls to Avoid

- Putting `user-select: none` on `body` prevents users from copying error messages, order IDs, or documentation snippets
- Leaving line numbers selectable inside code blocks ruins copy-pasted code

## Verification Checklist

- [ ] Body text, error messages, metadata values, and code content are always selectable
- [ ] Non-text chrome like line numbers and drag handles use `user-select: none`
