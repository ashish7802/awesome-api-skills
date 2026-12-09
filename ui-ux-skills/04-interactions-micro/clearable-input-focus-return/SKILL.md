---
name: clearable-input-focus-return
title: "Search Clear (`×`) Button with Immediate Input Re-Focus"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Search & Navigation"
difficulty: Foundational
version: "1.0.0"
standards: ["Search UX Ergonomics"]
tags: ["search-input", "clear-button", "focus", "ergonomics"]
---

# Search Clear (`×`) Button with Immediate Input Re-Focus

> **Domain**: Interactions & Micro-UX / Search & Navigation · **Difficulty**: Foundational

## Summary

When clicking a search field’s Clear button, empty the query and immediately return focus to the text input so the user can start typing a new query without a second click.

## Authoritative Standards & Reference

- **Standards**: Search UX Ergonomics
- **Reference**: https://www.nngroup.com/articles/search-interface-20-things/
- **Tags**: search-input, clear-button, focus, ergonomics

## Implementation Pattern

```tsx
<button type="button" aria-label="Clear search"
  onClick={() => { setQuery(''); inputRef.current?.focus(); }}>
  ×
</button>
```

## Common Pitfalls to Avoid

- Unmounting the Clear button on click without re-focusing the input drops focus to `document.body`
- Forgetting `type="button"` causes the Clear button inside a `<form>` to submit the form unexpectedly

## Verification Checklist

- [ ] Returns focus straight to the search `<input>` on clear
- [ ] Has explicit `type="button"` and `aria-label="Clear search"`
