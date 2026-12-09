---
name: interactive-search-highlight-scroll
title: "Auto-Scrolling Highlighted Option into View (`scrollIntoView`)"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Keyboard UX"
difficulty: Foundational
version: "1.0.0"
standards: ["CSSOM View Module"]
tags: ["scroll-into-view", "block-nearest", "listbox", "keyboard"]
---

# Auto-Scrolling Highlighted Option into View (`scrollIntoView`)

> **Domain**: Interactions & Micro-UX / Keyboard UX · **Difficulty**: Foundational

## Summary

Call `activeEl.scrollIntoView({ block: "nearest" })` during ArrowUp/ArrowDown menu navigation so long scrollable command palettes track keyboard selection smoothly.

## Authoritative Standards & Reference

- **Standards**: CSSOM View Module
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView
- **Tags**: scroll-into-view, block-nearest, listbox, keyboard

## Implementation Pattern

```ts
useEffect(() => {
  optionRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
}, [activeIndex]);
```

## Common Pitfalls to Avoid

- Using `block: "center"` on every arrow press makes the list jump wildly even when the next item was already visible
- Calling `scrollIntoView()` without checking container bounds can scroll the outer document on page load

## Verification Checklist

- [ ] Always passes `{ block: "nearest" }` for listbox/command-palette keyboard traversal
- [ ] Only fires after keyboard navigation, never hijacking initial page load
