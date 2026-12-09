---
name: interactive-filter-badge-removal
title: "One-Click Active Filter Chips with Focus Continuity"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Search & Navigation"
difficulty: Foundational
version: "1.0.0"
standards: ["Keyboard UX"]
tags: ["filter-chips", "focus-continuity", "search", "keyboard"]
---

# One-Click Active Filter Chips with Focus Continuity

> **Domain**: Interactions & Micro-UX / Search & Navigation · **Difficulty**: Foundational

## Summary

When a user dismisses an active filter chip via keyboard, shift focus smoothly to the next remaining chip or the search input so focus never drops to `<body>`.

## Authoritative Standards & Reference

- **Standards**: Keyboard UX
- **Reference**: https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/
- **Tags**: filter-chips, focus-continuity, search, keyboard

## Implementation Pattern

```ts
function removeFilterAt(idx: number) {
  const next = activeFilters.filter((_, i) => i !== idx);
  setActiveFilters(next);
  requestAnimationFrame(() => {
    const target = chipRefs.current[Math.min(idx, next.length - 1)] ?? searchInputRef.current;
    target?.focus();
  });
}
```

## Common Pitfalls to Avoid

- Deleting the currently focused button from the DOM without relocating focus forces keyboard users to Tab from the top of the page again
- Omitting filter dimension names ("Remove Advanced" vs "Remove Difficulty: Advanced") causes ambiguity

## Verification Checklist

- [ ] Removing a filter chip moves focus cleanly to the neighbor chip or search bar
- [ ] Each dismiss chip has a clear `aria-label="Remove <dimension>: <value>"`
