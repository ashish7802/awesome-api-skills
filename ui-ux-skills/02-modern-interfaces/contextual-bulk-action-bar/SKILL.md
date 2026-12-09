---
name: contextual-bulk-action-bar
title: "Contextual Bulk Selection & Floating Action Bar"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Data Display"
difficulty: Intermediate
version: "1.0.0"
standards: ["Enterprise UX", "WAI-ARIA"]
tags: ["bulk-actions", "selection", "toolbar", "tables"]
---

# Contextual Bulk Selection & Floating Action Bar

> **Domain**: Modern Interfaces / Data Display · **Difficulty**: Intermediate

## Summary

Reveal a sleek bottom or top contextual toolbar as soon as one or more table/grid items are selected, with count, select-all, and batch operations.

## Authoritative Standards & Reference

- **Standards**: Enterprise UX, WAI-ARIA
- **Reference**: https://m3.material.io/components/top-app-bar/guidelines
- **Tags**: bulk-actions, selection, toolbar, tables

## Implementation Pattern

```tsx
{selectedIds.size > 0 && (
  <div role="region" aria-label="Bulk actions" className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 shadow-2xl">
    <span className="text-xs font-mono text-white">{selectedIds.size} selected</span>
    <button type="button" onClick={onArchiveSelected}>Archive</button>
    <button type="button" onClick={clearSelection}>Clear</button>
  </div>
)}
```

## Common Pitfalls to Avoid

- Making the bulk action bar jump layout rows up and down every time the first checkbox is toggled
- Ambiguity between "Select all 25 on this page" vs "Select all 4,200 matching items"

## Verification Checklist

- [ ] Contextual bar clearly displays exact selected count and an instant Clear button
- [ ] Header checkbox properly renders `indeterminate = true` for partial selection
