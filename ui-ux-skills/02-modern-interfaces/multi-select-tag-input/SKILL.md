---
name: multi-select-tag-input
title: "Multi-Select Chip / Token Input"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Forms & Workflows"
difficulty: Intermediate
version: "1.0.0"
standards: ["Form UX", "WAI-ARIA"]
tags: ["tag-input", "multi-select", "chips", "tokens"]
---

# Multi-Select Chip / Token Input

> **Domain**: Modern Interfaces / Forms & Workflows · **Difficulty**: Intermediate

## Summary

Let users pick or enter multiple tags/recipients inside one composite field with removable chips, Backspace deletion, and duplicate prevention.

## Authoritative Standards & Reference

- **Standards**: Form UX, WAI-ARIA
- **Reference**: https://m3.material.io/components/chips/overview
- **Tags**: tag-input, multi-select, chips, tokens

## Implementation Pattern

```tsx
const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
    removeTag(tags[tags.length - 1]);
  }
  if (e.key === 'Enter' && inputValue.trim()) {
    e.preventDefault();
    addUniqueTag(inputValue.trim());
  }
};
```

## Common Pitfalls to Avoid

- Allowing 20 tags to overflow horizontally out of the input box instead of wrapping cleanly
- Leaving chip remove `×` buttons without `aria-label="Remove <tag>"`

## Verification Checklist

- [ ] Selected chips wrap gracefully within the input border container
- [ ] Every chip remove button has a descriptive `aria-label` and keyboard reachability
