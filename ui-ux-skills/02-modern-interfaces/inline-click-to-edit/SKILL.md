---
name: inline-click-to-edit
title: "Inline Click-to-Edit Fields"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Forms & Workflows"
difficulty: Intermediate
version: "1.0.0"
standards: ["Enterprise UX", "Keyboard Accessibility"]
tags: ["inline-edit", "rename", "tables", "productivity"]
---

# Inline Click-to-Edit Fields

> **Domain**: Modern Interfaces / Forms & Workflows · **Difficulty**: Intermediate

## Summary

Allow rapid editing of titles, notes, or table cells directly in place with Enter to save, Escape to revert, and blur commit.

## Authoritative Standards & Reference

- **Standards**: Enterprise UX, Keyboard Accessibility
- **Reference**: https://www.nngroup.com/articles/inline-editing/
- **Tags**: inline-edit, rename, tables, productivity

## Implementation Pattern

```tsx
<input
  value={draft}
  onChange={(e) => setDraft(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === 'Enter') commit(draft);
    if (e.key === 'Escape') { setDraft(initial); cancel(); }
  }}
  onBlur={() => commit(draft)}
/>
```

## Common Pitfalls to Avoid

- Giving zero hover/edit icon affordance so users never discover that text is editable
- Failing to cancel cleanly on Escape leaves accidental half-typed edits saved

## Verification Checklist

- [ ] Enter commits, Escape reverts to previous value, and keyboard users can activate edit via a focusable button
- [ ] Input width preserves surrounding layout geometry without jumping neighboring elements
