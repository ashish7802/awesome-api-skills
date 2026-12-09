---
name: typeahead-menu-navigation
title: "Typeahead Character Navigation in Menus & Listboxes"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Keyboard UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA APG Listbox"]
tags: ["typeahead", "keyboard", "listbox", "menus"]
---

# Typeahead Character Navigation in Menus & Listboxes

> **Domain**: Interactions & Micro-UX / Keyboard UX · **Difficulty**: Intermediate

## Summary

Let keyboard users jump straight to matching options in long select menus and listboxes by typing the first few letters within a 500ms buffer window.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA APG Listbox
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/listbox/
- **Tags**: typeahead, keyboard, listbox, menus

## Implementation Pattern

```ts
export function findTypeaheadMatch(labels: string[], query: string, startAfter = 0): number {
  const q = query.toLowerCase();
  for (let i = 0; i < labels.length; i++) {
    const idx = (startAfter + i) % labels.length;
    if (labels[idx].toLowerCase().startsWith(q)) return idx;
  }
  return -1;
}
```

## Common Pitfalls to Avoid

- Not clearing the character buffer after ~500ms of silence makes typing `"u"` followed later by `"s"` search for `"us"` instead of `"s"`
- Ignoring modifier keys (`e.metaKey || e.ctrlKey || e.altKey`) hijacks browser shortcuts

## Verification Checklist

- [ ] Buffer clears cleanly after 500ms idle
- [ ] Repeating the same single letter cycles through all options starting with that letter
