---
name: command-palette-cmdk
title: "Command Palette (Cmd+K / Ctrl+K)"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Navigation Patterns"
difficulty: Intermediate
version: "1.0.0"
standards: ["WAI-ARIA Combobox / Dialog"]
tags: ["command-palette", "cmdk", "search", "keyboard"]
---

# Command Palette (Cmd+K / Ctrl+K)

> **Domain**: Modern Interfaces / Navigation Patterns · **Difficulty**: Intermediate

## Summary

Provide a fast, keyboard-first search and action overlay with instant fuzzy/token ranking, arrow-key traversal, Enter execution, and Escape dismissal.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Combobox / Dialog
- **Reference**: https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
- **Tags**: command-palette, cmdk, search, keyboard

## Implementation Pattern

```tsx
useEffect(() => {
  const onKey = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      setOpen((v) => !v);
    }
  };
  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
}, []);
```

## Common Pitfalls to Avoid

- Attaching duplicate `Cmd+K` listeners in both parent and modal components causes open/close toggle conflicts
- Forgetting to reset search query and active index when reopening leaves stale selections

## Verification Checklist

- [ ] Input auto-focuses on open and restores focus to trigger on close
- [ ] ArrowUp, ArrowDown, Enter, Escape, and backdrop click all work deterministically
