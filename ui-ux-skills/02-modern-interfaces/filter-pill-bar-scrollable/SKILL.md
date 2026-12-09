---
name: filter-pill-bar-scrollable
title: "Single-Line Scrollable Category Filter Rail"
domain: 02-modern-interfaces
domainLabel: "Modern Interfaces"
subdomain: "Search & Filtering"
difficulty: Foundational
version: "1.0.0"
standards: ["WAI-ARIA Button"]
tags: ["category-filters", "chips", "aria-pressed", "catalog"]
---

# Single-Line Scrollable Category Filter Rail

> **Domain**: Modern Interfaces / Search & Filtering · **Difficulty**: Foundational

## Summary

Present category filters with live counts in a clean horizontal scroll rail on mobile and balanced wrap on desktop, marking active items with `aria-pressed`.

## Authoritative Standards & Reference

- **Standards**: WAI-ARIA Button
- **Reference**: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-pressed
- **Tags**: category-filters, chips, aria-pressed, catalog

## Implementation Pattern

```tsx
<div className="flex items-center gap-2 overflow-x-auto md:flex-wrap pb-1 no-scrollbar">
  {domains.map((d) => (
    <button key={d.id} type="button" aria-pressed={active === d.id} onClick={() => setActive(d.id)}
      className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border ${active === d.id ? 'bg-violet-500/15 text-violet-200 border-violet-400' : 'bg-slate-900 text-slate-400 border-slate-800'}`}>
      {d.label} ({d.count})
    </button>
  ))}
</div>
```

## Common Pitfalls to Avoid

- Forgetting `shrink-0 whitespace-nowrap` squashes filter labels into ugly 2-line slivers on mobile
- Omitting `aria-pressed` hides which filter is currently selected from screen readers

## Verification Checklist

- [ ] Every filter toggle exposes `aria-pressed` and live item count
- [ ] Active filter contrasts cleanly against inactive peers
