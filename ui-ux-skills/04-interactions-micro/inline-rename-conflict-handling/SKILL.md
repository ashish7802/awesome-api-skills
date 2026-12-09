---
name: inline-rename-conflict-handling
title: "Inline Rename with Trim, Empty Guard & Duplicate Feedback"
domain: 04-interactions-micro
domainLabel: "Interactions & Micro-UX"
subdomain: "Productivity UX"
difficulty: Intermediate
version: "1.0.0"
standards: ["Desktop Workspace UX"]
tags: ["rename", "inline-edit", "validation", "focus"]
---

# Inline Rename with Trim, Empty Guard & Duplicate Feedback

> **Domain**: Interactions & Micro-UX / Productivity UX · **Difficulty**: Intermediate

## Summary

Validate inline renames gracefully: trim whitespace, revert silently on blank or unchanged input, and keep focus inside the input with a clear message if a duplicate name conflicts.

## Authoritative Standards & Reference

- **Standards**: Desktop Workspace UX
- **Reference**: https://www.nngroup.com/articles/inline-editing/
- **Tags**: rename, inline-edit, validation, focus

## Implementation Pattern

```ts
export function validateRename(draft: string, current: string, existing: Set<string>): string | null {
  const clean = draft.trim();
  if (!clean || clean === current) return null; // Revert quietly
  if (existing.has(clean.toLowerCase())) return 'An item with this name already exists.';
  return null;
}
```

## Common Pitfalls to Avoid

- Saving an all-whitespace title like `"   "` produces invisible unclickable rows
- Exiting edit mode and silently discarding a duplicate-name conflict without telling the user why

## Verification Checklist

- [ ] Auto-selects existing text (`input.select()`) when entering rename mode
- [ ] Escape always cancels and restores focus cleanly to the item
